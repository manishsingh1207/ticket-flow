import { z } from "zod";

// Reusable enum schemas
const prioritySchema = z.enum(["Low", "Medium", "High"]);

const statusSchema = z.enum(["Open", "In Progress", "Resolved"]);

// Base ticket schema
const ticketSchema = z
  .object({
    title: z.string().trim().min(3).max(150),

    description: z.string().trim().min(1).max(2000),

    customerName: z.string().trim().min(2).max(100),

    customerEmail: z.string().trim().email().toLowerCase(),

    priority: prioritySchema,

    status: statusSchema,
  })
  .strict();

// Create ticket validation
export const createTicketSchema = ticketSchema.extend({
  priority: prioritySchema.default("Medium"),
  status: statusSchema.default("Open"),
});

// Update ticket validation
export const updateTicketSchema = ticketSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one ticket field is required",
  });

// Search and filter validation
export const ticketQuerySchema = z
  .object({
    search: z.string().trim().max(150).optional(),

    status: statusSchema.optional(),

    priority: prioritySchema.optional(),
  })
  .strict();

// TypeScript type inference
export type CreateTicketInput = z.infer<typeof createTicketSchema>;

export type UpdateTicketInput = z.infer<typeof updateTicketSchema>;

export type TicketQuery = z.infer<typeof ticketQuerySchema>;
