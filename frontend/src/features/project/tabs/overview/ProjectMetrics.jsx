import { CalendarDays, Flag, ListTodo, Users } from "lucide-react"
import { formatOverviewDate, getDaysUntil } from "../../../../utils/overviewUtils"

export default function ProjectMetrics({
    project,
    taskCount,
    completedTaskCount,
    milestoneCount,
    completedMilestoneCount,
    memberCount,
}) {
    const daysUntil = getDaysUntil(project.dueDate)
    const deadlineDetail = daysUntil === null
        ? "No deadline set"
        : daysUntil < 0
            ? `Overdue by ${Math.abs(daysUntil)} ${Math.abs(daysUntil) === 1 ? "day" : "days"}`
            : daysUntil === 0
                ? "Due today"
                : `Due in ${daysUntil} ${daysUntil === 1 ? "day" : "days"}`

    const metrics = [
        {
            icon: <ListTodo size={17} />,
            label: "Tasks",
            value: taskCount,
            detail: `${completedTaskCount} completed`,
            accent: "text-emerald-300",
        },
        {
            icon: <Flag size={17} />,
            label: "Milestones",
            value: milestoneCount,
            detail: `${completedMilestoneCount} completed`,
            accent: "text-sky-300",
        },
        {
            icon: <Users size={17} />,
            label: "Team members",
            value: memberCount,
            detail: memberCount === 1 ? "Collaborator" : "Collaborators",
            accent: "text-violet-300",
        },
        {
            icon: <CalendarDays size={17} />,
            label: "Deadline",
            value: formatOverviewDate(project.dueDate) || "Not set",
            detail: deadlineDetail,
            accent: daysUntil !== null && daysUntil < 0
                ? "text-rose-300"
                : "text-amber-300",
            compact: true,
        },
    ]

    return (
        <section aria-label="Project metrics" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map(metric => (
                <div
                    key={metric.label}
                    className="rounded-xl border border-white/[0.07] bg-[#191F26]/45 p-4"
                >
                    <div className="flex items-center gap-2 text-xs text-[#A3ADA9]">
                        <span className={metric.accent}>{metric.icon}</span>
                        {metric.label}
                    </div>
                    <p className={`mt-3 font-semibold tracking-tight text-[#F0F4F2] ${metric.compact ? "text-lg" : "text-2xl"}`}>
                        {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-[#899691]">{metric.detail}</p>
                </div>
            ))}
        </section>
    )
}
