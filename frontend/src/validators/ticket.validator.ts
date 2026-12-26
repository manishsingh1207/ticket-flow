import { z } from "zod";

import { PRIORITIES, STATUSES } from "../types/ticket.types";

export const ticketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(150),

  description: z.string().trim().min(1, "Description is required").max(2000),

  customerName: z.string().trim().min(2, "Customer name is required").max(100),

  customerEmail: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .toLowerCase(),

  priority: z.enum(PRIORITIES),

  status: z.enum(STATUSES),
});
