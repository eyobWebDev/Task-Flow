import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useProjectStore } from "@/store/useProjectStore"
import { errorToaster } from "@/widget/toaster"
import { CalendarDays, Flag, Loader2 } from "lucide-react"
import { useState } from "react"

export default function CreateMilestoneDialog({ trigger }) {
    const { addMilestone, selectedProject, isAddingMilestone } = useProjectStore()
    const [open, setOpen] = useState(false)
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [dueDate, setDueDate] = useState("")

    const handleSubmit = async event => {
        event.preventDefault()
        if (title === "") return errorToaster("You cannot create milestone without title!", "", "X")
        if (dueDate === "") return errorToaster("You cannot create milestone without due Date!", "", "X")

        await addMilestone({ title, description, projectId: selectedProject._id, dueDate })
        setOpen(false)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger || <Button type="button">Open</Button>}
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto border-white/[0.08] bg-[#171D24] p-0 text-[#D5DEDA] sm:max-w-lg">
                <div className="border-b border-white/[0.07] px-6 py-5 sm:px-7">
                    <DialogHeader className="text-left">
                        <div className="flex items-center gap-3">
                            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                                <Flag size={18} />
                            </span>
                            <div>
                                <DialogTitle className="text-lg font-semibold text-[#E4EBE7]">
                                    Create milestone
                                </DialogTitle>
                                <DialogDescription className="mt-1 text-sm text-[#899691]">
                                    Add a checkpoint and due date to this project.
                                </DialogDescription>
                            </div>
                        </div>
                    </DialogHeader>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 px-6 py-5 sm:px-7 sm:py-6">
                    <div className="space-y-2">
                        <label htmlFor="milestone-title" className="text-sm font-medium text-[#D5DEDA]">
                            Title
                        </label>
                        <input
                            id="milestone-title"
                            value={title}
                            onChange={event => setTitle(event.target.value)}
                            placeholder="e.g. Launch beta"
                            className="w-full rounded-lg border border-white/[0.1] bg-[#10151A] px-3.5 py-2.5 text-sm text-[#E4EBE7] outline-none transition placeholder:text-[#66716D] focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/10"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="milestone-description" className="text-sm font-medium text-[#D5DEDA]">
                            Description <span className="font-normal text-[#899691]">(optional)</span>
                        </label>
                        <textarea
                            id="milestone-description"
                            value={description}
                            onChange={event => setDescription(event.target.value)}
                            placeholder="Add context for this checkpoint"
                            rows={4}
                            style={{ resize: "none" }}
                            className="w-full rounded-lg border border-white/[0.1] bg-[#10151A] px-3.5 py-3 text-sm leading-6 text-[#E4EBE7] outline-none transition placeholder:text-[#66716D] focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/10"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="milestone-due-date" className="text-sm font-medium text-[#D5DEDA]">
                            Due date
                        </label>
                        <div className="relative">
                            <CalendarDays
                                size={16}
                                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#899691]"
                            />
                            <input
                                id="milestone-due-date"
                                value={dueDate}
                                onChange={event => setDueDate(event.target.value)}
                                type="date"
                                className="w-full rounded-lg border border-white/[0.1] bg-[#10151A] py-2.5 pl-10 pr-3.5 text-sm text-[#E4EBE7] outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/10"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col-reverse gap-2 border-t border-white/[0.07] pt-4 sm:flex-row sm:justify-end">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                            className="border-white/[0.1] bg-transparent text-[#A3ADA9] hover:bg-white/[0.05] hover:text-[#D5DEDA]"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="gap-2 bg-emerald-400 px-4 font-medium text-[#102019] hover:bg-emerald-300"
                        >
                            {isAddingMilestone ? (
                                <>
                                    <Loader2 size={16} className="animate-spin" />
                                    Creating...
                                </>
                            ) : "Create milestone"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
