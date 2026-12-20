import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useProjectStore } from "@/store/useProjectStore";
import { useState } from "react";
import { errorToaster } from "@/widget/toaster";
import { useTaskStore } from "@/store/useTaskStore";
import { CalendarDays, ClipboardList, Flag, Loader2, Text } from "lucide-react";
import ChooseAssignee from "./ChooseAssignee";


export default function CreateTaskForm({ setOpen }) {
    const selectedProject = useProjectStore((state) => state.selectedProject)
    const createTask = useTaskStore((state) => state.createTask)
    const isCreatingTask = useTaskStore((state) => state.isCreatingTask)
    const members = selectedProject?.members || []
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [dueDate, setDueDate] = useState("")
    const [priority, setPriority] = useState("")
    const [assignee, setAssignee] = useState("")
    const [validationErrors, setValidationErrors] = useState({})

    const handleSubmit = async (e) => {
        e.preventDefault()

        const nextErrors = {}
        if (!title) nextErrors.title = "Task title is required."
        if (!assignee) nextErrors.assignee = "Choose a project member to assign this task."
        if (Object.keys(nextErrors).length > 0) {
            setValidationErrors(nextErrors)
            errorToaster(nextErrors.title || nextErrors.assignee, "", "X")
            return
        }

        setValidationErrors({})
        const created = await createTask({
            title,
            description,
            dueDate,
            priority,
            assignee,
            projectId: selectedProject._id,
        })
        if (created) setOpen(false)
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
                <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(250px,0.8fr)]">
                    <div className="space-y-5">
                        <section className="space-y-4 rounded-xl border border-white/[0.07] bg-[#29333D]/55 p-4 sm:p-5">
                            <div className="flex items-start gap-3">
                                <ClipboardList size={17} className="mt-0.5 shrink-0 text-emerald-300" />
                                <div className="space-y-1">
                                    <h3 className="text-sm font-semibold text-[#E4EBE8]">Task details</h3>
                                    <p className="text-xs leading-relaxed text-[#87938F]">Start with a clear title and add context if needed.</p>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="create-task-title" className="flex items-center gap-1.5 text-sm font-medium text-[#E4EBE8]">
                                    Task title <span className="text-emerald-300" aria-label="required">*</span>
                                </label>
                                <Input
                                    id="create-task-title"
                                    autoFocus
                                    value={title}
                                    onChange={(event) => {
                                        setTitle(event.target.value)
                                        setValidationErrors((current) => ({ ...current, title: undefined }))
                                    }}
                                    disabled={isCreatingTask}
                                    aria-invalid={Boolean(validationErrors.title)}
                                    aria-describedby={validationErrors.title ? "create-task-title-error" : "create-task-title-hint"}
                                    placeholder="e.g. Prepare project kickoff"
                                    className="h-10 border-white/[0.09] bg-[#191F26]/60 text-[#F0F4F2] placeholder:text-[#77837F] focus-visible:border-emerald-300/40 focus-visible:ring-emerald-300/20"
                                />
                                <p id="create-task-title-hint" className="text-xs text-[#87938F]">Use a short, descriptive title.</p>
                                {validationErrors.title && <p id="create-task-title-error" className="text-xs text-rose-300">{validationErrors.title}</p>}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="create-task-description" className="flex items-center gap-2 text-sm font-medium text-[#E4EBE8]">
                                    <Text size={14} className="text-[#A3ADA9]" />
                                    Description <span className="text-xs font-normal text-[#87938F]">Optional</span>
                                </label>
                                <textarea
                                    id="create-task-description"
                                    value={description}
                                    onChange={(event) => setDescription(event.target.value)}
                                    disabled={isCreatingTask}
                                    rows={4}
                                    placeholder="Add context, requirements, or helpful links..."
                                    className="w-full resize-y rounded-md border border-white/[0.09] bg-[#191F26]/60 px-3 py-2.5 text-sm text-[#F0F4F2] outline-none transition placeholder:text-[#77837F] focus-visible:border-emerald-300/40 focus-visible:ring-2 focus-visible:ring-emerald-300/20 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                            </div>
                        </section>

                        <section className="space-y-4 rounded-xl border border-white/[0.07] bg-[#29333D]/35 p-4 sm:p-5">
                            <div className="space-y-1">
                                <h3 className="text-sm font-semibold text-[#E4EBE8]">Planning</h3>
                                <p className="text-xs text-[#87938F]">Set a deadline or priority when it helps.</p>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label htmlFor="create-task-due-date" className="flex items-center gap-2 text-sm font-medium text-[#E4EBE8]">
                                        <CalendarDays size={14} className="text-[#A3ADA9]" />
                                        Due date <span className="text-xs font-normal text-[#87938F]">Optional</span>
                                    </label>
                                    <Input
                                        id="create-task-due-date"
                                        type="date"
                                        value={dueDate}
                                        onChange={(event) => setDueDate(event.target.value)}
                                        disabled={isCreatingTask}
                                        className="h-10 border-white/[0.09] bg-[#191F26]/60 text-[#F0F4F2] scheme-dark focus-visible:border-emerald-300/40 focus-visible:ring-emerald-300/20"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="create-task-priority" className="flex items-center gap-2 text-sm font-medium text-[#E4EBE8]">
                                        <Flag size={14} className="text-[#A3ADA9]" />
                                        Priority <span className="text-xs font-normal text-[#87938F]">Optional</span>
                                    </label>
                                    <Select value={priority} onValueChange={setPriority} disabled={isCreatingTask}>
                                        <SelectTrigger
                                            id="create-task-priority"
                                            className="h-10 border-white/[0.09] bg-[#191F26]/60 text-[#F0F4F2] focus:ring-emerald-300/20"
                                        >
                                            <SelectValue placeholder="Choose priority" />
                                        </SelectTrigger>
                                        <SelectContent className="border-white/[0.09] bg-[#29333D] text-[#F0F4F2]">
                                            <SelectGroup>
                                                <SelectLabel className="text-xs text-[#A3ADA9]">Priority</SelectLabel>
                                                <SelectItem value="high" className="focus:bg-white/[0.07] focus:text-[#F0F4F2]">High</SelectItem>
                                                <SelectItem value="medium" className="focus:bg-white/[0.07] focus:text-[#F0F4F2]">Medium</SelectItem>
                                                <SelectItem value="low" className="focus:bg-white/[0.07] focus:text-[#F0F4F2]">Low</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </section>
                    </div>

                    <section className="space-y-3 rounded-xl border border-white/[0.07] bg-[#29333D]/70 p-4 sm:p-5">
                        <div className="space-y-1">
                            <h3 className="text-sm font-semibold text-[#E4EBE8]">
                                Assignee <span className="text-emerald-300" aria-label="required">*</span>
                            </h3>
                            <p className="text-xs leading-relaxed text-[#87938F]">Choose a project member responsible for this task.</p>
                        </div>
                        <ChooseAssignee
                            members={members}
                            assignee={assignee}
                            setAssignee={(value) => {
                                setAssignee(value)
                                setValidationErrors((current) => ({ ...current, assignee: undefined }))
                            }}
                            error={validationErrors.assignee}
                            disabled={isCreatingTask}
                        />
                    </section>
                </div>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-white/[0.07] bg-[#222A33] px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => setOpen(false)}
                    disabled={isCreatingTask}
                    className="h-10 w-full border-white/[0.1] bg-transparent px-4 text-[#D3DCD8] hover:bg-white/[0.05] hover:text-[#F0F4F2] sm:w-auto"
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    disabled={isCreatingTask}
                    className="h-10 w-full gap-2 bg-[#34D399] px-4 font-medium text-[#10231B] hover:bg-[#4BE0A7] sm:w-auto"
                >
                    {isCreatingTask ? <Loader2 size={16} className="animate-spin" /> : null}
                    {isCreatingTask ? "Creating task…" : "Create task"}
                </Button>
            </div>
        </form>
    )
}