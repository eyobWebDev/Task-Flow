import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { errorToaster } from "@/widget/toaster";

export default function WorkspaceForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const { isCreatingWorkspace, createWorkspace } = useWorkspaceStore();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      errorToaster("Please enter a workspace name.", "", "X");
      return;
    }

    const success = await createWorkspace({
      name: trimmedName,
      description: description.trim(),
    });

    if (success) {
      navigate("/workspace");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Workspace name */}
      <div className="space-y-2">
        <label
          htmlFor="workspace-name"
          className="text-sm font-medium text-slate-200"
        >
          Workspace name
          <span className="ml-1 text-rose-400">*</span>
        </label>

        <Input
          id="workspace-name"
          name="name"
          type="text"
          placeholder="e.g. Product Development"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          required
          disabled={isCreatingWorkspace}
          className="h-11 border-white/10 bg-[#151C26] text-slate-100 placeholder:text-slate-500 focus-visible:ring-emerald-500/50"
        />

        <p className="text-xs text-slate-500">
          Choose a name your team will easily recognize.
        </p>
      </div>

      {/* Workspace description */}
      <div className="space-y-2">
        <label
          htmlFor="workspace-description"
          className="text-sm font-medium text-slate-200"
        >
          Description
          <span className="ml-2 text-xs font-normal text-slate-500">
            (Optional)
          </span>
        </label>

        <textarea
          id="workspace-description"
          name="description"
          placeholder="What will your team use this workspace for?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={300}
          rows={4}
          disabled={isCreatingWorkspace}
          className="w-full resize-none rounded-md border border-white/10 bg-[#151C26] px-3 py-3 text-sm text-slate-100 outline-none transition-colors placeholder:text-slate-500 focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-50"
        />

        <div className="flex justify-end">
          <span className="text-xs text-slate-500">
            {description.length}/300
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          asChild
          disabled={isCreatingWorkspace}
          className="border-white/10 bg-transparent text-slate-300 hover:bg-white/5 hover:text-white"
        >
          <NavLink to="/workspace">Cancel</NavLink>
        </Button>

        <Button
          type="submit"
          disabled={isCreatingWorkspace || !name.trim()}
          className="gap-2 bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50"
        >
          {isCreatingWorkspace && (
            <Loader2 size={16} className="animate-spin" />
          )}

          {isCreatingWorkspace ? "Creating workspace..." : "Create workspace"}
        </Button>
      </div>
    </form>
  );
}