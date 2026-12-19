
const statusItems = [
    {
        value: "active",
        label: "Active",
        color: "bg-emerald-400",
        textColor: "text-emerald-300"
    },
    {
        value: "on-Hold",
        label: "On hold",
        color: "bg-rose-400",
        textColor: "text-rose-300"
    },
    {
        value: "completed",
        label: "Completed",
        color: "bg-blue-400",
        textColor: "text-blue-300"
    },
    {
        value: "archive",
        label: "Archived",
        color: "bg-slate-400",
        textColor: "text-slate-300"
    }
]

export default function ProjectsStatusSummary({ projects = [] }) {
    return (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {statusItems.map(item => {
                const count = projects.filter(
                    project => project.status === item.value
                ).length

                return (
                    <div key={item.value} className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${item.color}`} />

                        <span className="text-sm text-[#A3ADA9]">
                            {item.label}
                        </span>

                        <span className={`text-sm font-semibold tabular-nums ${item.textColor}`}>
                            {count}
                        </span>
                    </div>
                )
            })}
        </div>
    )
}
