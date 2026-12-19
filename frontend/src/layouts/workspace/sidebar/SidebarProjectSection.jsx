
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
    Archive,
    ChevronDown,
    Clock3,
    Heart,
    FolderKanban,
} from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useProjectStore } from "@/store/useProjectStore";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";

function ProjectGroup({ title, icon: Icon, projects = [], workspaceId, emptyText }) {
    const [open, setOpen] = useState(true);

    return (
        <Collapsible open={open} onOpenChange={setOpen}>
            <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent/10 hover:text-foreground">
                <Icon size={16} />

                <span className="flex-1 text-left">{title}</span>

                <span className="text-xs text-muted-foreground">
                    {projects.length}
                </span>

                <ChevronDown
                    size={14}
                    className={`transition-transform ${open ? "rotate-180" : ""}`}
                />
            </CollapsibleTrigger>

            <CollapsibleContent className="pt-1">
                <div className="ml-3 flex flex-col gap-1 border-l border-border/70 pl-3">
                    {projects.length > 0 ? (
                        projects.map((project) => (
                            <NavLink
                                key={project._id}
                                to={`/workspace/${workspaceId}/projects/${project._id}`}
                                className={({ isActive }) =>
                                    `flex min-w-0 items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition-colors ${
                                        isActive
                                            ? "bg-muted/70 text-foreground font-medium"
                                            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                                    }`
                                }
                            >
                                <FolderKanban size={14} className="shrink-0" />
                                <span className="truncate">{project.name}</span>
                            </NavLink>
                        ))
                    ) : (
                        <p className="px-2 py-2 text-xs text-muted-foreground">
                            {emptyText}
                        </p>
                    )}
                </div>
            </CollapsibleContent>
        </Collapsible>
    );
}

export default function SidebarProjectSection({ onNavigate }) {
    const { selectedWorkspace } = useWorkspaceStore();
    const { selectedProject, favouriteProjects, projects = [] } = useProjectStore();

    const workspaceId = selectedWorkspace?._id;

    const activeProjects = projects.filter(
        project => project.status !== "archive"
    );

    const archivedProjects = projects.filter(
        project => project.status === "archive"
    );

    const recentProjects = selectedProject?._id
        ? [selectedProject]
        : [];

    const favorites = (favouriteProjects || []).filter(
        project => project?._id
    );

    if (!workspaceId) return null;

    return (
        <div className="flex flex-col gap-1 px-3 py-2">
            <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Your projects
            </p>

            <div onClick={onNavigate}>
                <ProjectGroup
                    title="Recent projects"
                    icon={Clock3}
                    projects={recentProjects}
                    workspaceId={workspaceId}
                    emptyText="No recent project"
                />

                <ProjectGroup
                    title="Favorites"
                    icon={Heart}
                    projects={favorites}
                    workspaceId={workspaceId}
                    emptyText="No favorite projects"
                />

                <ProjectGroup
                    title="Archived"
                    icon={Archive}
                    projects={archivedProjects}
                    workspaceId={workspaceId}
                    emptyText="No archived projects"
                />
            </div>
        </div>
    );
}
