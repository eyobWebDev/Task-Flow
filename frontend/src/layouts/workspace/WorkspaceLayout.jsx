
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Outlet, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useProjectStore } from "@/store/useProjectStore";

import WorkspaceSidebar from "./sidebar/WorkspaceSidebar";
import WorkspaceHeader from "./WorkspaceHeader";

export default function WorkspaceLayout() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const { workspaceId } = useParams();

    const {
        selectedWorkspace,
        myWorkspaces,
        setSelectedWorkspace,
    } = useWorkspaceStore();

    const { getProjects } = useProjectStore();

    // Keep the selected workspace synchronized with the URL.
    useEffect(() => {
        const workspaceFromUrl = myWorkspaces.find(
            workspace => workspace._id === workspaceId
        );

        if (
            workspaceFromUrl &&
            selectedWorkspace?._id !== workspaceFromUrl._id
        ) {
            setSelectedWorkspace(workspaceFromUrl);
        }
    }, [
        workspaceId,
        myWorkspaces,
        selectedWorkspace?._id,
        setSelectedWorkspace,
    ]);

    // Fetch projects whenever the workspace changes.
    useEffect(() => {
        if (selectedWorkspace?._id === workspaceId) {
            getProjects();
        }
    }, [workspaceId, selectedWorkspace?._id, getProjects]);

    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <WorkspaceSidebar
                mobileOpen={mobileOpen}
                onClose={() => setMobileOpen(false)}
            />

            <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
                <header className="flex h-14 shrink-0 items-center  px-4 lg:hidden">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setMobileOpen(true)}
                        aria-label="Open sidebar"
                    >
                        <Menu size={20} />
                    </Button>

                    <span className="ml-3 text-sm font-semibold">
                        {selectedWorkspace?.name || "TaskFlow"}
                    </span>
                </header>

                <div className="min-h-0 flex-1 overflow-y-auto">
                    <WorkspaceHeader />
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
