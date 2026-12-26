import type { Request, Response } from "express";
import * as ticketService from "../services/ticket.service.js";
import type { ITicket } from "../models/ticket.model.js";
import { AppError } from "../utils/app-error.js";
import type {
  CreateTicketInput,
  UpdateTicketInput,
  TicketQuery,
} from "../validators/ticket.validator.js";

export const getTickets = async (
  req: Request,
  res: Response
) => {
  const filters: TicketQuery =
    res.locals.validatedQuery;

  const tickets = await ticketService.getTickets(
    filters
  );

  res.status(200).json({
    success: true,
    count: tickets.length,
    data: tickets,
  });
};

// GET /api/tickets/:id
export const getTicketById = async (
  req: Request,
  res: Response
) => {
  const ticket = await ticketService.getTicketById(
    String(req.params.id)
  );

  res.status(200).json({
    success: true,
    data: ticket,
  });
};

// POST /api/tickets
export const createTicket = async (
  req: Request,
  res: Response
) => {
  const data: CreateTicketInput = req.body;

  const ticket = await ticketService.createTicket(data);

  res.status(201).json({
    success: true,
    message: "Ticket created successfully",
    data: ticket,
  });
};

// PATCH /api/tickets/:id
export const updateTicket = async (
  req: Request,
  res: Response
) => {
  const data: UpdateTicketInput = req.body;

  const ticket = await ticketService.updateTicket(
    String(req.params.id),
    data
  );

  res.status(200).json({
    success: true,
    message: "Ticket updated successfully",
    data: ticket,
  });
};

// DELETE /api/tickets/:id
export const deleteTicket = async (
  req: Request,
  res: Response
) => {
  await ticketService.deleteTicket(
    String(req.params.id)
  );

  res.status(200).json({
    success: true,
    message: "Ticket deleted successfully",
  });
};

// GET /api/tickets/stats
export const getTicketStats = async (
  req: Request,
  res: Response
) => {
  const stats = await ticketService.getTicketStats();

  res.status(200).json({
    success: true,
    data: stats,
  });
};