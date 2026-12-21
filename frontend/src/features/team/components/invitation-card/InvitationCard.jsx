import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useProjectStore } from "@/store/useProjectStore";
import { errorToaster } from "@/widget/toaster";
import { CalendarDays, Check, Clock3, FolderKanban, Mail, X } from "lucide-react";
import { useState } from "react";

const statusDetails = {
    pending: { label: "Pending", className: "border-amber-300/15 bg-amber-300/[0.08] text-amber-200" },
    accepted: { label: "Accepted", className: "border-emerald-300/15 bg-emerald-300/[0.08] text-emerald-200" },
    declined: { label: "Declined", className: "border-white/[0.1] bg-white/[0.04] text-[#A3ADA9]" },
    expired: { label: "Expired", className: "border-rose-300/15 bg-rose-300/[0.07] text-rose-200" },
};

const roleLabels = {
    "project-admin": "Admin",
    "project-member": "Member",
    viewer: "Guest",
};

const formatDate = (date) => {
    if (!date) return null;
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return null;
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(parsedDate);
};

export default function InvitationCard({ invitation, recipient }) {
    const { acceptOrDeclineInvitation, isAcceptingInvitation } = useProjectStore();
    const [decision, setDecision] = useState(null);
    const inviter = invitation.invitedBy && typeof invitation.invitedBy === "object"
        ? invitation.invitedBy
        : null;
    const inviterName = inviter?.fullName || inviter?.fullname || inviter?.username || "A TaskFlow member";
    const status = statusDetails[invitation.status] || {
        label: invitation.status || "Unknown",
        className: "border-white/[0.1] bg-white/[0.04] text-[#A3ADA9]",
    };
    const roleLabel = roleLabels[invitation.role] || invitation.role || "Member";
    const createdDate = formatDate(invitation.createdAt);
    const expiryDate = invitation.status === "pending" ? formatDate(invitation.expiresAt) : null;
    const projectId = invitation.projectId?._id || invitation.projectId;
    const canRespond = invitation.status === "pending" && Boolean(projectId && invitation.token);
    const initials = inviterName.trim().slice(0, 1).toUpperCase() || "T";

    const respond = async (accepted) => {
        if (!projectId || !invitation.token) {
            errorToaster("This invitation is missing its project or token.");
            return;
        }

        setDecision(accepted ? "accept" : "decline");
        try {
            await acceptOrDeclineInvitation({ projectId, token: invitation.token, accepted });
        } finally {
            setDecision(null);
        }
    };

    return (
        <article className="flex min-w-0 flex-col rounded-xl border border-white/[0.07] bg-[#29333D] p-4 transition-colors hover:border-white/[0.12] sm:p-5">
            <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-[#222A33] text-[#A3ADA9]">
                        <FolderKanban size={18} />
                    </span>
                    <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-[#F0F4F2] sm:text-base">
                            {invitation.projectId?.name || "Project invitation"}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#899691]">
                            {invitation.projectId?.name ? "Project invitation" : "Workspace invitation"}
                        </p>
                    </div>
                </div>
                <span className={`shrink-0 rounded-md border px-2 py-1 text-[11px] font-medium ${status.className}`}>
                    {status.label}
                </span>
            </div>

            <div className="mt-4 grid gap-3 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
                <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar className="h-8 w-8 shrink-0 border border-white/[0.08] bg-[#222A33]">
                        <AvatarImage src={inviter?.profilePic || ""} alt={inviterName} />
                        <AvatarFallback className="bg-white/[0.06] text-xs text-[#D5DEDA]">{initials}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wide text-[#899691]">Invited by</p>
                        <p className="truncate text-xs font-medium text-[#D5DEDA]">{inviterName}</p>
                    </div>
                </div>

                <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-[#A3ADA9]">
                        <Mail size={15} />
                    </span>
                    <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-wide text-[#899691]">Recipient</p>
                        <p className="truncate text-xs font-medium text-[#D5DEDA]">
                            {invitation.username ? `@${invitation.username}` : invitation.email || recipient || "You"}
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.06] pt-3 text-xs text-[#899691]">
                <span className="inline-flex items-center gap-1.5">
                    <span className="text-[#A3ADA9]">Role</span>
                    <span className="font-medium text-[#D5DEDA]">{roleLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={13} />
                    {createdDate ? `Received ${createdDate}` : "Date unavailable"}
                </span>
                {expiryDate && (
                    <span className="inline-flex items-center gap-1.5">
                        <Clock3 size={13} /> Expires {expiryDate}
                    </span>
                )}
            </div>

            {canRespond ? (
                <div className="mt-4 flex flex-col-reverse gap-2 border-t border-white/[0.06] pt-3 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="ghost"
                        disabled={isAcceptingInvitation}
                        onClick={() => respond(false)}
                        className="h-9 text-[#A3ADA9] hover:bg-white/[0.06] hover:text-[#F0F4F2]"
                    >
                        <X size={15} />
                        {decision === "decline" ? "Declining…" : "Decline"}
                    </Button>
                    <Button
                        type="button"
                        disabled={isAcceptingInvitation}
                        onClick={() => respond(true)}
                        className="h-9 bg-emerald-500 px-4 font-medium text-[#10231C] hover:bg-emerald-400"
                    >
                        <Check size={15} />
                        {decision === "accept" ? "Accepting…" : "Accept invitation"}
                    </Button>
                </div>
            ) : invitation.status === "pending" ? (
                <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-[#899691]">
                    This invitation is missing a linked project and cannot be responded to here.
                </p>
            ) : null}
        </article>
    );
}
