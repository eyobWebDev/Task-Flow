import { CheckSquare2 } from "lucide-react"
import TaskStatusBadge from "./TaskStatusBadge"

export default function TaskSubtasksSection({ subtasks = [] }) {
    const populatedSubtasks = subtasks.filter((subtask) => subtask && typeof subtask === "object")
    const completedCount = populatedSubtasks.filter((subtask) => subtask.status === "done").length

    return (
        <section aria-label="Subtasks" className="space-y-3">
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <CheckSquare2 size={16} className="text-[#A3ADA9]" />
                    <h2 className="text-sm font-semibold text-[#F0F4F2]">Subtasks</h2>
                </div>
                <span className="text-xs text-[#87938F]">
                    {completedCount}/{subtasks.length} complete
                </span>
            </div>

            {populatedSubtasks.length > 0 ? (
                <ul className="space-y-2">
                    {populatedSubtasks.map((subtask, index) => (
                        <li key={subtask._id || index} className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.06] bg-[#29333D]/55 px-3 py-2.5">
                            <span className="min-w-0 truncate text-sm text-[#D3DCD8]">{subtask.title || "Untitled subtask"}</span>
                            <TaskStatusBadge status={subtask.status} />
                        </li>
                    ))}
                </ul>
            ) : subtasks.length > 0 ? (
                <p className="rounded-lg border border-dashed border-white/[0.08] px-3 py-3 text-xs leading-relaxed text-[#87938F]">
                    {subtasks.length} subtask{subtasks.length === 1 ? "" : "s"} linked. Details are not included in the loaded task data.
                </p>
            ) : (
                <p className="rounded-lg border border-dashed border-white/[0.08] px-3 py-3 text-xs text-[#87938F]">
                    No subtasks on this task.
                </p>
            )}
        </section>
    )
}
