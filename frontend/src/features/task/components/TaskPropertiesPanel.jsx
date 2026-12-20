import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarDays, CircleDot, Flag, Loader2, UserRound } from "lucide-react"
import { useState } from "react"
import { FormatDateShort } from "@/utils/FormatDate"
import TaskDeadlineField from "./TaskDeadlineField"

const statuses = [
    { value: "todo", label: "To do" },
    { value: "in-progress", label: "In progress" },
    { value: "review", label: "In review" },
    { value: "done", label: "Completed" },
]

const priorities = [
    { value: "urgent", label: "Urgent" },
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" },
]

function getAssignee(task, members) {
    if (task?.assignee && typeof task.assignee === "object") return task.assignee
    const assigneeId = task?.assignee ? String(task.assignee) : ""
    const member = members.find((item) => String(item.userId?._id || item.userId || "") === assigneeId)
    return member?.userId && typeof member.userId === "object" ? member.userId : null
}

function PropertyLabel({ icon, children }) {
    return (
        <span className="flex items-center gap-2 text-xs font-medium text-[#A3ADA9]">
            {icon}
            {children}
        </span>
    )
}

function PropertyCell({ children, className = "" }) {
    return (
        <div className={`min-w-0 space-y-2 rounded-lg border border-white/[0.06] bg-[#222A33]/70 p-3 ${className}`}>
            {children}
        </div>
    )
}

export default function TaskPropertiesPanel({ task, members = [], onStatusChange, onPriorityChange, onDeadlineSave }) {
    const [pendingField, setPendingField] = useState(null)
    const assignee = getAssignee(task, members)
    const status = statuses.some((item) => item.value === task?.status) ? task.status : ""
    const priority = priorities.some((item) => item.value === task?.priority?.toLowerCase())
        ? task.priority.toLowerCase()
        : ""

    const updateProperty = async (field, update) => {
        setPendingField(field)
        try {
            await update()
        } finally {
            setPendingField(null)
        }
    }

    return (
        <section aria-label="Task properties" className="space-y-3">
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-[#F0F4F2]">Properties</h2>
                <span className="text-[11px] text-[#87938F]">Status and priority save immediately</span>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
                <PropertyCell>
                    <PropertyLabel icon={<CircleDot size={14} className="text-[#87938F]" />}>Status</PropertyLabel>
                    <Select
                        value={status}
                        onValueChange={(value) => updateProperty("status", () => onStatusChange(value))}
                        disabled={!task?._id || pendingField !== null}
                    >
                        <SelectTrigger className="h-9 border-white/[0.08] bg-[#29333D] text-sm text-[#F0F4F2] focus:ring-emerald-300/20">
                            {pendingField === "status" && <Loader2 size={14} className="mr-2 animate-spin text-[#A3ADA9]" />}
                            <SelectValue placeholder={task?.status || "Choose status"} />
                        </SelectTrigger>
                        <SelectContent className="border-white/[0.08] bg-[#29333D] text-[#F0F4F2]">
                            {statuses.map((item) => (
                                <SelectItem key={item.value} value={item.value} className="focus:bg-white/[0.07] focus:text-[#F0F4F2]">
                                    {item.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </PropertyCell>

                <PropertyCell>
                    <PropertyLabel icon={<Flag size={14} className="text-[#87938F]" />}>Priority</PropertyLabel>
                    <Select
                        value={priority}
                        onValueChange={(value) => updateProperty("priority", () => onPriorityChange(value))}
                        disabled={!task?._id || pendingField !== null}
                    >
                        <SelectTrigger className="h-9 border-white/[0.08] bg-[#29333D] text-sm text-[#F0F4F2] focus:ring-emerald-300/20">
                            {pendingField === "priority" && <Loader2 size={14} className="mr-2 animate-spin text-[#A3ADA9]" />}
                            <SelectValue placeholder={task?.priority || "Choose priority"} />
                        </SelectTrigger>
                        <SelectContent className="border-white/[0.08] bg-[#29333D] text-[#F0F4F2]">
                            {priorities.map((item) => (
                                <SelectItem key={item.value} value={item.value} className="focus:bg-white/[0.07] focus:text-[#F0F4F2]">
                                    {item.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </PropertyCell>

                <PropertyCell>
                    <PropertyLabel icon={<UserRound size={14} className="text-[#87938F]" />}>Assignee</PropertyLabel>
                    {assignee ? (
                        <div className="flex min-w-0 items-center gap-2">
                            <Avatar className="size-7 border border-white/[0.08]">
                                <AvatarImage src={assignee.profilePic} alt="" />
                                <AvatarFallback className="bg-white/[0.06] text-[10px] text-[#D3DCD8]">
                                    {(assignee.fullName || assignee.username || "U").slice(0, 1).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                            <span className="truncate text-sm text-[#E4EBE8]">
                                {assignee.fullName || assignee.username || "Project member"}
                            </span>
                        </div>
                    ) : (
                        <p className="text-sm text-[#87938F]">No assignee</p>
                    )}
                </PropertyCell>

                <div className="sm:col-span-2">
                    <TaskDeadlineField
                        taskId={task?._id}
                        dueDate={task?.dueDate}
                        onSave={onDeadlineSave}
                    />
                </div>
                {task?.startDate && (
                    <PropertyCell>
                        <PropertyLabel icon={<CalendarDays size={14} className="text-[#87938F]" />}>Start date</PropertyLabel>
                        <p className="text-sm text-[#E4EBE8]">{FormatDateShort(task.startDate)}</p>
                    </PropertyCell>
                )}
                {task?.completedAt && (
                    <PropertyCell>
                        <PropertyLabel icon={<CalendarDays size={14} className="text-[#87938F]" />}>Completed</PropertyLabel>
                        <p className="text-sm text-[#E4EBE8]">{FormatDateShort(task.completedAt)}</p>
                    </PropertyCell>
                )}
            </div>

            {Array.isArray(task?.collaborators) && task.collaborators.length > 0 && (
                <div className="flex items-center gap-2 text-xs text-[#A3ADA9]">
                    <UserRound size={14} />
                    {task.collaborators.length} collaborator{task.collaborators.length === 1 ? "" : "s"}
                </div>
            )}
        </section>
    )
}
