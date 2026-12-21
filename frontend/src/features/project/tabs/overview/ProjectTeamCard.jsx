import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import InviteMemberDialog from "@/features/team/components/invitation-dialog/InviteMemberDialog"
import { Plus, Users } from "lucide-react"
import OverviewEmptyState from "./OverviewEmptyState"

export default function ProjectTeamCard({ members }) {
    return (
        <section className="rounded-xl border border-white/[0.07] bg-[#191F26]/45 p-5 sm:p-6">
            <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                    <div className="flex items-center gap-2">
                        <Users size={16} className="text-violet-300" />
                        <h3 className="text-sm font-semibold">Project team</h3>
                    </div>
                    <p className="mt-1 text-xs text-[#899691]">
                        {members.length} {members.length === 1 ? "member" : "members"}
                    </p>
                </div>
                <InviteMemberDialog
                    trigger={
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 gap-1.5 text-xs text-[#A3ADA9] hover:bg-white/[0.06] hover:text-white"
                        >
                            <Plus size={14} />
                            Invite
                        </Button>
                    }
                />
            </div>

            {members.length ? (
                <div className="space-y-2">
                    {members.slice(0, 5).map((member, index) => {
                        const user = member.userId && typeof member.userId === "object"
                            ? member.userId
                            : null
                        const name = user?.fullName || user?.username || "Workspace member"
                        const initials = (user?.username || user?.fullName || "M")
                            .slice(0, 1)
                            .toUpperCase()

                        return (
                            <div
                                key={user?._id || `${member.role}-${index}`}
                                className="flex items-center gap-3 rounded-lg px-2 py-2"
                            >
                                <Avatar className="h-9 w-9 border border-white/[0.08]">
                                    <AvatarImage src={user?.profilePic || ""} alt={name} />
                                    <AvatarFallback className="bg-white/[0.07] text-xs text-[#D5DEDA]">
                                        {initials}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-[#D5DEDA]">
                                        {name}
                                    </p>
                                    <p className="mt-0.5 text-xs capitalize text-[#899691]">
                                        {(member.role || "project-member").replaceAll("-", " ")}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                    {members.length > 5 && (
                        <p className="px-2 pt-1 text-xs text-[#899691]">
                            And {members.length - 5} more
                        </p>
                    )}
                </div>
            ) : (
                <OverviewEmptyState
                    icon={<Users size={17} />}
                    title="No team members"
                    description="Invite collaborators to work together."
                    compact
                />
            )}
        </section>
    )
}
