import WorkspaceForm from "./components/WorkspaceForm";
import { FolderKanban, Users, CheckCircle2 } from "lucide-react";

export default function CreateWorkspacePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#151922] px-5 py-12 text-slate-100">
      <div className="w-full max-w-5xl">
        <div className="grid overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1D2430] shadow-2xl shadow-black/20 md:grid-cols-[1fr_0.85fr]">

          {/* Form section */}
          <section className="p-6 sm:p-9 lg:p-11">
            <div className="mb-8 space-y-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <FolderKanban size={22} />
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Create a workspace
                </h1>

                <p className="max-w-md text-sm leading-6 text-slate-400">
                  Bring your team together. Create a shared space to organize
                  projects, manage tasks, and keep everyone on the same page.
                </p>
              </div>
            </div>

            <WorkspaceForm />
          </section>

          {/* Information section */}
          <aside className="hidden flex-col justify-between border-l border-white/[0.06] bg-[#202A35] p-9 md:flex lg:p-11">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                  Your team's space
                </p>

                <h2 className="mt-3 text-2xl font-semibold leading-snug">
                  Everything your team needs, in one place.
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  A workspace gives your team a shared environment to
                  collaborate and keep work organized.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <FolderKanban size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-200">
                      Organize projects
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Keep related projects together in one workspace.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Users size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-200">
                      Collaborate with your team
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Invite members and work together.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <CheckCircle2 size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-200">
                      Track progress
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Manage tasks, milestones, and team activity.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500">
              TaskFlow · Make teamwork flow.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}