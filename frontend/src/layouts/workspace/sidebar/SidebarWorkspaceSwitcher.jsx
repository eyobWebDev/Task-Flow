
import {
    ChevronDown,
    Check,
    Plus,
    Layers3,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import CreateProjectDialog from "@/features/project/components/create-project/CreateProjectDialog";

export default function SidebarWorkspaceSwitcher() {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const {
        myWorkspaces,
        selectedWorkspace,
        setSelectedWorkspace,
    } = useWorkspaceStore();

    const handleWorkspaceChange = (workspace) => {
        if (!workspace?._id) return;

        setSelectedWorkspace(workspace);
        setOpen(false);

        navigate(`/workspace/${workspace._id}/projects`);
    };

    return (
        <Collapsible open={open} onOpenChange={setOpen}>
            <div className="flex items-center gap-2">
                <CollapsibleTrigger className="flex min-w-0 w-full items-center gap-3 rounded-xl bg-muted/40 p-3.5 text-left transition-colors hover:bg-muted/70">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                        <Layers3 size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-semibold text-foreground">
                            {selectedWorkspace?.name || "Select workspace"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Your workspace
                        </p>
                    </div>

                    <ChevronDown
                        size={16}
                        className={`shrink-0 text-muted-foreground transition-transform ${
                            open ? "rotate-180" : ""
                        }`}
                    />
                </CollapsibleTrigger>
            </div>

            <CollapsibleContent className="pt-2">
                <div className="flex flex-col gap-1 rounded-lg border border-border/70 bg-background/60 p-2">
                    <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        My workspaces
                    </p>

                    {myWorkspaces?.map((workspace) => {
                        const isSelected =
                            selectedWorkspace?._id === workspace?._id;

                        return (
                            <button
                                key={workspace._id}
                                type="button"
                                onClick={() => handleWorkspaceChange(workspace)}
                                className={`flex items-center gap-2 rounded-md px-2 py-2 text-left text-sm transition-colors ${
                                    isSelected
                                        ? "bg-accent/10 text-accent"
                                        : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
                                }`}
                            >
                                <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold text-foreground">
                                    {workspace?.name?.[0]?.toUpperCase() || "W"}
                                </div>

                                <span className="min-w-0 flex-1 truncate">
                                    {workspace.name}
                                </span>

                                {isSelected && (
                                    <Check size={15} />
                                )}
                            </button>
                        );
                    })}

                    <div className="my-1 border-t border-border/70" />

                    <CreateProjectDialog
                        trigger={
                            <button
                                type="button"
                                className="flex items-center gap-2 rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-accent/10 hover:text-foreground"
                            >
                                <Plus size={16} />
                                Create project
                            </button>
                        }
                    />
                </div>
            </CollapsibleContent>
        </Collapsible>
    );
}
