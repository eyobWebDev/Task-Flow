import { FolderOpen, Search } from "lucide-react";
import WorkspaceCard from "./WorkspaceCard";
import SpinAnimate from "@/widget/SpinAnimate";

export default function WorkspaceList({
  workspaces,
  view,
  isLoading,
  hasSearch,
}) {
  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <SpinAnimate text="Getting workspaces..." />
      </div>
    );
  }

  if (!workspaces.length) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center gap-4 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#202632]">
          {hasSearch ? (
            <Search className="text-slate-400" size={24} />
          ) : (
            <FolderOpen className="text-slate-400" size={24} />
          )}
        </div>

        <div className="space-y-1">
          <h2 className="font-medium text-slate-200">
            {hasSearch ? "No workspaces found" : "No workspaces yet"}
          </h2>

          <p className="max-w-sm text-sm text-slate-500">
            {hasSearch
              ? "Try searching with a different workspace name."
              : "Create your first workspace or ask a teammate to invite you."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={
        view === "Grid"
          ? "grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
          : "flex flex-col gap-3"
      }
    >
      {workspaces.map((workspace) => (
        <WorkspaceCard
          key={workspace._id}
          workspace={workspace}
          view={view}
        />
      ))}
    </div>
  );
}