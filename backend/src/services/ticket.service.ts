import Ticket from "../models/ticket.model.js";
import type { ITicket } from "../models/ticket.model.js";
import { AppError } from "../utils/app-error.js";

interface TicketFilters {
  search?: string;
  status?: string;
  priority?: string;
}

// Validate MongoDB ObjectId
const validateId = (id: string): void => {
  if (!/^[a-fA-F0-9]{24}$/.test(id)) {
    throw new AppError(400, "Invalid ticket ID");
  }
};

// Get all tickets with search and filters
export const getTickets = async (
  filters: TicketFilters
) => {
  const query = Ticket.find();

  if (filters.status) {
    query.where("status", filters.status);
  }

  if (filters.priority) {
    query.where("priority", filters.priority);
  }

  if (filters.search?.trim()) {
    const escapedSearch = filters.search
      .trim()
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const regex = new RegExp(escapedSearch, "i");

    query.or([
      { title: regex },
      { customerEmail: regex },
    ]);
  }

  return await query.sort({
    createdAt: -1,
  });
};

// Get a single ticket
export const getTicketById = async (id: string) => {
  validateId(id);

  const ticket = await Ticket.findById(id);

  if (!ticket) {
    throw new AppError(404, "Ticket not found");
  }

  return ticket;
};

// Create a ticket
export const createTicket = async (
  data: Partial<ITicket>
) => {
  return await Ticket.create(data);
};

// Update a ticket
export const updateTicket = async (
  id: string,
  data: Partial<ITicket>
) => {
  validateId(id);

  const ticket = await Ticket.findByIdAndUpdate(
    id,
    { $set: data },
    {
      returnDocument: "after",
      runValidators: true,
    }
  );

  if (!ticket) {
    throw new AppError(404, "Ticket not found");
  }

  return ticket;
};

// Delete a ticket
export const deleteTicket = async (id: string) => {
  validateId(id);

  const ticket = await Ticket.findByIdAndDelete(id);

  if (!ticket) {
    throw new AppError(404, "Ticket not found");
  }

  return ticket;
};

// Get dashboard statistics
export const getTicketStats = async () => {
  const [total, open, resolved] = await Promise.all([
    Ticket.countDocuments(),
    Ticket.countDocuments({ status: "Open" }),
    Ticket.countDocuments({ status: "Resolved" }),
  ]);

  return {
    total,
    open,
    resolved,
  };
};