import type {
  Ticket,
  TicketPriority,
  TicketStatus,
} from "../types/ticket.types";

interface Props {
  tickets: Ticket[];
  onView: (ticket: Ticket) => void;
  onEdit: (ticket: Ticket) => void;
  onDelete: (id: string) => void;
  disabled?: boolean;
}

const priorityColors: Record<TicketPriority, string> = {
  Low: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  High: "bg-red-100 text-red-700",
};

const statusColors: Record<TicketStatus, string> = {
  Open: "bg-orange-100 text-orange-700",
  "In Progress": "bg-blue-100 text-blue-700",
  Resolved: "bg-green-100 text-green-700",
};

function TicketTable({
  tickets,
  onView,
  onEdit,
  onDelete,
  disabled = false,
}: Props) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="w-full text-left text-sm">

        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="p-4">Ticket</th>
            <th className="p-4">Customer</th>
            <th className="p-4">Priority</th>
            <th className="p-4">Status</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {tickets.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="p-8 text-center text-gray-500"
              >
                No tickets found.
              </td>
            </tr>
          ) : (
            tickets.map((ticket) => (
              <tr
                key={ticket._id}
                className="border-t border-gray-200"
              >
                <td className="p-4 font-medium">
                  {ticket.title}
                </td>

                <td className="p-4">
                  <p>{ticket.customerName}</p>
                  <p className="text-xs text-gray-500">
                    {ticket.customerEmail}
                  </p>
                </td>

                <td className="p-4">
                  <span className={`rounded-full px-3 py-1 text-xs ${priorityColors[ticket.priority]}`}>
                    {ticket.priority}
                  </span>
                </td>

                <td className="p-4">
                  <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs ${statusColors[ticket.status]}`}>
                    {ticket.status}
                  </span>
                </td>

                <td className="space-x-3 whitespace-nowrap p-4">
                  <button
                    className="text-gray-600 hover:underline"
                    onClick={() => onView(ticket)}
                  >
                    View
                  </button>

                  <button
                    className="text-blue-600 hover:underline"
                    onClick={() => onEdit(ticket)}
                  >
                    Edit
                  </button>

                  <button
                    disabled={disabled}
                    className="text-red-600 hover:underline disabled:opacity-50"
                    onClick={() => onDelete(ticket._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  );
}

export default TicketTable;