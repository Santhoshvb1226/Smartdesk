
const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    issueDescription: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      enum: ["Billing", "Bug", "General", "Technical", "Account"],
      default: "General"
    },

    priority: {
      type: Number,
      min: 1,
      max: 5,
      default: 3
    },

    sentiment: {
      type: String,
      enum: ["Positive", "Neutral", "Negative"],
      default: "Neutral"
    },

    aiDraftedReply: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved"],
      default: "Open"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Ticket", ticketSchema);
