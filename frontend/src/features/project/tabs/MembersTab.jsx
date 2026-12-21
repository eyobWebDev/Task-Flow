import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, Users, X } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useProjectStore } from "@/store/useProjectStore";
import MemberCard from "@/features/team/components/MemberCard";
import PendingList from "@/features/team/components/PendingList";

const roleOptions = [
    { value: "all", label: "All roles" },
    { value: "project-owner", label: "Owner" },
    { value: "project-admin", label: "Admin" },
    { value: "project-member", label: "Member" },
    { value: "viewer", label: "Guest" },
];

const sortOptions = [
    { value: "name-asc", label: "Name (A–Z)" },
    { value: "name-desc", label: "Name (Z–A)" },
    { value: "joined-desc", label: "Recently joined" },
    { value: "joined-asc", label: "Oldest joined" },
    { value: "role", label: "Role" },
];

const getMemberName = (member) => {
    const user = member?.userId;
    return user?.fullName || user?.fullname || user?.username || user?.email || "";
};

const getMemberSearchText = (member) => {
    const user = member?.userId;
    return [
        getMemberName(member),
        user?.username,
        user?.email,
        member?.role,
    ].filter(Boolean).join(" ").toLocaleLowerCase();
};

export default function MembersTab() {
    const { selectedProject, invitations = [], getAllInvitations } = useProjectStore();
    const { authUser } = useAuthStore();
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [sortBy, setSortBy] = useState("name-asc");
    const [isLoadingInvitations, setIsLoadingInvitations] = useState(true);
    const [invitationLoadFailed, setInvitationLoadFailed] = useState(false);

    useEffect(() => {
        let isCurrent = true;
        setIsLoadingInvitations(true);
        setInvitationLoadFailed(false);

        getAllInvitations()
            .then((success) => {
                if (isCurrent) setInvitationLoadFailed(!success);
            })
            .finally(() => {
                if (isCurrent) setIsLoadingInvitations(false);
            });

        return () => {
            isCurrent = false;
        };
    }, [getAllInvitations, selectedProject?._id]);

    const members = useMemo(() => selectedProject?.members || [], [selectedProject?.members]);
    const filteredMembers = useMemo(() => {
        const query = search.trim().toLocaleLowerCase();
        const result = members.filter((member) => {
            const matchesRole = roleFilter === "all" || member.role === roleFilter;
            const matchesSearch = !query || getMemberSearchText(member).includes(query);
            return matchesRole && matchesSearch;
        });

        result.sort((first, second) => {
            if (sortBy === "name-asc" || sortBy === "name-desc") {
                const direction = sortBy === "name-asc" ? 1 : -1;
                return direction * getMemberName(first).localeCompare(getMemberName(second), undefined, { sensitivity: "base" });
            }
            if (sortBy === "joined-asc" || sortBy === "joined-desc") {
                const direction = sortBy === "joined-asc" ? 1 : -1;
                const firstJoinedAt = new Date(first.joinedAt || 0).getTime();
                const secondJoinedAt = new Date(second.joinedAt || 0).getTime();
                const firstTime = Number.isNaN(firstJoinedAt) ? 0 : firstJoinedAt;
                const secondTime = Number.isNaN(secondJoinedAt) ? 0 : secondJoinedAt;
                return direction * (firstTime - secondTime);
            }
            return (first.role || "").localeCompare(second.role || "");
        });

        return result;
    }, [members, roleFilter, search, sortBy]);

    const pendingInvitations = useMemo(() => {
        const projectId = selectedProject?._id;
        const userId = authUser?._id;
        if (!projectId || !userId) return [];

        return invitations.filter((invite) => {
            const invitedById = invite.invitedBy?._id || invite.invitedBy;
            const inviteProjectId = invite.projectId?._id || invite.projectId;
            return invite.status === "pending" && invitedById === userId && inviteProjectId === projectId;
        });
    }, [authUser?._id, invitations, selectedProject?._id]);

    const hasActiveControls = Boolean(search) || roleFilter !== "all" || sortBy !== "name-asc";
    const clearControls = () => {
        setSearch("");
        setRoleFilter("all");
        setSortBy("name-asc");
    };

    return (
        <section className="space-y-6 text-[#F0F4F2]">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-1">
                    <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Team members</h2>
                    <p className="text-sm text-[#A3ADA9]">Manage the people and access levels on this project.</p>
                </div>
                <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/[0.07] bg-[#29333D] px-3 py-2 text-sm text-[#C9D2CE]">
                    <Users size={16} className="text-[#34D399]" />
                    <span><strong className="font-semibold text-[#F0F4F2]">{members.length}</strong> {members.length === 1 ? "member" : "members"}</span>
                </div>
            </header>

            <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,340px)]">
                <section aria-labelledby="members-heading" className="min-w-0 space-y-4">
                    <div className="flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-[#29333D]/70 p-3 sm:flex-row sm:items-center">
                        <label className="relative min-w-0 flex-1">
                            <span className="sr-only">Search members</span>
                            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#899691]" />
                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search name, username, or email"
                                className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#222A33] pl-9 pr-3 text-sm text-[#F0F4F2] outline-none transition placeholder:text-[#899691] focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/10"
                            />
                        </label>

                        <div className="grid grid-cols-2 gap-2 sm:flex">
                            <label className="relative">
                                <span className="sr-only">Filter members by role</span>
                                <SlidersHorizontal size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#899691]" />
                                <select
                                    value={roleFilter}
                                    onChange={(event) => setRoleFilter(event.target.value)}
                                    className="h-10 w-full appearance-none rounded-lg border border-white/[0.08] bg-[#222A33] pl-8 pr-8 text-sm text-[#D5DEDA] outline-none focus:border-emerald-400/50 sm:w-36"
                                >
                                    {roleOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                                </select>
                            </label>
                            <label>
                                <span className="sr-only">Sort members</span>
                                <select
                                    value={sortBy}
                                    onChange={(event) => setSortBy(event.target.value)}
                                    className="h-10 w-full rounded-lg border border-white/[0.08] bg-[#222A33] px-3 text-sm text-[#D5DEDA] outline-none focus:border-emerald-400/50 sm:w-40"
                                >
                                    {sortOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                                </select>
                            </label>
                        </div>

                        {hasActiveControls && (
                            <button
                                type="button"
                                onClick={clearControls}
                                className="inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-lg px-2 text-xs text-[#A3ADA9] transition hover:bg-white/[0.06] hover:text-[#F0F4F2]"
                            >
                                <X size={14} /> Clear
                            </button>
                        )}
                    </div>

                    <div className="flex items-center justify-between px-1">
                        <h3 id="members-heading" className="text-sm font-medium text-[#D5DEDA]">Project members</h3>
                        <span className="text-xs text-[#899691]">{filteredMembers.length} shown</span>
                    </div>

                    {members.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-white/[0.1] bg-[#29333D]/40 px-5 py-12 text-center">
                            <Users size={22} className="mx-auto mb-3 text-[#899691]" />
                            <p className="text-sm font-medium text-[#D5DEDA]">No project members yet</p>
                            <p className="mt-1 text-xs text-[#899691]">Members will appear here when they join the project.</p>
                        </div>
                    ) : filteredMembers.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-white/[0.1] px-5 py-10 text-center">
                            <p className="text-sm font-medium text-[#D5DEDA]">No members match these filters</p>
                            <button type="button" onClick={clearControls} className="mt-2 text-xs text-emerald-300 hover:text-emerald-200">Clear search and filters</button>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredMembers.map((member) => (
                                <MemberCard key={member._id || member.userId?._id} member={member} projectId={selectedProject?._id} />
                            ))}
                        </div>
                    )}
                </section>

                <PendingList
                    invitations={pendingInvitations}
                    isLoading={isLoadingInvitations}
                    hasError={invitationLoadFailed}
                />
            </div>
        </section>
    );
}
