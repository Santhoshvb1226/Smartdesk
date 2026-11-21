const express = require("express");
const router = express.Router();

const validate = require("../middleware/validate");
const { protect } = require("../middleware/auth");
const { ticketSchema } = require("../validators/ticket.validator");
const { createTicket, getTickets } = require("../controllers/ticket.controller");

router.post("/", validate(ticketSchema), createTicket);
router.get("/", protect, getTickets);

module.exports = router;