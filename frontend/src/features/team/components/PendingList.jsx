import { CalendarClock, Mail, Send, UserRound } from "lucide-react";

const formatDate = (date) => {
    if (!date) return null;
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return null;
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(parsedDate);
};

const statusLabel = (status) => ({
    pending: "Pending",
    accepted: "Accepted",
    declined: "Declined",
    expired: "Expired",
}[status] || status || "Unknown");

export default function PendingList({ invitations = [], isLoading = false, hasError = false }) {
    return (
        <aside aria-labelledby="pending-invitations-heading" className="min-w-0 self-start overflow-hidden rounded-xl border border-white/[0.07] bg-[#29333D]/70 lg:sticky lg:top-24">
            <div className="border-b border-white/[0.07] px-4 py-4 sm:px-5">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3 id="pending-invitations-heading" className="text-sm font-semibold text-[#F0F4F2]">Pending invitations</h3>
                        <p className="mt-1 text-xs leading-5 text-[#899691]">Invites sent for this project that have not been accepted.</p>
                    </div>
                    <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-emerald-300/15 bg-emerald-300/[0.08] px-2 text-xs font-medium text-emerald-200">
                        {invitations.length}
                    </span>
                </div>
            </div>

            <div className="space-y-3 p-3 sm:p-4">
                {isLoading ? (
                    <div className="space-y-3" aria-label="Loading invitations">
                        <div className="h-[68px] animate-pulse rounded-lg bg-white/[0.04]" />
                        <div className="h-[68px] animate-pulse rounded-lg bg-white/[0.04]" />
                    </div>
                ) : hasError ? (
                    <div className="rounded-lg border border-rose-300/10 bg-rose-300/[0.04] px-3 py-5 text-center">
                        <p className="text-sm font-medium text-[#D5DEDA]">Invitations couldn’t be loaded</p>
                        <p className="mt-1 text-xs text-[#899691]">Try again by reopening the Members tab.</p>
                    </div>
                ) : invitations.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-white/[0.1] px-3 py-7 text-center">
                        <Send size={18} className="mx-auto mb-2 text-[#899691]" />
                        <p className="text-sm font-medium text-[#D5DEDA]">No pending invitations</p>
                        <p className="mt-1 text-xs leading-5 text-[#899691]">New invitations you send will appear here.</p>
                    </div>
                ) : (
                    invitations.map((invite) => {
                        const invitee = invite.username ? `@${invite.username}` : invite.email || "Invitee";
                        const createdDate = formatDate(invite.createdAt);
                        return (
                            <article key={invite._id || invite.token} className="rounded-lg border border-white/[0.07] bg-[#222A33]/70 p-3">
                                <div className="flex min-w-0 items-start justify-between gap-3">
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.035] text-[#A3ADA9]">
                                            {invite.email ? <Mail size={16} /> : <UserRound size={16} />}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium text-[#E4EAE7]">{invitee}</p>
                                            {invite.email && invite.username && <p className="truncate text-xs text-[#899691]">{invite.email}</p>}
                                        </div>
                                    </div>
                                    <span className="shrink-0 rounded-md border border-amber-300/15 bg-amber-300/[0.07] px-2 py-1 text-[10px] font-medium text-amber-200">
                                        {statusLabel(invite.status)}
                                    </span>
                                </div>
                                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-white/[0.06] pt-2.5 text-[11px] text-[#899691]">
                                    <span className="capitalize">{(invite.role || "project-member").replace("project-", "")}</span>
                                    <span className="inline-flex items-center gap-1">
                                        <CalendarClock size={12} />
                                        {createdDate ? `Sent ${createdDate}` : "Date unavailable"}
                                    </span>
                                </div>
                            </article>
                        );
                    })
                )}
            </div>
        </aside>
    );
}
