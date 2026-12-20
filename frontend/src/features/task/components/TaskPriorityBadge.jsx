const priorityStyles = {
    high: "border-red-400/25 bg-red-400/10 text-red-200",
    urgent: "border-red-300/30 bg-red-400/15 text-red-100",
    medium: "border-amber-300/25 bg-amber-300/10 text-amber-200",
    low: "border-emerald-300/25 bg-emerald-300/10 text-emerald-200",
}

export default function TaskPriorityBadge({ priority }) {
    if (!priority) return null

    const normalizedPriority = priority.toLowerCase()

    return (
        <span className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 text-[11px] font-medium capitalize ${priorityStyles[normalizedPriority] || "border-white/10 bg-white/5 text-[#A3ADA9]"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${normalizedPriority === "high" || normalizedPriority === "urgent" ? "bg-red-400" : normalizedPriority === "medium" ? "bg-amber-300" : normalizedPriority === "low" ? "bg-emerald-300" : "bg-[#A3ADA9]"}`} />
            {priority}
        </span>
    )
}
