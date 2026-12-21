import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuthStore } from "@/store/useAuthStore";
import { useProjectStore } from "@/store/useProjectStore";
import { CalendarDays, Trash2 } from "lucide-react";

const roleDetails = {
    "project-owner": { label: "Owner", className: "border-amber-300/15 bg-amber-300/[0.08] text-amber-200" },
    "project-admin": { label: "Admin", className: "border-emerald-300/15 bg-emerald-300/[0.08] text-emerald-200" },
    "project-member": { label: "Member", className: "border-sky-300/15 bg-sky-300/[0.08] text-sky-200" },
    viewer: { label: "Guest", className: "border-white/[0.1] bg-white/[0.04] text-[#C2CBC7]" },
};

const formatDate = (date) => {
    if (!date) return null;
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return null;
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(parsedDate);
};

export default function MemberCard({ member, projectId }) {
    const { removeMember, isRemovingMember } = useProjectStore();
    const { authUser } = useAuthStore();
    const user = member?.userId && typeof member.userId === "object" ? member.userId : null;
    const username = user?.username;
    const name = user?.fullName || user?.fullname || username || user?.email || "Unknown member";
    const role = roleDetails[member?.role] || {
        label: member?.role || "Member",
        className: "border-white/[0.1] bg-white/[0.04] text-[#C2CBC7]",
    };
    const joinedDate = formatDate(member?.joinedAt);

    const handleRemove = async () => {
        if (!projectId || !member?._id || !username) return;
        await removeMember({ projectId, memberId: member._id, invitedBy: authUser?._id, username });
    };

    return (
        <article className="group flex min-w-0 flex-col gap-4 rounded-xl border border-white/[0.07] bg-[#29333D] p-4 transition-colors hover:border-white/[0.12] sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
                <Avatar className="h-11 w-11 shrink-0 border border-white/[0.08] bg-[#222A33]">
                    <AvatarImage src={user?.profilePic || ""} alt={name} />
                    <AvatarFallback className="bg-emerald-400/10 font-medium text-emerald-200">
                        {(name[0] || "M").toUpperCase()}
                    </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                        <h4 className="truncate text-sm font-semibold text-[#F0F4F2]">{name}</h4>
                        <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${role.className}`}>
                            {role.label}
                        </span>
                    </div>
                    <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-[#A3ADA9]">
                        {username && <span className="truncate">@{username}</span>}
                        {user?.email && <span className="truncate">{user.email}</span>}
                    </div>
                </div>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/[0.06] pt-3 sm:justify-end sm:border-0 sm:pt-0">
                {joinedDate ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#899691]">
                        <CalendarDays size={14} /> Joined {joinedDate}
                    </span>
                ) : <span />}
                <button
                    type="button"
                    onClick={handleRemove}
                    disabled={isRemovingMember || !projectId || !member?._id || !username}
                    aria-label={`Remove ${name} from project`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/[0.08] px-2.5 text-xs text-[#A3ADA9] transition hover:border-rose-300/20 hover:bg-rose-300/[0.08] hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <Trash2 size={14} />
                    {isRemovingMember ? "Removing…" : "Remove"}
                </button>
            </div>
        </article>
    );
}
