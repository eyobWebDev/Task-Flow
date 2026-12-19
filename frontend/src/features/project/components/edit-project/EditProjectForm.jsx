import { Button } from "@/components/ui/button"
import { DrawerClose } from "@/components/ui/drawer"
import { useProjectStore } from "@/store/useProjectStore"
import { FormatDate } from "@/utils/FormatDate"
import { errorToaster } from "@/widget/toaster"
import { CalendarDays, FileText, FolderEdit, Loader2, LockKeyhole, Globe2 } from "lucide-react"
import { useState } from "react"

const projectStatuses = [
    { value: "active", label: "Active" },
    { value: "on-hold", label: "On hold" },
    { value: "completed", label: "Completed" },
    { value: "archive", label: "Archived" },
]

function toDateInputValue(value) {
    if (!value) return ""
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return ""
    return date.toISOString().slice(0, 10)
}

export default function EditProjectForm({ project }) {
    const { editProject, isEditingProject } = useProjectStore()
    const [name, setName] = useState(project.name || "")
    const [description, setDescription] = useState(project.description || "")
    const [dueDate, setDueDate] = useState(toDateInputValue(project.dueDate))
    const [startDate, setStartDate] = useState(toDateInputValue(project.startDate))
    const [status, setStatus] = useState(project.status || "active")
    const [visibility, setVisibility] = useState(project.visibility || "public")
    const [nameError, setNameError] = useState("")

    const handleSubmit = async event => {
        event.preventDefault()
        if (!name) {
            const message = "You cannot edit project with no name!"
            setNameError(message)
            return errorToaster(message, "", "X")
        }

        setNameError("")
        await editProject({
            name,
            description,
            status,
            visibility,
            projectId: project._id,
            dueDate,
            startDate,
        })
    }

    const pinnedFiles = Array.isArray(project.pinnedFiles) ? project.pinnedFiles : []

    return (
        <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col"
            aria-busy={isEditingProject}
        >
            <div className="min-h-0 flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
                <section className="space-y-4">
                    <div>
                        <h3 className="text-sm font-semibold text-[#F0F4F2]">Project details</h3>
                        <p className="mt-1 text-xs leading-5 text-[#899691]">
                            Keep the project name and description up to date.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="edit-project-name" className="text-sm font-medium text-[#D5DEDA]">
                            Project name
                        </label>
                        <input
                            id="edit-project-name"
                            name="name"
                            type="text"
                            value={name}
                            onChange={event => {
                                setName(event.target.value)
                                if (nameError) setNameError("")
                            }}
                            aria-invalid={Boolean(nameError)}
                            aria-describedby={nameError ? "edit-project-name-error" : undefined}
                            className={`h-11 w-full rounded-lg border bg-[#29333D] px-3 text-sm text-[#F0F4F2] outline-none transition placeholder:text-[#77837F] focus:ring-2 ${nameError
                                ? "border-rose-400/60 focus:border-rose-400 focus:ring-rose-400/15"
                                : "border-white/[0.1] hover:border-white/[0.16] focus:border-emerald-400/60 focus:ring-emerald-400/15"}`}
                        />
                        {nameError && (
                            <p id="edit-project-name-error" className="text-xs text-rose-300">
                                {nameError}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="edit-project-description" className="text-sm font-medium text-[#D5DEDA]">
                            Description
                        </label>
                        <textarea
                            id="edit-project-description"
                            name="description"
                            value={description}
                            onChange={event => setDescription(event.target.value)}
                            rows={5}
                            className="min-h-32 w-full resize-y rounded-lg border border-white/[0.1] bg-[#29333D] px-3 py-3 text-sm leading-6 text-[#F0F4F2] outline-none transition placeholder:text-[#77837F] hover:border-white/[0.16] focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/15"
                        />
                    </div>
                </section>

                <section className="space-y-4 border-t border-white/[0.07] pt-6">
                    <div>
                        <h3 className="text-sm font-semibold text-[#F0F4F2]">Status and access</h3>
                        <p className="mt-1 text-xs leading-5 text-[#899691]">
                            Set the current state and who can view this project.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormField id="edit-project-status" label="Status">
                            <select
                                id="edit-project-status"
                                value={status}
                                onChange={event => setStatus(event.target.value)}
                                className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#29333D] px-3 text-sm text-[#F0F4F2] outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/15"
                            >
                                {projectStatuses.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </FormField>

                        <FormField id="edit-project-visibility" label="Visibility">
                            <div className="relative">
                                {visibility === "private"
                                    ? <LockKeyhole size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#899691]" />
                                    : <Globe2 size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#899691]" />}
                                <select
                                    id="edit-project-visibility"
                                    value={visibility}
                                    onChange={event => setVisibility(event.target.value)}
                                    className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#29333D] pl-9 pr-3 text-sm text-[#F0F4F2] outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/15"
                                >
                                    <option value="public">Public</option>
                                    <option value="private">Private</option>
                                </select>
                            </div>
                        </FormField>
                    </div>
                </section>

                <section className="space-y-4 border-t border-white/[0.07] pt-6">
                    <div>
                        <h3 className="text-sm font-semibold text-[#F0F4F2]">Schedule</h3>
                        <p className="mt-1 text-xs leading-5 text-[#899691]">
                            Add or update the project start and due dates.
                        </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormField id="edit-project-start-date" label="Start date">
                            <DateInput
                                id="edit-project-start-date"
                                value={startDate}
                                onChange={setStartDate}
                            />
                        </FormField>
                        <FormField id="edit-project-due-date" label="Due date">
                            <DateInput
                                id="edit-project-due-date"
                                value={dueDate}
                                onChange={setDueDate}
                            />
                        </FormField>
                    </div>
                </section>

                <section className="space-y-3 border-t border-white/[0.07] pt-6">
                    <div>
                        <h3 className="text-sm font-semibold text-[#F0F4F2]">Pinned files</h3>
                        <p className="mt-1 text-xs leading-5 text-[#899691]">
                            Files currently attached to this project.
                        </p>
                    </div>
                    {pinnedFiles.length ? (
                        <div className="space-y-2">
                            {pinnedFiles.map((file, index) => (
                                <div
                                    key={file._id || `${file.fileName}-${index}`}
                                    className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-[#29333D] px-3 py-2.5"
                                >
                                    <FileText size={16} className="shrink-0 text-[#A3ADA9]" />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium text-[#D5DEDA]">
                                            {file.fileName || "Untitled file"}
                                        </p>
                                        <p className="text-xs text-[#899691]">
                                            {[file.fileType, file.uploadedAt && FormatDate(file.uploadedAt)]
                                                .filter(Boolean)
                                                .join(" · ")}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 rounded-lg border border-dashed border-white/[0.1] px-3 py-4 text-sm text-[#899691]">
                            <FolderEdit size={16} />
                            No pinned files
                        </div>
                    )}
                </section>
            </div>

            <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-white/[0.07] bg-[#222A33] px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
                <DrawerClose asChild>
                    <Button
                        type="button"
                        variant="outline"
                        className="h-10 border-white/[0.1] bg-transparent px-4 text-[#D5DEDA] hover:bg-white/[0.05] hover:text-white"
                    >
                        Cancel
                    </Button>
                </DrawerClose>
                <Button
                    type="submit"
                    disabled={isEditingProject}
                    className="h-10 gap-2 bg-emerald-600 px-4 font-semibold text-white hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isEditingProject
                        ? <Loader2 size={16} className="animate-spin" />
                        : <FolderEdit size={16} />}
                    {isEditingProject ? "Saving changes..." : "Save changes"}
                </Button>
            </div>
        </form>
    )
}

function FormField({ id, label, children }) {
    return (
        <div className="space-y-2">
            <label htmlFor={id} className="text-sm font-medium text-[#D5DEDA]">
                {label}
            </label>
            {children}
        </div>
    )
}

function DateInput({ id, value, onChange }) {
    return (
        <div className="relative">
            <CalendarDays
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#899691]"
            />
            <input
                id={id}
                type="date"
                value={value}
                onChange={event => onChange(event.target.value)}
                className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#29333D] pl-9 pr-3 text-sm text-[#F0F4F2] outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/15"
            />
        </div>
    )
}
