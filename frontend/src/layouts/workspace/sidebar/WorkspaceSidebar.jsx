
import {
    Activity,
    FolderKanban,
    Users,
    Plus,
    X,
    Layers3,
    PanelLeftClose,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import CreateProjectDialog from "@/features/project/components/create-project/CreateProjectDialog";

import SidebarWorkspaceSwitcher from "./SidebarWorkspaceSwitcher";
import SidebarNavigationGroup from "./SidebarNavigationGroup";
import SidebarProjectSection from "./SidebarProjectSection";
import SidebarFooter from "./SidebarFooter";

export default function WorkspaceSidebar({ mobileOpen, onClose }) {
    const navigationItems = [
        {
            label: "Projects",
            icon: <FolderKanban size={18} />,
            to: "projects",
            end: true,
        },
        {
            label: "Members",
            icon: <Users size={18} />,
            to: "members",
        },
        {
            label: "Recent activities",
            icon: <Activity size={18} />,
            to: "activities",
        },
    ];

    return (
        <>
            {mobileOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
                />
            )}

            <aside className={`
                    fixed inset-y-0 left-0 z-50 flex
                    w-3/4 xl:w-1/4 shrink-0 flex-col
                    bg-[#191F26] text-[#E5EAE8]
                    transition-transform duration-200
                    lg:static lg:translate-x-0 
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
                {/* Brand */}
                <div className="flex h-[76px] shrink-0 items-center justify-between px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                            <Layers3 size={21} />
                        </div>

                        <div className="flex flex-col">
                            <span className="text-lg font-semibold tracking-tight">
                                TaskFlow
                            </span>
                            <span className="text-[11px] tracking-wide text-muted-foreground">
                                WORKSPACE
                            </span>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={19} />
                    </button>
                    <CreateProjectDialog
                        trigger={
                            <Button className="h-10 w-full justify-center gap-2 rounded-xl bg-emerald-600 text-white shadow-sm hover:bg-emerald-500 hidden lg:flex">
                                <Plus size={17} />
                                <span className="text-sm">New project</span>
                            </Button>
                        }
                    />
                </div>

                {/* Workspace and navigation */}
                <div className="flex min-h-0 flex-1 hide-scrollbar flex-col overflow-y-auto px-4 pb-4">
                    <SidebarWorkspaceSwitcher />

                    <div className="my-3 h-px bg-border/40" />

                    <SidebarNavigationGroup
                        title="Workspace"
                        items={navigationItems}
                        onNavigate={onClose}
                    />

                    <div className="my-3 h-px bg-border/40" />

                    <SidebarProjectSection />
                </div>

                {/* Account */}
                <div className="shrink-0 bg-muted/20">
                    <SidebarFooter onNavigate={onClose} />
                </div>
            </aside>
        </>
    );
}
