
import { Link } from "react-router-dom"
import {
    Folder,
    CalendarDays,
    Clock3,
    Users,
    ArrowUpRight,
    Flag
} from "lucide-react"
import { useWorkspaceStore } from "@/store/useWorkspaceStore"
import { useProjectStore } from "@/store/useProjectStore"

const statusStyles = {
    active: {
        label: "Active",
        dot: "bg-emerald-400",
        badge: "bg-emerald-400/10 text-emerald-300"
    },
    "on-Hold": {
        label: "On hold",
        dot: "bg-rose-400",
        badge: "bg-rose-400/10 text-rose-300"
    },
    completed: {
        label: "Completed",
        dot: "bg-blue-400",
        badge: "bg-blue-400/10 text-blue-300"
    },
    archive: {
        label: "Archived",
        dot: "bg-slate-400",
        badge: "bg-slate-400/10 text-slate-300"
    }
}

function getProgress(project) {
    if (typeof project.progress === "number") {
        return Math.min(100, Math.max(0, project.progress))
    }

    const milestones = project.milestones || []

    if (milestones.length === 0) {
        return project.status === "completed" ? 100 : 0
    }

    const completed = milestones.filter(
        milestone =>
            milestone.status === "completed" ||
            milestone.isCompleted === true
    ).length

    return Math.round((completed / milestones.length) * 100)
}

function formatDate(date) {
    if (!date) return "No due date"

    const parsed = new Date(date)

    if (Number.isNaN(parsed.getTime())) return "No due date"

    return parsed.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric"
    })
}

function getInitials(member) {
    const name = member?.username || member?.fullname || member?.name || "?"

    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0].toUpperCase())
        .join("")
}

export default function ProjectCard({ project }) {
    const { selectedWorkspace } = useWorkspaceStore()
    const {setSelectedProject} = useProjectStore()

    const status = statusStyles[project.status] || statusStyles.active
    const progress = getProgress(project)

    const milestones = project.milestones || []
    const nextMilestone = milestones.find(
        milestone =>
            milestone.status !== "completed" &&
            milestone.isCompleted !== true
    )

    const members = project.members || []

    const workspaceId = selectedWorkspace?._id
    const projectUrl = `/workspace/${workspaceId}/projects/${project._id}`

    return (
        <article className="group flex min-w-0 flex-col rounded-2xl border border-white/[0.055] bg-[#29333D] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition duration-200 hover:-translate-y-1 hover:border-emerald-400/20 hover:bg-[#2C3742] hover:shadow-[0_14px_35px_rgba(0,0,0,0.2)] sm:p-5">

            {/* Project identity */}
            <div className="flex items-start justify-between gap-3">

                <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                        <Folder size={19} />
                    </div>

                    <div className="min-w-0">
                        <h3 className="truncate font-semibold text-[#F0F4F2] transition group-hover:text-emerald-300">
                            {project.name}
                        </h3>

                        <p className="mt-1 line-clamp-2 min-h-5 text-sm leading-5 text-[#94A19D]">
                            {project.description || "No project description yet."}
                        </p>
                    </div>
                </div>

                <Link
                    to={projectUrl}
                    aria-label={`Open ${project.name}`}
                    className="shrink-0 rounded-lg p-2 text-[#87948F] transition hover:bg-white/[0.07] hover:text-white"
                >
                    <ArrowUpRight size={18} />
                </Link>
            </div>

            {/* Status and due date */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <span className={`inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium ${status.badge}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                    {status.label}
                </span>

                <div className="flex items-center gap-1.5 text-xs text-[#A3ADA9]">
                    <CalendarDays size={14} />
                    <span>{formatDate(project.dueDate)}</span>
                </div>
            </div>

            {/* Next milestone */}
            <div className="mt-5 rounded-xl bg-[#222A33]/65 p-3">
                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#A3ADA9]">
                    <Flag size={14} className="text-emerald-400" />
                    Next milestone
                </div>

                {nextMilestone ? (
                    <p className="truncate text-sm font-medium text-[#E1E8E4]">
                        {nextMilestone.name || nextMilestone.title || "Untitled milestone"}
                    </p>
                ) : (
                    <p className="text-sm text-[#788680]">
                        No pending milestones
                    </p>
                )}
            </div>

            {/* Progress */}
            <div className="mt-5">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#A3ADA9]">
                        Overall progress
                    </span>

                    <span className="text-sm font-semibold tabular-nums text-[#E5EAE8]">
                        {progress}%
                    </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#1D252D]">
                    <div
                        className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Footer */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">

                <div className="flex min-w-0 items-center gap-2">
                    <Users size={15} className="shrink-0 text-[#87948F]" />

                    <div className="flex items-center -space-x-2">
                        {members.slice(0, 4).map((member, index) => (
                            <div
                                key={member._id || member.id || index}
                                title={member.username || member.fullname || member.name}
                                className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#29333D] bg-[#45534F] text-[10px] font-semibold text-white"
                            >
                                {getInitials(member)}
                            </div>
                        ))}

                        {members.length > 4 && (
                            <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#29333D] bg-[#3A454F] text-[9px] font-semibold text-white">
                                +{members.length - 4}
                            </div>
                        )}

                        {members.length === 0 && (
                            <span className="text-xs text-[#87948F]">
                                No members
                            </span>
                        )}
                    </div>
                </div>

                <Link
                    to={projectUrl}
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#3B4853] px-3.5 py-2 text-xs font-semibold text-[#E5EAE8] transition hover:bg-emerald-600 hover:text-white"
                >
                    Open project
                    <ArrowUpRight size={14} />
                </Link>
            </div>
        </article>
    )
}
