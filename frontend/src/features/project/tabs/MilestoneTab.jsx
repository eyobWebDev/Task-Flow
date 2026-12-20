import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { useProjectStore } from "@/store/useProjectStore"
import { FormatDate } from "@/utils/FormatDate"
import CreateMilestoneDialog from "./components/create-milestone/CreateMilestoneDialog"
import { CalendarDays, Check, CheckCircle2, Circle, Flag, Loader2, Plus, Trash2 } from "lucide-react"

export default function MilestoneTab() {
    const {
        selectedProject,
        isGettingProject,
        removeMilestone,
        toggleCompleteMilestone,
    } = useProjectStore()
    const milestones = selectedProject?.milestones || []
    const completedCount = milestones.filter(milestone => milestone.isComplete).length
    const progress = milestones.length
        ? Math.round((completedCount / milestones.length) * 100)
        : 0

    if (isGettingProject || !selectedProject) {
        return (
            <div className="flex min-h-64 items-center justify-center text-[#A3ADA9]">
                <Loader2 className="mr-2 size-5 animate-spin text-emerald-300" />
                <span className="text-sm">Loading milestones...</span>
            </div>
        )
    }

    return (
        <section className="space-y-6 p-4 text-[#D5DEDA] sm:p-6">
            <header className="flex flex-col gap-5 rounded-2xl border border-white/[0.07] bg-[#191F26]/55 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="min-w-0">
                    <div className="flex items-center gap-3">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                            <Flag size={20} />
                        </span>
                        <div>
                            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Milestones</h1>
                            <p className="mt-1 text-sm text-[#899691]">
                                Track important checkpoints for this project.
                            </p>
                        </div>
                    </div>
                </div>
                <CreateMilestoneDialog
                    trigger={
                        <Button className="h-10 shrink-0 gap-2 bg-emerald-400 px-4 font-medium text-[#102019] hover:bg-emerald-300">
                            <Plus size={16} />
                            Add milestone
                        </Button>
                    }
                />
            </header>

            <div className="rounded-2xl border border-white/[0.07] bg-[#191F26]/45 p-5 sm:p-6">
                <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h2 className="text-sm font-semibold text-[#D5DEDA]">Project progress</h2>
                        <p className="mt-1 text-sm text-[#899691]">
                            {completedCount} of {milestones.length} milestones completed
                        </p>
                    </div>
                    <span className="text-sm font-semibold text-emerald-300">{progress}%</span>
                </div>
                <div
                    role="progressbar"
                    aria-label="Milestone completion"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                    className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.08]"
                >
                    <div
                        className="h-full rounded-full bg-emerald-400 transition-[width]"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {milestones.length ? (
                <div className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                        <h2 className="text-sm font-semibold text-[#A3ADA9]">All milestones</h2>
                        <span className="text-xs text-[#899691]">{milestones.length}</span>
                    </div>
                    <div className="grid gap-3">
                        {milestones.map((milestone, index) => (
                            <article
                                key={milestone._id || `${milestone.title}-${index}`}
                                className={`rounded-xl border p-4 transition-colors sm:p-5 ${
                                    milestone.isComplete
                                        ? "border-emerald-400/15 bg-emerald-400/[0.035]"
                                        : "border-white/[0.07] bg-[#191F26]/45 hover:border-white/[0.12]"
                                }`}
                            >
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <Checkbox
                                        checked={milestone.isComplete}
                                        aria-label={`Mark ${milestone.title || "milestone"} as ${milestone.isComplete ? "incomplete" : "complete"}`}
                                        onCheckedChange={() => toggleCompleteMilestone({
                                            projectId: selectedProject._id,
                                            milestoneId: milestone._id,
                                        })}
                                        className="mt-1 border-white/25 data-[state=checked]:border-emerald-400 data-[state=checked]:bg-emerald-400 data-[state=checked]:text-[#102019]"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className={`break-words text-base font-semibold ${
                                                milestone.isComplete ? "text-[#899691] line-through" : "text-[#E4EBE7]"
                                            }`}>
                                                {milestone.title || "Untitled milestone"}
                                            </h3>
                                            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium ${
                                                milestone.isComplete
                                                    ? "bg-emerald-400/10 text-emerald-300"
                                                    : "bg-sky-400/10 text-sky-300"
                                            }`}>
                                                {milestone.isComplete
                                                    ? <CheckCircle2 size={12} />
                                                    : <Circle size={12} />}
                                                {milestone.isComplete ? "Completed" : "In progress"}
                                            </span>
                                        </div>
                                        {milestone.description && (
                                            <p className={`mt-2 whitespace-pre-wrap text-sm leading-6 ${
                                                milestone.isComplete ? "text-[#899691]" : "text-[#A3ADA9]"
                                            }`}>
                                                {milestone.description}
                                            </p>
                                        )}
                                        {milestone.dueDate && (
                                            <div className="mt-3 inline-flex items-center gap-2 text-xs text-[#899691]">
                                                <CalendarDays size={14} />
                                                <span>Due {FormatDate(milestone.dueDate)}</span>
                                            </div>
                                        )}
                                    </div>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        aria-label={`Delete ${milestone.title || "milestone"}`}
                                        onClick={() => removeMilestone({
                                            projectId: selectedProject._id,
                                            milestoneId: milestone._id,
                                        })}
                                        className="size-9 shrink-0 text-[#899691] hover:bg-rose-400/10 hover:text-rose-300"
                                    >
                                        <Trash2 size={16} />
                                    </Button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center rounded-2xl border border-dashed border-white/[0.12] bg-[#191F26]/30 px-5 py-12 text-center">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                        <Check size={22} />
                    </span>
                    <h2 className="mt-4 text-base font-semibold text-[#D5DEDA]">No milestones yet</h2>
                    <p className="mt-1 max-w-sm text-sm leading-6 text-[#899691]">
                        Add a milestone to mark an important project checkpoint.
                    </p>
                    <CreateMilestoneDialog
                        trigger={
                            <Button variant="outline" className="mt-5 gap-2 border-white/10 bg-white/[0.03]">
                                <Plus size={15} />
                                Create your first milestone
                            </Button>
                        }
                    />
                </div>
            )}
        </section>
    )
}