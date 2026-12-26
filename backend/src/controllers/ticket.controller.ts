import { Request, Response } from "express";
import * as ticketService from "../services/ticket.service";
import { ITicket } from "../models/ticket.model";
import { AppError } from "../utils/app-error";

// Allow only editable ticket fields
const getTicketData = (
  body: unknown
): Partial<ITicket> => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new AppError(400, "Invalid request body");
  }

  const allowedFields = [
    "title",
    "description",
    "customerName",
    "customerEmail",
    "priority",
    "status",
  ];

  return Object.fromEntries(
    Object.entries(body).filter(([key]) =>
      allowedFields.includes(key)
    )
  ) as Partial<ITicket>;
};

// GET /api/tickets
export const getTickets = async (
  req: Request,
  res: Response
) => {
  const { search, status, priority } = req.query;

  const tickets = await ticketService.getTickets({
    search: typeof search === "string" ? search : undefined,
    status: typeof status === "string" ? status : undefined,
    priority: typeof priority === "string" ? priority : undefined,
  });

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
  const data = getTicketData(req.body);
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
  const data = getTicketData(req.body);

  if (Object.keys(data).length === 0) {
    throw new AppError(400, "No ticket fields provided");
  }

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