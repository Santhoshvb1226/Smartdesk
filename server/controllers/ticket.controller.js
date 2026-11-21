const Ticket = require("../models/Ticket");
const { triageTicket } = require("../services/ai.service");

// PUBLIC: customer submits a ticket
exports.createTicket = async (req, res) => {
  try {
    const { customerName, email, issueDescription } = req.body;

    // 1. AI first (nothing is saved yet)
    const ai = await triageTicket({ customerName, issueDescription });

    // 2. Merge customer data + AI data, then save
    const ticket = await Ticket.create({
      customerName,
      email,
      issueDescription,
      category: ai.category,
      sentiment: ai.sentiment,
      priority: ai.priority,
      aiDraftedReply: ai.aiDraftedReply,
    });

    // Public endpoint: don't expose AI fields to the customer
    res.status(201).json({
      message: "Your request has been received. We'll get back to you soon.",
      ticketId: ticket._id,
    });
  } catch (err) {
    console.error("Create ticket error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// PROTECTED: agent dashboard, highest priority first
exports.getTickets = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;

    const tickets = await Ticket.find(filter).sort({ priority: -1, createdAt: -1 });

    res.json({ count: tickets.length, tickets });
  } catch (err) {
    console.error("Get tickets error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// PROTECTED: agent updates a ticket
exports.updateTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, agentNotes } = req.body;

    const ticket = await Ticket.findByIdAndUpdate(
      id,
      { status, agentNotes },
      { new: true }
    );

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    res.json(ticket);
  } catch (err) {
    console.error("Update ticket error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};