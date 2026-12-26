import { Router } from "express";
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import * as ticketController from "../controllers/ticket.controller.js";

const router = Router();

// Forward asynchronous errors to error middleware
const asyncHandler = (
  handler: (req: Request, res: Response) => Promise<void>
) => {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    handler(req, res).catch(next);
  };
};

// Dashboard statistics
router.get(
  "/stats",
  asyncHandler(ticketController.getTicketStats)
);

// Ticket CRUD operations
router.get(
  "/",
  asyncHandler(ticketController.getTickets)
);

router.get(
  "/:id",
  asyncHandler(ticketController.getTicketById)
);

router.post(
  "/",
  asyncHandler(ticketController.createTicket)
);

router.patch(
  "/:id",
  asyncHandler(ticketController.updateTicket)
);

router.delete(
  "/:id",
  asyncHandler(ticketController.deleteTicket)
);

export default router;