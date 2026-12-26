import type { TicketStats }
    from "../types/ticket.types";

interface Props {
    stats: TicketStats;
}

function DashboardStats({ stats }: Props) {
    const cards = [
        {
            label: "Total Tickets",
            value: stats.total,
            color: "text-blue-600",
        },
        {
            label: "Open Tickets",
            value: stats.open,
            color: "text-orange-600",
        },
        {
            label: "Resolved Tickets",
            value: stats.resolved,
            color: "text-green-600",
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {cards.map((card) => (
                <div
                    key={card.label}
                    className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
                >
                    <p className="text-sm text-gray-500">
                        {card.label}
                    </p>

                    <h2 className={`mt-2 text-3xl font-bold ${card.color}`}>
                        {card.value}
                    </h2>
                </div>
            ))}
        </div>
    );
}

export default DashboardStats;