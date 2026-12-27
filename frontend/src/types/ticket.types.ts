export const PRIORITIES = ["Low", "Medium", "High"] as const;

export const STATUSES = ["Open", "In Progress", "Resolved"] as const;

export type TicketPriority = (typeof PRIORITIES)[number];

export type TicketStatus = (typeof STATUSES)[number];

export interface TicketInput {
  title: string;
  description: string;
  customerName: string;
  customerEmail: string;
  priority: TicketPriority;
  status: TicketStatus;
}

export interface Ticket extends TicketInput {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface TicketStats {
  total: number;
  open: number;
  resolved: number;
}

export interface TicketFilterValues {
  search: string;
  status: TicketStatus | "";
  priority: TicketPriority | "";
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  count?: number;
}

export interface ApiValidationError {
  field: string;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: ApiValidationError[];
}
