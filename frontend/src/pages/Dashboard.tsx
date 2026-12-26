import { useState } from "react";

import DashboardStats from "../components/DashboardStats";
import TicketFilters from "../components/TicketFilters";
import TicketTable from "../components/TicketTable";
import TicketForm from "../components/TicketForm";

import type {
  Ticket,
  TicketInput,
  TicketStats,
  TicketFilterValues,
} from "../types/ticket.types";

// Temporary sample data
const sampleTickets: Ticket[] = [
  {
    _id: "1",
    title: "Payment failed",
    description: "Payment deducted but order not confirmed.",
    customerName: "Rahul Sharma",
    customerEmail: "rahul@example.com",
    priority: "High",
    status: "Open",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: "2",
    title: "Unable to login",
    description: "Customer cannot access their account.",
    customerName: "Priya Singh",
    customerEmail: "priya@example.com",
    priority: "Medium",
    status: "In Progress",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: "3",
    title: "Refund request",
    description: "Customer requested a refund.",
    customerName: "Amit Kumar",
    customerEmail: "amit@example.com",
    priority: "Low",
    status: "Resolved",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function Dashboard() {

  const [tickets, setTickets] =
    useState<Ticket[]>(sampleTickets);

  const [filters, setFilters] =
    useState<TicketFilterValues>({
      search: "",
      status: "",
      priority: "",
    });

  const [showForm, setShowForm] = useState(false);

  const [editingTicket, setEditingTicket] =
    useState<Ticket | undefined>();

  const [viewingId, setViewingId] =
    useState<string | null>(null);

  // Dashboard statistics
  const stats: TicketStats = {
    total: tickets.length,

    open: tickets.filter(
      (ticket) => ticket.status === "Open"
    ).length,

    resolved: tickets.filter(
      (ticket) => ticket.status === "Resolved"
    ).length,
  };

  // Search and filtering
  const filteredTickets = tickets.filter((ticket) => {
    const search = filters.search.trim().toLowerCase();

    const matchesSearch =
      ticket.title.toLowerCase().includes(search) ||
      ticket.customerEmail.toLowerCase().includes(search);

    const matchesStatus =
      !filters.status || ticket.status === filters.status;

    const matchesPriority =
      !filters.priority || ticket.priority === filters.priority;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority
    );
  });

  // Create or update ticket
  function handleSave(data: TicketInput) {
    const now = new Date().toISOString();

    if (editingTicket) {
      setTickets((previous) =>
        previous.map((ticket) =>
          ticket._id === editingTicket._id
            ? {
                ...ticket,
                ...data,
                updatedAt: now,
              }
            : ticket
        )
      );
    } else {
      const newTicket: Ticket = {
        ...data,
        _id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
      };

      setTickets((previous) => [
        newTicket,
        ...previous,
      ]);
    }

    closeForm();
  }

  // Open edit form
  function handleEdit(ticket: Ticket) {
    setEditingTicket(ticket);
    setShowForm(true);
  }

  // Delete ticket
  function handleDelete(id: string) {
    if (!window.confirm("Delete this ticket?")) {
      return;
    }

    setTickets((previous) =>
      previous.filter((ticket) => ticket._id !== id)
    );

    if (viewingId === id) {
      setViewingId(null);
    }

    if (editingTicket?._id === id) {
      closeForm();
    }
  }

  // Open create form
  function handleCreate() {
    setEditingTicket(undefined);
    setShowForm(true);
  }

  // Close form
  function closeForm() {
    setShowForm(false);
    setEditingTicket(undefined);
  }

  // Selected ticket details
  const viewingTicket = tickets.find(
    (ticket) => ticket._id === viewingId
  );

  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-slate-900 px-6 py-4 text-white">
        <h1 className="text-xl font-bold">
          SupportDesk
        </h1>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 p-6">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Support Tickets
            </h2>

            <p className="text-sm text-gray-500">
              Manage customer support requests.
            </p>
          </div>

          <button
            onClick={handleCreate}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            + New Ticket
          </button>
        </div>

        <DashboardStats stats={stats} />

        {showForm && (
          <TicketForm
            key={editingTicket?._id ?? "new"}
            ticket={editingTicket}
            onSubmit={handleSave}
            onCancel={closeForm}
          />
        )}

        {viewingTicket && (
          <section className="rounded-lg border border-gray-200 bg-white p-5">

            <div className="mb-3 flex justify-between">
              <h3 className="text-lg font-semibold">
                {viewingTicket.title}
              </h3>

              <button
                onClick={() => setViewingId(null)}
                className="text-gray-500"
              >
                Close
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <p>
                <strong>Customer:</strong>{" "}
                {viewingTicket.customerName}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {viewingTicket.customerEmail}
              </p>

              <p>
                <strong>Description:</strong>{" "}
                {viewingTicket.description}
              </p>

              <p>
                <strong>Priority:</strong>{" "}
                {viewingTicket.priority}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {viewingTicket.status}
              </p>
            </div>

          </section>
        )}

        <TicketFilters
          filters={filters}
          onChange={setFilters}
        />

        <TicketTable
          tickets={filteredTickets}
          onView={(ticket) => setViewingId(ticket._id)}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <p className="text-sm text-gray-500">
          Showing {filteredTickets.length} of{" "}
          {tickets.length} tickets
        </p>

      </main>
    </div>
  );
}

export default Dashboard;