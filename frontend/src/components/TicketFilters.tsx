import {
    PRIORITIES,
    STATUSES,
} from "../types/ticket.types";

import type {
    TicketFilterValues,
    TicketPriority,
    TicketStatus,
} from "../types/ticket.types";

interface Props {
    filters: TicketFilterValues;
    onChange: (filters: TicketFilterValues) => void;
}

function TicketFilters({ filters, onChange }: Props) {
    const inputClass =
        "w-full rounded-lg border border-gray-300 bg-white px-3 py-2";

    return (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">

            <input
                type="search"
                placeholder="Search by title or email..."
                aria-label="Search tickets"
                className={`${inputClass} md:col-span-2`}
                value={filters.search}
                onChange={(e) =>
                    onChange({
                        ...filters,
                        search: e.target.value,
                    })
                }
            />

            <select
                aria-label="Filter by status"
                className={inputClass}
                value={filters.status}
                onChange={(e) =>
                    onChange({
                        ...filters,
                        status: e.target.value as TicketStatus | "",
                    })
                }
            >
                <option value="">All Status</option>

                {STATUSES.map((status) => (
                    <option key={status} value={status}>
                        {status}
                    </option>
                ))}
            </select>

            <select
                aria-label="Filter by priority"
                className={inputClass}
                value={filters.priority}
                onChange={(e) =>
                    onChange({
                        ...filters,
                        priority: e.target.value as TicketPriority | "",
                    })
                }
            >
                <option value="">All Priority</option>

                {PRIORITIES.map((priority) => (
                    <option key={priority} value={priority}>
                        {priority}
                    </option>
                ))}
            </select>

        </div>
    );
}

export default TicketFilters;