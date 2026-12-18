
import { House, Layers3, ChevronRight } from "lucide-react"
import { NavLink } from "react-router-dom"
import { useAuthStore } from "@/store/useAuthStore"
import { useWorkspaceStore } from "@/store/useWorkspaceStore"
import { useProjectStore } from "@/store/useProjectStore"
import MobileWorkspaceLeftMenuBarDrawer from "@/features/workspace/MobileWorkspaceLeftMenuBarDrawer"

export default function WorkspaceHeader() {
    const { authUser } = useAuthStore()
    const { selectedWorkspace } = useWorkspaceStore()
    const { selectedProject } = useProjectStore()

    const workspaceId = selectedWorkspace?._id

    return (
        <header className="sticky top-0 z-30 flex h-[64px] shrink-0 items-center justify-between gap-4 bg-[#222A33]/95 px-5 backdrop-blur-xl">

            <div className="flex min-w-0 items-center gap-3">
                <MobileWorkspaceLeftMenuBarDrawer
                    trigger={
                        <button className="rounded-lg p-2 text-[#A3ADA9] transition hover:bg-white/[0.06] hover:text-white lg:hidden">
                            <Layers3 size={19} />
                        </button>
                    }
                />

                <NavLink
                    to={`/workspace/${workspaceId}/projects`}
                    className="flex shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 p-2 text-emerald-400 transition hover:bg-emerald-500/25"
                    aria-label="Go to projects"
                >
                    <House size={18} />
                </NavLink>

                <div className="flex min-w-0 items-center gap-2 overflow-hidden text-sm">
                    <span className="hidden shrink-0 text-[#A3ADA9] sm:block">
                        {authUser?.username || "My"}'s Workspace
                    </span>

                    <ChevronRight size={15} className="hidden shrink-0 text-[#64716E] sm:block" />

                    <span className="truncate font-medium text-[#E5EAE8]">
                        {selectedWorkspace?.name || "Workspace"}
                    </span>

                    {selectedProject?.name && (
                        <>
                            <ChevronRight size={15} className="shrink-0 text-[#64716E]" />
                            <span className="truncate text-[#A3ADA9]">
                                {selectedProject.name}
                            </span>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}
