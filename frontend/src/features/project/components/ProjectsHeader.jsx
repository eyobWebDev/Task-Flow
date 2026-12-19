
import ProjectsHeaderActions from "./ProjectsHeaderActions"
import ProjectsStatusSummary from "./ProjectsStatusSummary"

export default function ProjectsHeader({
    projects,
    sortBy,
    setSortBy,
    statusFilter,
    setStatusFilter
}) {
    return (
        <section className="sticky top-[64px] z-20 border-b border-white/[0.045] bg-[#222A33]/95 px-5 py-5 backdrop-blur-xl sm:px-7 lg:px-9">

            <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">

                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <h1 className="text-xl font-semibold tracking-tight text-[#F0F4F2] sm:text-2xl">
                            Projects
                        </h1>

                        <span className="rounded-full bg-white/[0.07] px-2.5 py-1 text-xs font-medium text-[#A3ADA9]">
                            {projects.length}
                        </span>
                    </div>

                    <p className="text-sm text-[#94A19D]">
                        Manage and track all projects in your workspace.
                    </p>
                </div>

                <ProjectsHeaderActions
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    statusFilter={statusFilter}
                    setStatusFilter={setStatusFilter}
                />
            </div>

            <div className="mt-5">
                <ProjectsStatusSummary projects={projects} />
            </div>
        </section>
    )
}
