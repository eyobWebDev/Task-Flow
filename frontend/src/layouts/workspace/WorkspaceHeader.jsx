import { House, ChevronRight, Layers3 } from "lucide-react"
import { NavLink, useParams } from "react-router-dom"

import { useAuthStore } from "@/store/useAuthStore"
import { useWorkspaceStore } from "@/store/useWorkspaceStore"
import { useProjectStore } from "@/store/useProjectStore"

import MobileWorkspaceLeftMenuBarDrawer from "@/features/workspace/MobileWorkspaceLeftMenuBarDrawer"

export default function WorkspaceHeader() {
    const { authUser } = useAuthStore()
    const {projects, getWorkspaceProjects, setSelectedProject} = useProjectStore()
    const { selectedWorkspace, } = useWorkspaceStore()
    const { selectedProject } = useProjectStore()
    const { workspaceId, projectId } = useParams()
    console.log("projectid", projectId);
    

    const workspaceUrl = `/workspace/${workspaceId || selectedWorkspace?._id}/projects`

    const breadcrumbLink = "flex shrink-0 items-center gap-2 text-sm text-[#A3ADA9] transition-colors hover:text-emerald-300"

    const fetchProjects = () => {
        getWorkspaceProjects(workspaceId || selectedWorkspace?._id)
        setSelectedProject(null)
    }

    return (
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center bg-[#222A33]/95 px-5 backdrop-blur-xl">

            <div className="flex min-w-0 items-center gap-3">

                <MobileWorkspaceLeftMenuBarDrawer
                    trigger={
                        <button className="rounded-lg p-2 text-[#A3ADA9] transition hover:bg-white/[0.06] hover:text-white lg:hidden">
                            <Layers3 size={19} />
                        </button>
                    }
                />

                {/* Workspace selector breadcrumb */}
                <NavLink
                    to="/workspace"
                    className="flex shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 p-2 text-emerald-400 transition hover:bg-emerald-500/25"
                    aria-label="Back to workspaces"
                >
                    <House size={18} />
                </NavLink>

                <div className="flex min-w-0 items-center gap-2 overflow-hidden">

                    <NavLink to="/workspace" className={breadcrumbLink}>
                        <span className="hidden sm:block">
                            {authUser?.username || "My"}'s Workspace
                        </span>
                    </NavLink>

                    <ChevronRight size={15} className="shrink-0 text-[#64716E]" />

                    {/* Workspace breadcrumb */}
                    <NavLink
                        to={workspaceUrl}
                        onClick={fetchProjects}
                        className={({ isActive }) =>
                            `${breadcrumbLink} ${
                                isActive && !selectedProject?._id
                                    ? "text-[#F0F4F2]"
                                    : ""
                            }`
                        }
                    >
                        <span className="truncate">
                            {selectedWorkspace?.name || "Workspace"}
                        </span>
                    </NavLink>

                    {/* Project breadcrumb */}
                    {selectedProject && (
                        <>
                            <ChevronRight
                                size={15}
                                className="shrink-0 text-[#64716E]"
                            />

                            <span className="truncate text-sm font-medium text-[#F0F4F2]">
                                {selectedProject.name}
                            </span>
                        </>
                    )}

                </div>
            </div>
        </header>
    )
}