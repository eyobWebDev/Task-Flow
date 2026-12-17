import {
  ArrowUpRight,
  FolderKanban,
  MoreHorizontal,
  Settings,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import StackedAvatar from "@/widget/feature/StackedAvatar";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useProjectStore } from "@/store/useProjectStore";
import { useNavigate } from "react-router-dom";

export default function WorkspaceCard({ workspace, view }) {
  const navigate = useNavigate();

  const { setSelectedWorkspace } = useWorkspaceStore();
  const { updateLastActive } = useAuthStore();
  const { getWorkspaceProjects, projects } = useProjectStore();

  const members = workspace.members || [];

  const projectCount = projects.filter(
    (project) => project.workspaceId === workspace._id
  ).length;

  const handleOpenWorkspace = async () => {
    setSelectedWorkspace(workspace);
    getWorkspaceProjects(workspace._id);
    navigate(`/workspace/${workspace._id}/projects`);

    await updateLastActive({ workspaceId: workspace._id });
  };

  const avatars = members.slice(0, 3).map((member) => ({
    src: member.user?.profilePic || "",
    alt: member.user?.username?.[0]?.toUpperCase() || "?",
  }));

  return (
    <Card
      className={`group overflow-hidden border-white/[0.08] bg-[#202632] text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:bg-[#242D39] ${
        view === "Row" ? "flex flex-row items-center" : ""
      }`}
    >
      <div className="min-w-0 flex-1">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 p-5 pb-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              <FolderKanban size={20} />
            </div>

            <div className="min-w-0">
              <h3 className="truncate font-semibold text-slate-100">
                {workspace.name}
              </h3>

              <p className="mt-0.5 text-xs text-slate-500">
                Workspace
              </p>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 text-slate-400 hover:bg-white/5 hover:text-white"
                aria-label="Workspace options"
              >
                <MoreHorizontal size={18} />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              className="border-white/10 bg-[#252D39] text-slate-200"
            >
              <DropdownMenuItem
                onSelect={() => navigate(`/workspace/${workspace._id}/settings`)}
                className="focus:bg-white/5 focus:text-white"
              >
                <Settings size={15} className="mr-2" />
                Settings
              </DropdownMenuItem>

              <DropdownMenuItem
                onSelect={handleOpenWorkspace}
                className="focus:bg-white/5 focus:text-white"
              >
                <ArrowUpRight size={15} className="mr-2" />
                Open workspace
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>

        <CardContent className="space-y-5 px-5 pb-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Users size={15} />
              <span>{members.length} members</span>
            </div>

            {members.length > 0 && (
              <div className="flex items-center gap-2">
                <StackedAvatar avatars={avatars} />

                {members.length > 3 && (
                  <span className="text-xs text-slate-500">
                    +{members.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
            <span className="text-sm text-slate-400">Projects</span>

            <Badge
              variant="secondary"
              className="border border-white/5 bg-white/5 text-slate-200"
            >
              {projectCount}
            </Badge>
          </div>
        </CardContent>
      </div>

      <CardFooter
        className={`border-white/[0.06] p-4 ${
          view === "Row"
            ? "border-l"
            : "justify-end border-t"
        }`}
      >
        <Button
          onClick={handleOpenWorkspace}
          className="h-9 gap-2 bg-emerald-600 text-white hover:bg-emerald-500"
        >
          Open workspace
          <ArrowUpRight size={16} />
        </Button>
      </CardFooter>
    </Card>
  );
}