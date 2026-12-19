
import { FolderKanban, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import SpinAnimate from "@/widget/SpinAnimate"
import CreateProjectDialog from "@/features/project/components/create-project/CreateProjectDialog"
import ProjectCard from "./ProjectCard"

export default function ProjectsList({ projects = [], isLoading }) {
    if (isLoading) {
        return (
            <div className="flex min-h-[350px] items-center justify-center">
                <SpinAnimate text="Getting your projects..." />
            </div>
        )
    }

    if (projects.length === 0) {
        return (
            <div className="flex min-h-[420px] flex-col items-center justify-center px-5 text-center">

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                    <FolderKanban size={29} strokeWidth={1.6} />
                </div>

                <h2 className="text-lg font-semibold text-[#E5EAE8]">
                    No projects found
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-[#94A19D]">
                    Create your first project to start organizing work,
                    tracking milestones and collaborating with your team.
                </p>

                <div className="mt-6">
                    <CreateProjectDialog
                        trigger={
                            <Button className="gap-2 rounded-lg bg-emerald-600 px-5 text-white hover:bg-emerald-500">
                                <Plus size={17} />
                                Create your first project
                            </Button>
                        }
                    />
                </div>
            </div>
        )
    }

    return (
        <section className="px-5 py-7 sm:px-7 lg:px-9">
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 2xl:grid-cols-3">
                {projects.map(project => (
                    <ProjectCard
                        key={project._id}
                        project={project}
                    />
                ))}
            </div>
        </section>
    )
}
