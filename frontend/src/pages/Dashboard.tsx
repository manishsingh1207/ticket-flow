import { useEffect, useState } from "react";

import DashboardStats from "../components/DashboardStats";
import TicketFilters from "../components/TicketFilters";
import TicketTable from "../components/TicketTable";
import TicketForm from "../components/TicketForm";

import * as ticketService from "../services/ticket.service";

import { getApiError } from "../utils/api-error";

import type {
  Ticket,
  TicketInput,
  TicketStats,
  TicketFilterValues,
} from "../types/ticket.types";

function Dashboard() {

  // Application state
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const [stats, setStats] = useState<TicketStats>({
    total: 0,
    open: 0,
    resolved: 0,
  });

  const [filters, setFilters] =
    useState<TicketFilterValues>({
      search: "",
      status: "",
      priority: "",
    });

  // UI state
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingTicket, setEditingTicket] =
    useState<Ticket | undefined>();

  const [viewingTicket, setViewingTicket] =
    useState<Ticket | null>(null);

  // Trigger API refresh after mutations
  const [refreshKey, setRefreshKey] = useState(0);

  function refresh() {
    setRefreshKey((previous) => previous + 1);
  }

  // Fetch tickets and dashboard statistics
  useEffect(() => {

    const controller = new AbortController();

    async function loadData() {
      setLoading(true);
      setLoadError("");

      try {
        const [ticketData, statsData] =
          await Promise.all([
            ticketService.getTickets(
              filters,
              controller.signal
            ),
            ticketService.getTicketStats(
              controller.signal
            ),
          ]);

        if (controller.signal.aborted) return;

        setTickets(ticketData);
        setStats(statsData);

      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(getApiError(error).message);
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      controller.abort();
    };

  }, [filters, refreshKey]);

  // Create or update ticket
  async function handleSave(data: TicketInput) {
    setBusy(true);
    setActionError("");

    try {
      const savedTicket = editingTicket
        ? await ticketService.updateTicket(
          editingTicket._id,
          data
        )
        : await ticketService.createTicket(data);

      setViewingTicket((previous) =>
        previous?._id === savedTicket._id
          ? savedTicket
          : previous
      );

      closeForm();
      refresh();

    } finally {
      setBusy(false);
    }
  }

  // View ticket details
  async function handleView(ticket: Ticket) {
    setBusy(true);
    setActionError("");

    try {
      const data = await ticketService.getTicketById(
        ticket._id
      );

      setViewingTicket(data);

    } catch (error) {
      setActionError(getApiError(error).message);

    } finally {
      setBusy(false);
    }
  }

  // Delete ticket
  async function handleDelete(id: string) {
    if (!window.confirm("Delete this ticket?")) {
      return;
    }

    setBusy(true);
    setActionError("");

    try {
      await ticketService.deleteTicket(id);

      setViewingTicket((previous) =>
        previous?._id === id ? null : previous
      );

      if (editingTicket?._id === id) {
        closeForm();
      }

      refresh();

    } catch (error) {
      setActionError(getApiError(error).message);

    } finally {
      setBusy(false);
    }
  }

  // Open create form
  function handleCreate() {
    setEditingTicket(undefined);
    setShowForm(true);
    setActionError("");
  }

  // Open edit form
  function handleEdit(ticket: Ticket) {
    setEditingTicket(ticket);
    setShowForm(true);
    setActionError("");
  }

  // Close form
  function closeForm() {
    setShowForm(false);
    setEditingTicket(undefined);
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-slate-900 px-6 py-4 text-white">
        <h1 className="text-xl font-bold">
          SupportDesk
        </h1>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 p-6">

        {/* Page heading */}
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
            disabled={busy}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
          >
            + New Ticket
          </button>

        </div>

        {/* Dashboard statistics */}
        <DashboardStats stats={stats} />

        {/* Action error */}
        {actionError && (
          <div
            role="alert"
            className="rounded-lg bg-red-100 p-4 text-red-700"
          >
            {actionError}
          </div>
        )}

        {/* Create/Edit form */}
        {showForm && (
          <TicketForm
            key={editingTicket?._id ?? "new"}
            ticket={editingTicket}
            busy={busy}
            onSubmit={handleSave}
            onCancel={closeForm}
          />
        )}

        {/* Ticket details */}
        {viewingTicket && (
          <section className="rounded-lg border border-gray-200 bg-white p-5">

            <div className="mb-3 flex justify-between">
              <h3 className="text-lg font-semibold">
                {viewingTicket.title}
              </h3>

              <button
                onClick={() => setViewingTicket(null)}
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

        {/* Filters */}
        <TicketFilters
          filters={filters}
          onChange={setFilters}
        />

        {/* Loading / Error / Success */}
        {loading ? (

          <div
            role="status"
            className="rounded-lg bg-white p-10 text-center"
          >
            Loading tickets...
          </div>

        ) : loadError ? (

          <div
            role="alert"
            className="rounded-lg bg-red-100 p-5 text-red-700"
          >
            <p>{loadError}</p>

            <button
              onClick={refresh}
              className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-white"
            >
              Try Again
            </button>
          </div>

        ) : (

          <>
            <TicketTable
              tickets={tickets}
              disabled={busy}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />

            <p className="text-sm text-gray-500">
              Showing {tickets.length} of {stats.total} tickets
            </p>
          </>

        )}

      </main>
    </div>
  );
}

export default Dashboard;