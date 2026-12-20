import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useProjectStore } from "@/store/useProjectStore"
import { useTaskStore } from "@/store/useTaskStore"
import { useState } from "react"
import TaskActivitySection from "./components/TaskActivitySection"
import TaskAttachmentsSection from "./components/TaskAttachmentsSection"
import TaskCommentsSection from "./components/TaskCommentsSection"
import TaskDescriptionSection from "./components/TaskDescriptionSection"
import TaskDetailsHeader from "./components/TaskDetailsHeader"
import TaskPropertiesPanel from "./components/TaskPropertiesPanel"
import TaskSubtasksSection from "./components/TaskSubtasksSection"

export default function TaskDetailsDrawer({
    trigger,
    onDeadlineSave,
    onSubmitComment,
    isSubmittingComment = false,
}) {
    const [open, setOpen] = useState(false)
    const selectedTask = useTaskStore((state) => state.selectedTask)
    const deleteTask = useTaskStore((state) => state.deleteTask)
    const changeStatus = useTaskStore((state) => state.changeStatus)
    const changePriority = useTaskStore((state) => state.changePriority)
    const selectedProject = useProjectStore((state) => state.selectedProject)

    const openDrawer = () => setOpen(true)
    const taskTrigger = typeof trigger === "function"
        ? trigger(openDrawer)
        : trigger
            ? <DrawerTrigger asChild>{trigger}</DrawerTrigger>
            : null

    const handleDelete = async () => {
        if (!selectedTask?._id || !selectedProject?._id) return
        const deleted = await deleteTask({ taskId: selectedTask._id, projectId: selectedProject._id })
        if (deleted) setOpen(false)
    }

    return (
        <Drawer direction="right" open={open} onOpenChange={setOpen}>
            {taskTrigger}
            <DrawerContent className="h-dvh w-full min-w-full max-w-none overflow-hidden border-white/[0.07] bg-[#222A33] p-0 text-[#F0F4F2] sm:min-w-[min(100vw,56rem)] sm:max-w-[56rem]">
                <TaskDetailsHeader
                    task={selectedTask}
                    projectName={selectedProject?.name}
                    onDelete={handleDelete}
                />
                <ScrollArea className="min-h-0 flex-1">
                    {selectedTask ? (
                        <div className="mx-auto max-w-5xl space-y-7 px-4 py-5 sm:px-6 sm:py-6">
                            <TaskPropertiesPanel
                                task={selectedTask}
                                members={selectedProject?.members || []}
                                onStatusChange={(status) => changeStatus({ taskId: selectedTask._id, status })}
                                onPriorityChange={(priority) => changePriority({ taskId: selectedTask._id, priority })}
                                onDeadlineSave={onDeadlineSave}
                            />
                            <TaskDescriptionSection description={selectedTask.description} />

                            <div className="grid gap-7 lg:grid-cols-2">
                                <TaskSubtasksSection subtasks={selectedTask.subtasks || []} />
                                <TaskAttachmentsSection attachments={selectedTask.attachments || []} />
                            </div>

                            <TaskCommentsSection
                                comments={selectedTask.comments || []}
                                onSubmitComment={onSubmitComment}
                                isSubmitting={isSubmittingComment}
                            />
                            <TaskActivitySection activities={selectedTask.activity || []} />
                        </div>
                    ) : (
                        <p className="p-6 text-sm text-[#A3ADA9]">Select a task to view its details.</p>
                    )}
                </ScrollArea>
            </DrawerContent>
        </Drawer>
    )
}
