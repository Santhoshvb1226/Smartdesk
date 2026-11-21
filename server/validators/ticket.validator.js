
const { z } = require("zod");

const ticketSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(80, "Name cannot exceed 80 characters"),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(150, "Email is too long"),

  issueDescription: z
    .string()
    .trim()
    .min(10, "Please describe your issue in at least 10 characters")
    .max(5000, "Issue description cannot exceed 5000 characters")
});

module.exports = { ticketSchema };
