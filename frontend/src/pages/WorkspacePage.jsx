import { useEffect, useMemo, useState } from "react";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import WorkspaceHeader from "@/features/workspace/components/WorkspaceHeader";
import WorkspaceToolbar from "@/features/workspace/components/WorkspaceToolbar";
import WorkspaceList from "@/features/workspace/components/WorkspaceList";

export default function WorkspacePage() {
  const {
    getWorkspaces,
    myWorkspaces,
    isGettingWorkspaces,
    currentBadge,
    setCurrentBadge,
  } = useWorkspaceStore();

  const [search, setSearch] = useState("");

  useEffect(() => {
    getWorkspaces();
  }, [getWorkspaces]);

  const filteredWorkspaces = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return myWorkspaces;

    return myWorkspaces.filter((workspace) =>
      workspace.name?.toLowerCase().includes(query)
    );
  }, [myWorkspaces, search]);

  return (
    <main className="min-h-screen bg-[#151922] text-slate-100">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-5 py-8 sm:px-8 lg:px-12">
        <WorkspaceHeader
          search={search}
          onSearchChange={setSearch}
        />

        <WorkspaceToolbar
          view={currentBadge}
          onViewChange={setCurrentBadge}
        />

        <WorkspaceList
          workspaces={filteredWorkspaces}
          view={currentBadge}
          isLoading={isGettingWorkspaces}
          hasSearch={Boolean(search.trim())}
        />
      </div>
    </main>
  );
}