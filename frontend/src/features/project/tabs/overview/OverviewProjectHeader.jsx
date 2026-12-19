import { Button } from "@/components/ui/button"
import { useProjectStore } from "@/store/useProjectStore"
import { ArchiveRestore, Loader2, Pencil } from "lucide-react"
import EditProjectDrawer from "../../components/edit-project/EditProjectDrawer"
import { formatRelativeDate } from "../../../../utils/overviewUtils"

const projectStatuses = {
    active: {
        label: "Active",
        styles: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    },
    "on-hold": {
        label: "On hold",
        styles: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    },
    completed: {
        label: "Completed",
        styles: "border-sky-400/20 bg-sky-400/10 text-sky-300",
    },
    archive: {
        label: "Archived",
        styles: "border-slate-400/20 bg-slate-400/10 text-slate-300",
    },
}

export default function OverviewProjectHeader({ project }) {
    const { archiveProject, isArchivingProject } = useProjectStore()
    const status = projectStatuses[project.status] || projectStatuses.active

    return (
        <section className="flex flex-col justify-between gap-5 rounded-xl border border-white/[0.07] bg-[#191F26]/45 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-lg font-semibold tracking-tight">
                        Project overview
                    </h2>
                    <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${status.styles}`}>
                        {status.label}
                    </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#899691]">
                    {project.createdBy?.username && (
                        <span>Created by {project.createdBy.username}</span>
                    )}
                    {formatRelativeDate(project.updatedAt) && (
                        <span>Updated {formatRelativeDate(project.updatedAt)}</span>
                    )}
                    {project.visibility && (
                        <span className="capitalize">{project.visibility} project</span>
                    )}
                </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
                <EditProjectDrawer
                    trigger={
                        <Button
                            variant="outline"
                            className="h-9 gap-2 border-white/[0.1] bg-white/[0.03] text-[#D5DEDA] hover:bg-white/[0.08] hover:text-white"
                        >
                            <Pencil size={15} />
                            Edit
                        </Button>
                    }
                />
                <Button
                    variant="outline"
                    disabled={isArchivingProject}
                    onClick={() => archiveProject({ project, status: "archive" })}
                    className="h-9 gap-2 border-white/[0.1] bg-white/[0.03] text-[#D5DEDA] hover:bg-white/[0.08] hover:text-white"
                >
                    {isArchivingProject
                        ? <Loader2 size={15} className="animate-spin" />
                        : <ArchiveRestore size={15} />}
                    {project.status === "archive" ? "Restore" : "Archive"}
                </Button>
            </div>
        </section>
    )
}
