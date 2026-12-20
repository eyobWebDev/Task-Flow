import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    DrawerClose,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer"
import { MoreHorizontal, Trash2, X } from "lucide-react"

export default function TaskDetailsHeader({ task, projectName, onDelete }) {
    const taskId = task?._id ? String(task._id).slice(-6).toUpperCase() : null

    return (
        <DrawerHeader className="shrink-0 border-b border-white/[0.07] bg-[#222A33] px-4 py-4 text-left sm:px-6">
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                        {taskId && (
                            <span className="rounded border border-white/[0.08] bg-white/[0.04] px-2 py-1 font-mono text-[10px] tracking-wide text-[#A3ADA9]">
                                TASK-{taskId}
                            </span>
                        )}
                        {projectName && (
                            <span className="truncate text-xs text-[#A3ADA9]">{projectName}</span>
                        )}
                    </div>
                    <DrawerTitle className="break-words text-xl font-semibold leading-tight tracking-tight text-[#F0F4F2] sm:text-2xl">
                        {task?.title || "Task details"}
                    </DrawerTitle>
                    <DrawerDescription className="text-xs text-[#87938F]">
                        Review task details and update its status or priority.
                    </DrawerDescription>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                aria-label="Task actions"
                                className="size-9 text-[#A3ADA9] hover:bg-white/[0.06] hover:text-[#F0F4F2]"
                            >
                                <MoreHorizontal size={18} />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="border-white/[0.08] bg-[#29333D] text-[#F0F4F2]">
                            <DropdownMenuItem
                                onSelect={onDelete}
                                className="text-rose-300 focus:bg-rose-400/10 focus:text-rose-200"
                            >
                                <Trash2 size={15} />
                                Delete task
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <DrawerClose asChild>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label="Close task details"
                            className="size-9 text-[#A3ADA9] hover:bg-white/[0.06] hover:text-[#F0F4F2]"
                        >
                            <X size={18} />
                        </Button>
                    </DrawerClose>
                </div>
            </div>
        </DrawerHeader>
    )
}
