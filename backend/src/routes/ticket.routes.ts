import { Router } from "express";
import type { Request, Response, NextFunction } from "express";

import * as ticketController from "../controllers/ticket.controller.js";

import { validate } from "../middlewares/validate.middleware.js";

import {
  createTicketSchema,
  updateTicketSchema,
  ticketQuerySchema,
} from "../validators/ticket.validator.js";

const router = Router();

// Asynchronous error handling
const asyncHandler = (
  handler: (req: Request, res: Response) => Promise<void>,
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res).catch(next);
  };
};

// Dashboard statistics
router.get("/stats", asyncHandler(ticketController.getTicketStats));

// Get all tickets
router.get(
  "/",
  validate(ticketQuerySchema, "query"),
  asyncHandler(ticketController.getTickets),
);

// Get single ticket
router.get("/:id", asyncHandler(ticketController.getTicketById));

// Create ticket
router.post(
  "/",
  validate(createTicketSchema),
  asyncHandler(ticketController.createTicket),
);

// Update ticket
router.patch(
  "/:id",
  validate(updateTicketSchema),
  asyncHandler(ticketController.updateTicket),
);

// Delete ticket
router.delete("/:id", asyncHandler(ticketController.deleteTicket));

export default router;
