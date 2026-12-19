import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { FolderKanban } from "lucide-react"
import CreateProjectForm from "./CreateProjectForm"
import { useState } from "react"

export default function CreateProjectDialog({ trigger }) {
    const [open, setOpen] = useState(false)

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>{trigger || <Button>Create project</Button>}</DialogTrigger>
            <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] overflow-y-auto border-white/[0.09] bg-[#222A33] p-0 text-[#F0F4F2] shadow-2xl sm:max-w-2xl sm:rounded-2xl">
                <DialogHeader className="border-b border-white/[0.07] px-5 py-6 text-left sm:px-8 sm:py-7">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#30443C] text-[#A8D8BC]">
                        <FolderKanban size={19} />
                    </div>
                    <DialogTitle className="text-xl font-semibold tracking-tight text-[#F0F4F2] sm:text-2xl">
                        Create a project
                    </DialogTitle>
                    <DialogDescription className="max-w-lg text-sm leading-6 text-[#A3ADA9]">
                        Set up a shared space for your team’s tasks and milestones.
                    </DialogDescription>
                </DialogHeader>
                <CreateProjectForm setOpen={setOpen} />
            </DialogContent>
        </Dialog>
    )
}