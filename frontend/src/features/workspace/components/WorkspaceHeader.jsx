import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function WorkspaceHeader({ search, onSearchChange }) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          My Workspaces
        </h1>

        <p className="text-sm text-slate-400">
          Your teams, projects, and collaborative spaces.
        </p>
      </div>

      <div className="relative w-full sm:max-w-xs">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
        />

        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search workspaces..."
          className="h-10 border-white/10 bg-[#202632] pl-10 pr-10 text-slate-100 placeholder:text-slate-500 focus-visible:ring-emerald-500/50"
        />

        {search && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onSearchChange("")}
            className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 text-slate-400 hover:bg-white/5 hover:text-white"
            aria-label="Clear search"
          >
            <X size={15} />
          </Button>
        )}
      </div>
    </header>
  );
}