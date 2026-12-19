
import { ArrowDownUp, SlidersHorizontal, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import CreateProjectDialog from "@/features/project/components/create-project/CreateProjectDialog"

const selectStyle = `
    h-10 rounded-lg border border-white/[0.08]
    bg-[#29333D] px-3 text-sm text-[#D5DEDA]
    outline-none transition
    hover:bg-[#303C47]
    focus:border-emerald-500/50
`

export default function ProjectsHeaderActions({
    sortBy,
    setSortBy,
    statusFilter,
    setStatusFilter
}) {
    return (
        <div className="flex flex-wrap items-center gap-2">

            <label className="relative">
                <span className="sr-only">Sort projects</span>
                <ArrowDownUp
                    size={15}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A19D]"
                />
                <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className={`${selectStyle} appearance-none pl-9 pr-8`}
                >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                    <option value="name">Name A–Z</option>
                </select>
            </label>

            <label className="relative">
                <span className="sr-only">Filter projects by status</span>
                <SlidersHorizontal
                    size={15}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A19D]"
                />
                <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                    className={`${selectStyle} appearance-none pl-9 pr-8`}
                >
                    <option value="all">All projects</option>
                    <option value="active">Active</option>
                    <option value="on-Hold">On hold</option>
                    <option value="completed">Completed</option>
                    <option value="archive">Archived</option>
                </select>
            </label>

            <CreateProjectDialog
                trigger={
                    <Button className="h-10 gap-2 rounded-lg bg-emerald-600 px-4 font-semibold text-white shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-500">
                        <Plus size={17} />
                        <span>New project</span>
                    </Button>
                }
            />
        </div>
    )
}
