import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import CreateTaskForm from "./components/CreateTaskForm";
import { ClipboardPlus } from "lucide-react";
import { useState } from "react";
import { useProjectStore } from "@/store/useProjectStore";
import { useTaskStore } from "@/store/useTaskStore";


export default function CreateTaskDialog({ trigger }) {
    const [open, setOpen] = useState(false)
    const projectName = useProjectStore((state) => state.selectedProject?.name)
    const isCreatingTask = useTaskStore((state) => state.isCreatingTask)
    const handleOpenChange = (nextOpen) => {
        if (!nextOpen && isCreatingTask) return
        setOpen(nextOpen)
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                {trigger || <Button type="button">Create task</Button>}
            </DialogTrigger>
            <DialogContent className="flex max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1rem)] max-w-4xl flex-col gap-0 overflow-hidden border-white/[0.07] bg-[#222A33] p-0 text-[#F0F4F2] shadow-2xl sm:max-w-4xl sm:rounded-xl">
                <DialogHeader className="border-b border-white/[0.07] px-5 py-5 pr-14 text-left sm:px-7 sm:pr-16">
                    <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-300/15 bg-emerald-300/10 text-emerald-300">
                            <ClipboardPlus size={19} />
                        </div>
                        <div className="space-y-1">
                            <DialogTitle className="text-lg font-semibold tracking-tight text-[#F0F4F2]">
                                Create task
                            </DialogTitle>
                            <DialogDescription className="text-sm text-[#A3ADA9]">
                                {projectName
                                    ? `Add a task to ${projectName} and choose who will own it.`
                                    : "Add the details and choose who will own this task."}
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>
                <div className="flex min-h-0 flex-1 flex-col">
                    <CreateTaskForm setOpen={setOpen} />
                </div>
            </DialogContent>
        </Dialog>
    )
}