import { Grid2X2, List } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";

export default function WorkspaceToolbar({ view, onViewChange }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/5 pb-4">
      <ToggleGroup
        type="single"
        value={view}
        onValueChange={(value) => {
          if (value) onViewChange(value);
        }}
        className="rounded-lg border border-white/10 bg-[#202632] p-1"
      >
        <ToggleGroupItem
          value="Grid"
          aria-label="Grid view"
          className="h-8 gap-2 px-3 text-slate-400 data-[state=on]:bg-[#34443F] data-[state=on]:text-emerald-300"
        >
          <Grid2X2 size={15} />
          <span className="text-xs">Grid</span>
        </ToggleGroupItem>

        <ToggleGroupItem
          value="Row"
          aria-label="List view"
          className="h-8 gap-2 px-3 text-slate-400 data-[state=on]:bg-[#34443F] data-[state=on]:text-emerald-300"
        >
          <List size={16} />
          <span className="text-xs">List</span>
        </ToggleGroupItem>
      </ToggleGroup>

      <Button
        asChild
        className="h-10 gap-2 bg-emerald-600 px-4 text-white hover:bg-emerald-500"
      >
        <NavLink to="/workspace/new">
          <span className="text-lg leading-none">+</span>
          <span>New Workspace</span>
        </NavLink>
      </Button>
    </div>
  );
}