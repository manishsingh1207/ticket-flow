import api from "./api";

import type {
  Ticket,
  TicketInput,
  TicketStats,
  TicketFilterValues,
  ApiResponse,
} from "../types/ticket.types";

// Get all tickets
export const getTickets = async (
  filters: TicketFilterValues,
  signal?: AbortSignal,
): Promise<Ticket[]> => {
  const response = await api.get<ApiResponse<Ticket[]>>("/tickets", {
    params: {
      search: filters.search.trim() || undefined,
      status: filters.status || undefined,
      priority: filters.priority || undefined,
    },
    signal,
  });

  return response.data.data;
};

// Get ticket by ID
export const getTicketById = async (id: string): Promise<Ticket> => {
  const response = await api.get<ApiResponse<Ticket>>(`/tickets/${id}`);

  return response.data.data;
};

// Create ticket
export const createTicket = async (data: TicketInput): Promise<Ticket> => {
  const response = await api.post<ApiResponse<Ticket>>("/tickets", data);

  return response.data.data;
};

// Update ticket
export const updateTicket = async (
  id: string,
  data: Partial<TicketInput>,
): Promise<Ticket> => {
  const response = await api.patch<ApiResponse<Ticket>>(`/tickets/${id}`, data);

  return response.data.data;
};

// Delete ticket
export const deleteTicket = async (id: string): Promise<void> => {
  await api.delete(`/tickets/${id}`);
};

// Get dashboard statistics
export const getTicketStats = async (
  signal?: AbortSignal,
): Promise<TicketStats> => {
  const response = await api.get<ApiResponse<TicketStats>>("/tickets/stats", {
    signal,
  });

  return response.data.data;
};
