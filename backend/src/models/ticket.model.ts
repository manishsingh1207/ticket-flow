import mongoose, { Schema } from "mongoose";

// TypeScript Interface
export interface ITicket {
  title: string;
  description: string;
  customerName: string;
  customerEmail: string;
  priority: "Low" | "Medium" | "High";
  status: "Open" | "In Progress" | "Resolved";
  createdAt?: Date;
  updatedAt?: Date;
}

// Mongoose Schema
const ticketSchema = new Schema<ITicket>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    customerEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
      required: true,
    },

    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved"],
      default: "Open",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Mongoose Model
const Ticket = mongoose.model<ITicket>(
  "Ticket",
  ticketSchema
);

export default Ticket;