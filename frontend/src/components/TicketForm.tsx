import { useState } from "react";
import type { FormEvent } from "react";
import { getApiError } from "../utils/api-error";

import {
    PRIORITIES,
    STATUSES,
} from "../types/ticket.types";

import type {
    Ticket,
    TicketInput,
    TicketPriority,
    TicketStatus,
} from "../types/ticket.types";

import { ticketSchema }
    from "../validators/ticket.validator";

interface Props {
    ticket?: Ticket;
    busy: boolean;
    onSubmit: (data: TicketInput) => Promise<void>;
    onCancel: () => void;
}

function TicketForm({
    ticket,
    busy,
    onSubmit,
    onCancel,
}: Props) {

    const [form, setForm] = useState<TicketInput>({
        title: ticket?.title ?? "",
        description: ticket?.description ?? "",
        customerName: ticket?.customerName ?? "",
        customerEmail: ticket?.customerEmail ?? "",
        priority: ticket?.priority ?? "Medium",
        status: ticket?.status ?? "Open",
    });

    const [errors, setErrors] = useState<
        Partial<Record<keyof TicketInput, string>>
    >({});

    // Update individual form fields
    function handleChange<K extends keyof TicketInput>(
        field: K,
        value: TicketInput[K]
    ) {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [field]: undefined,
        }));
        setServerError("");
    }

    const [serverError, setServerError] = useState<string>("");

    async function handleSubmit(
        e: FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        if (busy) return;

        setServerError("");

        // Frontend validation
        const result = ticketSchema.safeParse(form);

        if (!result.success) {
            const fieldErrors: Partial<
                Record<keyof TicketInput, string>
            > = {};

            result.error.issues.forEach((issue) => {
                const field = issue.path[0] as keyof TicketInput;
                fieldErrors[field] = issue.message;
            });

            setErrors(fieldErrors);
            return;
        }

        setErrors({});

        // Submit validated data to backend
        try {
            await onSubmit(result.data);
        } catch (error) {
            const apiError = getApiError(error);

            setServerError(apiError.message);

            const fieldErrors: Partial<
                Record<keyof TicketInput, string>
            > = {};

            apiError.errors.forEach((issue) => {
                if (
                    Object.prototype.hasOwnProperty.call(
                        form,
                        issue.field
                    )
                ) {
                    fieldErrors[
                        issue.field as keyof TicketInput
                    ] = issue.message;
                }
            });

            setErrors(fieldErrors);
        }
    }


    const inputClass =
        "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2";

    const fields = [
        { name: "title", label: "Ticket Title", type: "text" },
        { name: "customerName", label: "Customer Name", type: "text" },
        { name: "customerEmail", label: "Customer Email", type: "email" },
    ] as const;

    return (
        <div className="rounded-lg border border-gray-200 bg-white p-6">

            <h2 className="mb-5 text-xl font-semibold">
                {ticket ? "Edit Ticket" : "Create Ticket"}
            </h2>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
            >
                {serverError && (
                    <div
                        role="alert"
                        className="rounded-lg bg-red-100 p-3 text-sm text-red-700"
                    >
                        {serverError}
                    </div>
                )}
                {fields.map((field) => (
                    <label key={field.name} className="block text-sm">
                        {field.label}

                        <input
                            type={field.type}
                            className={inputClass}
                            value={form[field.name]}
                            onChange={(e) =>
                                handleChange(field.name, e.target.value)
                            }
                        />

                        {errors[field.name] && (
                            <span className="text-xs text-red-600">
                                {errors[field.name]}
                            </span>
                        )}
                    </label>
                ))}

                <label className="block text-sm">
                    Description

                    <textarea
                        rows={4}
                        className={inputClass}
                        value={form.description}
                        onChange={(e) =>
                            handleChange("description", e.target.value)
                        }
                    />

                    {errors.description && (
                        <span className="text-xs text-red-600">
                            {errors.description}
                        </span>
                    )}
                </label>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <label className="text-sm">
                        Priority

                        <select
                            className={inputClass}
                            value={form.priority}
                            onChange={(e) =>
                                handleChange(
                                    "priority",
                                    e.target.value as TicketPriority
                                )
                            }
                        >
                            {PRIORITIES.map((priority) => (
                                <option key={priority} value={priority}>
                                    {priority}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="text-sm">
                        Status

                        <select
                            className={inputClass}
                            value={form.status}
                            onChange={(e) =>
                                handleChange(
                                    "status",
                                    e.target.value as TicketStatus
                                )
                            }
                        >
                            {STATUSES.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                    </label>

                </div>

                <div className="flex justify-end gap-3">

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={busy}
                        className="rounded-lg border px-4 py-2 disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={busy}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {busy
                            ? "Please wait..."
                            : ticket
                                ? "Update Ticket"
                                : "Create Ticket"}
                    </button>

                </div>
            </form>
        </div>
    );
}

export default TicketForm;