import { Button } from "@/components/ui/button"
import CreateTaskDialog from "@/features/task/CreateTaskDialog"
import { CircleDot, ListTodo, Plus } from "lucide-react"
import OverviewEmptyState from "./OverviewEmptyState"

const taskStatuses = [
    { value: "todo", label: "To do", color: "bg-slate-400", textColor: "text-slate-300" },
    { value: "in-progress", label: "In progress", color: "bg-sky-400", textColor: "text-sky-300" },
    { value: "review", label: "In review", color: "bg-amber-400", textColor: "text-amber-300" },
    { value: "done", label: "Done", color: "bg-emerald-400", textColor: "text-emerald-300" },
]

export default function TaskProgressCard({ tasks, completedTaskCount }) {
    const progress = tasks.length
        ? Math.round((completedTaskCount / tasks.length) * 100)
        : 0
    const getTaskCount = status =>
        tasks.filter(task => task.status === status).length

    return (
        <section className="rounded-xl border border-white/[0.07] bg-[#191F26]/45 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2">
                        <CircleDot size={16} className="text-emerald-300" />
                        <h3 className="text-sm font-semibold">Task progress</h3>
                    </div>
                    <p className="mt-1 text-xs text-[#899691]">
                        {completedTaskCount} of {tasks.length} tasks completed
                    </p>
                </div>
                <span className="text-2xl font-semibold tracking-tight">{progress}%</span>
            </div>

            <div
                role="progressbar"
                aria-label="Task completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                className="mt-5 h-2 overflow-hidden rounded-full bg-white/[0.08]"
            >
                <div
                    className="h-full rounded-full bg-emerald-400 transition-[width]"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {taskStatuses.map(status => {
                    const count = getTaskCount(status.value)
                    const percentage = tasks.length ? (count / tasks.length) * 100 : 0

                    return (
                        <div key={status.value} className="rounded-lg bg-white/[0.035] p-3">
                            <div className="flex items-center justify-between gap-3 text-xs">
                                <span className="flex items-center gap-2 text-[#A3ADA9]">
                                    <span className={`h-2 w-2 rounded-full ${status.color}`} />
                                    {status.label}
                                </span>
                                <span className={`font-medium ${status.textColor}`}>{count}</span>
                            </div>
                            <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.07]">
                                <div
                                    className={`h-full rounded-full ${status.color}`}
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>
                        </div>
                    )
                })}
            </div>

            {tasks.length === 0 && (
                <div className="mt-5">
                    <OverviewEmptyState
                        icon={<ListTodo size={18} />}
                        title="No tasks yet"
                        description="Add a task to start tracking project progress."
                        compact
                    />
                    <div className="mt-3 flex justify-center">
                        <CreateTaskDialog
                            trigger={
                                <Button size="sm" className="h-8 gap-2 bg-emerald-600 text-white hover:bg-emerald-500">
                                    <Plus size={14} />
                                    Add task
                                </Button>
                            }
                        />
                    </div>
                </div>
            )}
        </section>
    )
}
