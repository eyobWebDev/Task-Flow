import { Button } from "@/components/ui/button"
import CreateMilestoneDialog from "../components/create-milestone/CreateMilestoneDialog"
import { CheckCircle2, Flag, Plus } from "lucide-react"
import { formatOverviewDate } from "../../../../utils/overviewUtils"
import OverviewEmptyState from "./OverviewEmptyState"

export default function MilestonesCard({
    milestones,
    completedMilestoneCount,
    upcomingMilestones,
}) {
    const progress = milestones.length
        ? Math.round((completedMilestoneCount / milestones.length) * 100)
        : 0

    return (
        <section className="rounded-xl border border-white/[0.07] bg-[#191F26]/45 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-sky-300" />
                        <h3 className="text-sm font-semibold">Milestones</h3>
                    </div>
                    <p className="mt-1 text-xs text-[#899691]">
                        {completedMilestoneCount} of {milestones.length} completed
                    </p>
                </div>
                <span className="text-sm font-semibold text-[#D5DEDA]">{progress}%</span>
            </div>

            <div
                role="progressbar"
                aria-label="Milestone completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.08]"
            >
                <div
                    className="h-full rounded-full bg-sky-400 transition-[width]"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="mb-3 mt-5 flex items-center justify-between">
                <h4 className="text-xs font-medium text-[#A3ADA9]">Upcoming</h4>
                <CreateMilestoneDialog
                    trigger={
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 gap-1 px-2 text-xs text-emerald-300 hover:bg-emerald-400/10 hover:text-emerald-200"
                        >
                            <Plus size={13} />
                            Add
                        </Button>
                    }
                />
            </div>

            {upcomingMilestones.length ? (
                <div className="space-y-2">
                    {upcomingMilestones.map(milestone => (
                        <div
                            key={milestone._id || milestone.title}
                            className="flex items-start gap-3 rounded-lg bg-white/[0.035] p-3"
                        >
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-sky-400/10 text-sky-300">
                                <Flag size={14} />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-[#D5DEDA]">
                                    {milestone.title || "Untitled milestone"}
                                </p>
                                <p className="mt-1 text-xs text-[#899691]">
                                    {formatOverviewDate(milestone.dueDate) || "No due date"}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <OverviewEmptyState
                    icon={<Flag size={17} />}
                    title={milestones.length ? "All milestones complete" : "No milestones yet"}
                    description={milestones.length
                        ? "You’re all caught up."
                        : "Add a milestone to mark an important project date."}
                    compact
                />
            )}
        </section>
    )
}
