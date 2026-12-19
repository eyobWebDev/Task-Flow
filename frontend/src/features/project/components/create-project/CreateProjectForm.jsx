import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/store/useAuthStore"
import { useProjectStore } from "@/store/useProjectStore"
import { useWorkspaceStore } from "@/store/useWorkspaceStore"
import { errorToaster } from "@/widget/toaster"
import { BookText, FolderEdit, Loader2 } from "lucide-react"
import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom"

export default function CreateProjectForm({ setOpen }) {
    const { isCreatingProject, createProject } = useProjectStore()
    const { selectedWorkspace } = useWorkspaceStore()
    const { authUser } = useAuthStore()
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const navigate = useNavigate()

    const handleSubmit = async event => {
        event.preventDefault()
        if (!name) {
            return errorToaster("You cannot create project without name", "", "X")
        }

        await createProject({
            name,
            description,
            workspaceId: authUser.lastActiveWorkspace._id,
        })
        navigate(`/workspace/${authUser.lastActiveWorkspace._id}/projects`)
        setOpen(false)
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 px-5 py-6 sm:px-8 sm:py-7">
            <div className="space-y-2">
                <label htmlFor="create-project-name" className="text-sm font-medium text-[#D5DEDA]">
                    Project name
                </label>
                <div className="relative">
                    <FolderEdit
                        aria-hidden="true"
                        size={17}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#899691]"
                    />
                    <input
                        id="create-project-name"
                        name="name"
                        type="text"
                        placeholder="e.g. Website redesign"
                        value={name}
                        onChange={event => setName(event.target.value)}
                        className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#29333D] pl-10 pr-3 text-sm text-[#F0F4F2] outline-none transition placeholder:text-[#77837F] hover:border-white/[0.16] focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/15"
                    />
                </div>
                <p className="text-xs text-[#899691]">
                    Choose a clear name your team will recognize.
                </p>
            </div>

            <div className="space-y-2">
                <label htmlFor="create-project-description" className="text-sm font-medium text-[#D5DEDA]">
                    Description <span className="font-normal text-[#899691]">(optional)</span>
                </label>
                <div className="relative">
                    <BookText
                        aria-hidden="true"
                        size={17}
                        className="pointer-events-none absolute left-3.5 top-3.5 text-[#899691]"
                    />
                    <textarea
                        id="create-project-description"
                        name="description"
                        placeholder="What is this project about?"
                        value={description}
                        onChange={event => setDescription(event.target.value)}
                        rows={4}
                        className="min-h-28 w-full resize-y rounded-lg border border-white/[0.1] bg-[#29333D] py-3 pl-10 pr-3 text-sm leading-6 text-[#F0F4F2] outline-none transition placeholder:text-[#77837F] hover:border-white/[0.16] focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/15"
                    />
                </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:justify-end">
                <NavLink
                    to={`/workspace/${selectedWorkspace?._id}/projects`}
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-white/[0.1] px-4 text-sm font-medium text-[#D5DEDA] transition hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/50"
                    onClick={() => setOpen(false)}
                >
                    Cancel
                </NavLink>
                <Button
                    type="submit"
                    disabled={isCreatingProject}
                    className="h-10 gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isCreatingProject
                        ? <Loader2 size={16} className="animate-spin" />
                        : <FolderEdit size={16} />}
                    {isCreatingProject ? "Creating project..." : "Create project"}
                </Button>
            </div>
        </form>
    )
}