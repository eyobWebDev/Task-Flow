const statusLabels = {
    todo: "To do",
    "in-progress": "In progress",
    review: "In review",
    done: "Completed",
}

const statusStyles = {
    todo: "border-slate-300/20 bg-slate-300/10 text-slate-200",
    "in-progress": "border-sky-300/20 bg-sky-300/10 text-sky-200",
    review: "border-amber-300/20 bg-amber-300/10 text-amber-200",
    done: "border-emerald-300/20 bg-emerald-300/10 text-emerald-200",
}

export default function TaskStatusBadge({ status }) {
    if (!status) return null

    return (
        <span className={`inline-flex items-center rounded border px-2 py-1 text-[11px] font-medium ${statusStyles[status] || "border-white/10 bg-white/5 text-[#A3ADA9]"}`}>
            {statusLabels[status] || status}
        </span>
    )
}
