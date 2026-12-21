import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, Inbox, Mail, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import InvitationCard from "@/features/team/components/invitation-card/InvitationCard";
import { useAuthStore } from "@/store/useAuthStore";
import { Link, useParams } from "react-router-dom";

const statusFilters = [
    { value: "all", label: "All invitations" },
    { value: "pending", label: "Pending" },
    { value: "accepted", label: "Accepted" },
    { value: "declined", label: "Declined" },
    { value: "expired", label: "Expired" },
];

export default function InvitationsPage() {
    const { authUser, checkAuth } = useAuthStore();
    const { workspaceId, projectId } = useParams();
    const [activeFilter, setActiveFilter] = useState("all");
    const [isLoading, setIsLoading] = useState(true);
    const [hasLoadError, setHasLoadError] = useState(false);

    const refreshInvitations = async () => {
        setIsLoading(true);
        setHasLoadError(false);
        const loaded = await checkAuth();
        setHasLoadError(!loaded);
        setIsLoading(false);
    };

    useEffect(() => {
        let isCurrent = true;
        checkAuth().then((loaded) => {
            if (isCurrent) {
                setHasLoadError(!loaded);
                setIsLoading(false);
            }
        });

        return () => {
            isCurrent = false;
        };
    }, [checkAuth]);

    const invitations = useMemo(() => {
        const source = Array.isArray(authUser?.invitations) ? authUser.invitations : [];
        return [...source].sort((first, second) => {
            const firstDate = new Date(first.createdAt || 0).getTime();
            const secondDate = new Date(second.createdAt || 0).getTime();
            const firstTime = Number.isNaN(firstDate) ? 0 : firstDate;
            const secondTime = Number.isNaN(secondDate) ? 0 : secondDate;
            return secondTime - firstTime;
        });
    }, [authUser?.invitations]);

    const counts = useMemo(() => ({
        all: invitations.length,
        pending: invitations.filter((invite) => invite.status === "pending").length,
        accepted: invitations.filter((invite) => invite.status === "accepted").length,
        declined: invitations.filter((invite) => invite.status === "declined").length,
        expired: invitations.filter((invite) => invite.status === "expired").length,
    }), [invitations]);

    const visibleInvitations = activeFilter === "all"
        ? invitations
        : invitations.filter((invite) => invite.status === activeFilter);

    return (
        <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 text-[#F0F4F2] sm:px-6 lg:px-8">
            <header className="flex flex-col gap-5 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-emerald-300">
                        <Mail size={14} /> Collaboration
                    </div>
                    <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Invitations</h1>
                    <p className="max-w-xl text-sm leading-6 text-[#A3ADA9]">
                        Review invitations to join a project and keep track of the ones you’ve already answered.
                    </p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    {workspaceId && projectId && (
                        <Link
                            to={`/workspace/${workspaceId}/projects/${projectId}`}
                            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/[0.09] px-3 text-sm font-medium text-[#D5DEDA] transition hover:bg-white/[0.06] hover:text-[#F0F4F2]"
                        >
                            <ArrowLeft size={16} />
                            Project overview
                        </Link>
                    )}
                    <div className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#29333D] px-3 py-2.5 text-sm">
                        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-400/10 text-emerald-300">
                            <Check size={15} />
                        </span>
                        <span className="text-[#A3ADA9]">
                            <strong className="font-semibold text-[#F0F4F2]">{counts.pending}</strong> awaiting your response
                        </span>
                    </div>
                </div>
            </header>

            <nav aria-label="Filter invitations" className="flex gap-1 overflow-x-auto border-b border-white/[0.07]">
                {statusFilters.map((filter) => (
                    <button
                        key={filter.value}
                        type="button"
                        aria-pressed={activeFilter === filter.value}
                        onClick={() => setActiveFilter(filter.value)}
                        className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm transition-colors ${
                            activeFilter === filter.value
                                ? "border-emerald-400 text-emerald-200"
                                : "border-transparent text-[#899691] hover:text-[#D5DEDA]"
                        }`}
                    >
                        {filter.label}
                        <span className={`rounded px-1.5 py-0.5 text-[10px] ${
                            activeFilter === filter.value ? "bg-emerald-400/10 text-emerald-200" : "bg-white/[0.05] text-[#899691]"
                        }`}>
                            {counts[filter.value]}
                        </span>
                    </button>
                ))}
            </nav>

            {isLoading ? (
                <div className="grid gap-3 xl:grid-cols-2" aria-label="Loading invitations">
                    {[0, 1, 2, 3].map((item) => (
                        <div key={item} className="h-52 animate-pulse rounded-xl border border-white/[0.06] bg-[#29333D]/60" />
                    ))}
                </div>
            ) : hasLoadError ? (
                <div className="rounded-xl border border-white/[0.07] bg-[#29333D]/60 px-5 py-12 text-center">
                    <p className="text-sm font-medium text-[#D5DEDA]">Invitations couldn’t be loaded</p>
                    <p className="mt-1 text-xs text-[#899691]">Check your connection and try again.</p>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={refreshInvitations}
                        className="mt-4 border-white/[0.1] bg-transparent text-[#D5DEDA] hover:bg-white/[0.06]"
                    >
                        <RefreshCw size={14} /> Try again
                    </Button>
                </div>
            ) : visibleInvitations.length > 0 ? (
                <div className="grid gap-3 xl:grid-cols-2">
                    {visibleInvitations.map((invitation) => (
                        <InvitationCard
                            key={invitation._id || invitation.token}
                            invitation={invitation}
                            recipient={authUser?.username}
                        />
                    ))}
                </div>
            ) : (
                <div className="rounded-xl border border-dashed border-white/[0.1] bg-[#29333D]/30 px-5 py-14 text-center">
                    <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.07] bg-[#29333D] text-[#899691]">
                        <Inbox size={20} />
                    </span>
                    <h2 className="mt-4 text-sm font-semibold text-[#D5DEDA]">
                        {activeFilter === "all" ? "No invitations yet" : `No ${activeFilter} invitations`}
                    </h2>
                    <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-[#899691]">
                        {activeFilter === "pending"
                            ? "Invitations that need your response will appear here."
                            : activeFilter === "all"
                                ? "When someone invites you to a project, you’ll find it here."
                                : "There are no invitations in this status."}
                    </p>
                </div>
            )}
        </main>
    );
}
