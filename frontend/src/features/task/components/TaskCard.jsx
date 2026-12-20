
import { FormatDateShort } from "@/utils/FormatDate"
import { useTaskStore } from "@/store/useTaskStore"
import {
    CalendarDays,
    GripVertical,
    MessageCircle,
    MoreHorizontal,
    Paperclip,
    UserRound,
    ListChecks,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import TaskPriorityBadge from "./TaskPriorityBadge"
import TaskStatusBadge from "./TaskStatusBadge"

const priorityBorder = {
    high: "border-l-red-400",
    urgent: "border-l-red-300",
    medium: "border-l-amber-300",
    low: "border-l-emerald-300",
}

export default function TaskCard({
    task,
    variant = "list",
    onOpenDetails,
    dragAttributes,
    dragPointerDown,
    dragHandleProps,
    dragNodeRef,
    dragStyle,
    isDragging = false,
    isDragOverlay = false,
    overlayLifted = false,
}) {
    const setSelectedTask = useTaskStore((state) => state.setSelectedTask)

    const priority = task.priority?.toLowerCase()
    const assignee =
        task.assignee && typeof task.assignee === "object"
            ? task.assignee
            : null

    const dueDate = task.dueDate ? FormatDateShort(task.dueDate) : null
    const commentsCount = task.comments?.length || 0
    const attachmentsCount = task.attachments?.length || 0
    const subtasksCount = task.subtasks?.length || 0
    const isKanban = variant === "kanban"

    const openTask = () => {
        if (isDragOverlay) return
        setSelectedTask(task)
        onOpenDetails?.()
    }

    const handleClick = (event) => {
        if (event.target.closest("[data-task-card-action]")) return
        openTask()
    }

    const handleKeyDown = (event) => {
        if (event.target !== event.currentTarget) return

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            openTask()
        }
    }

    return (
        <article
            {...dragAttributes}
            ref={dragNodeRef}
            style={dragStyle}
            role={isDragOverlay ? undefined : "button"}
            tabIndex={isDragOverlay ? -1 : 0}
            aria-label={
                isDragOverlay
                    ? undefined
                    : `Open task details: ${task.title}`
            }
            aria-hidden={isDragOverlay || undefined}
            onPointerDown={dragPointerDown}
            onClick={isDragOverlay ? undefined : handleClick}
            onKeyDown={handleKeyDown}
            className={`
                group relative flex flex-col text-left text-[#F0F4F2]
                border border-white/[0.07] bg-[#2B3540]
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-emerald-300/70

                ${isKanban
                    ? `
                        gap-3 rounded-lg border-l-[3px] p-3
                        ${priorityBorder[priority] || "border-l-[#A3ADA9]"}
                        transition-all duration-200 ease-out
                        ${!isDragging && !isDragOverlay
                            ? "cursor-pointer hover:bg-[#303D48] hover:border-white/15 hover:shadow-lg"
                            : ""}
                    `
                    : `
                        min-h-[215px] gap-0 rounded-xl p-4
                        cursor-pointer
                        shadow-[0_2px_10px_rgba(0,0,0,0.10)]
                        transition-all duration-200 ease-out
                        hover:-translate-y-0.5
                        hover:bg-[#303D48]
                        hover:border-emerald-300/20
                        hover:shadow-[0_10px_28px_rgba(0,0,0,0.18)]
                    `
                }

                ${isDragging ? "opacity-25" : ""}

                ${isDragOverlay
                    ? `pointer-events-none shadow-2xl ring-2 ring-emerald-300/40
                        ${overlayLifted ? "scale-[1.025]" : "scale-100"}`
                    : ""}

                motion-reduce:transition-none
            `}
        >
            {/* Top section */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-2">
                    {isKanban && (
                        dragHandleProps ? (
                            <button
                                {...dragHandleProps}
                                type="button"
                                aria-label={`Drag ${task.title} to another status`}
                                data-dnd-handle
                                className="-ml-2 -mt-1 flex h-7 w-6 shrink-0 cursor-grab items-center justify-center rounded-md text-[#82918B] transition hover:bg-white/10 hover:text-[#F0F4F2] active:cursor-grabbing"
                            >
                                <GripVertical size={15} />
                            </button>
                        ) : (
                            <span
                                className="-ml-2 -mt-1 flex h-7 w-6 shrink-0 items-center justify-center text-[#82918B]"
                                aria-hidden="true"
                            >
                                <GripVertical size={15} />
                            </span>
                        )
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                        <TaskPriorityBadge priority={task.priority} />
                        <TaskStatusBadge status={task.status} />
                    </div>
                </div>

                {isDragOverlay ? (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#A3ADA9]" aria-hidden="true">
                        <MoreHorizontal size={17} />
                    </span>
                ) : (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                aria-label={`Actions for ${task.title}`}
                                data-task-card-action
                                onClick={(event) => event.stopPropagation()}
                                onKeyDown={(event) => event.stopPropagation()}
                                className="-mr-2 -mt-2 h-8 w-8 shrink-0 rounded-lg text-[#A3ADA9] opacity-70 transition hover:bg-white/10 hover:text-white group-hover:opacity-100"
                            >
                                <MoreHorizontal size={17} />
                            </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                            align="end"
                            className="border-white/10 bg-[#29333D] text-[#F0F4F2]"
                        >
                            <DropdownMenuItem
                                onSelect={openTask}
                                className="focus:bg-white/10 focus:text-[#F0F4F2]"
                            >
                                Edit task details
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}
            </div>

            {/* Task title and description */}
            <div className={isKanban ? "space-y-2" : "mt-4 space-y-2"}>
                <h3 className={`
                    font-semibold tracking-[-0.025em] text-[#F0F4F2]
                    leading-snug
                    ${isKanban ? "text-sm" : "text-base"}
                `}>
                    {task.title}
                </h3>

                {task.description && (
                    <p className={`
                        line-clamp-3 leading-relaxed text-[#A3ADA9]
                        ${isKanban ? "text-xs line-clamp-2" : "text-[13px]"}
                    `}>
                        {task.description}
                    </p>
                )}
            </div>

            {/* Footer */}
            <div className={`
                mt-auto
                ${isKanban ? "pt-3" : "pt-5"}
            `}>
                {!isKanban && (
                    <div className="mb-3 h-px bg-white/[0.07]" />
                )}

                <div className={`
                    flex items-center justify-between gap-3
                    ${isKanban ? "flex-wrap" : ""}
                `}>
                    {/* Ownership and deadline */}
                    <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
                        {assignee && (
                            <div className="flex min-w-0 items-center gap-2">
                                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#A8D8BC]/15 bg-[#30443C] text-[#A8D8BC]">
                                    <UserRound size={13} />
                                </div>

                                <span className="max-w-[110px] truncate text-xs font-medium text-[#C4CEC9]">
                                    {assignee.username || assignee.fullName || "Assignee"}
                                </span>
                            </div>
                        )}

                        {dueDate && (
                            <div className="flex items-center gap-1.5 text-xs text-[#A3ADA9]">
                                <CalendarDays size={14} className="shrink-0 text-[#8D9B95]" />
                                <span>{dueDate}</span>
                            </div>
                        )}
                    </div>

                    {/* Task activity */}
                    <div className="flex shrink-0 items-center gap-3 text-xs text-[#A3ADA9]">
                        {subtasksCount > 0 && (
                            <span className="flex items-center gap-1">
                                <ListChecks size={14} />
                                {subtasksCount}
                            </span>
                        )}

                        {commentsCount > 0 && (
                            <span className="flex items-center gap-1">
                                <MessageCircle size={14} />
                                {commentsCount}
                            </span>
                        )}

                        {attachmentsCount > 0 && (
                            <span className="flex items-center gap-1">
                                <Paperclip size={14} />
                                {attachmentsCount}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </article>
    )
}
