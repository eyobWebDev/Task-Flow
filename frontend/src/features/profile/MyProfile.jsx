import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/store/useAuthStore"
import { useProjectStore } from "@/store/useProjectStore"
import { useWorkspaceStore } from "@/store/useWorkspaceStore"
import { FormatDateShort } from "@/utils/FormatDate"
import EditProfileDialog from "@/features/profile/components/EditProfileDialog"
import ProfileAvatar from "@/features/profile/components/ProfileAvatar"
import ProfileInfoItem from "@/features/profile/components/ProfileInfoItem"
import ProfileMetricCard from "@/features/profile/components/ProfileMetricCard"
import { BriefcaseBusiness, Building2, CircleCheck, FolderKanban, Loader2, LogOut, Mail, UserRound } from "lucide-react"
import { useNavigate } from "react-router-dom"

export default function MyProfile() {
    const { authUser, onlineUsers } = useAuthStore()
    const { myWorkspaces, isGettingWorkspaces } = useWorkspaceStore()
    const { projects, isGettingProject } = useProjectStore()
    const navigate = useNavigate()

    if (!authUser) {
        return (
            <div className="flex min-h-64 items-center justify-center gap-2 text-sm text-[#A3ADA9]">
                <Loader2 size={18} className="animate-spin text-emerald-300" />
                Loading your profile...
            </div>
        )
    }

    const recentProject = authUser.lastActiveProject
        && typeof authUser.lastActiveProject === "object"
        ? authUser.lastActiveProject
        : null
    const workspaceId = authUser.lastActiveWorkspace
        && typeof authUser.lastActiveWorkspace === "object"
        ? authUser.lastActiveWorkspace._id
        : null
    const canOpenRecentProject = recentProject?._id && workspaceId
    const isOnline = onlineUsers.includes(authUser._id)
    const createdAt = authUser.createdAt ? FormatDateShort(authUser.createdAt) : ""
    const updatedAt = authUser.updatedAt ? FormatDateShort(authUser.updatedAt) : ""

    const profileDetails = [
        authUser.fullName && { label: "Full name", value: authUser.fullName },
        authUser.username && { label: "Username", value: `@${authUser.username}` },
        authUser.email && { label: "Email address", value: authUser.email },
    ].filter(Boolean)

    return (
        <main className="mx-auto w-full max-w-6xl px-4 py-6 text-[#F0F4F2] sm:px-6 sm:py-8 lg:px-8">
            <header className="mb-6 sm:mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
                    Your account
                </p>
                <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-[28px]">My profile</h1>
                <p className="mt-1.5 text-sm text-[#A3ADA9]">
                    Your identity and workspace details, all in one place.
                </p>
            </header>

            <section className="rounded-2xl border border-white/[0.07] bg-[#29333D] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.12)] sm:p-7">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                        <ProfileAvatar user={authUser} />
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2.5">
                                <h2 className="break-words text-xl font-semibold tracking-tight sm:text-2xl">
                                    {authUser.fullName || authUser.username || "TaskFlow user"}
                                </h2>
                                {isOnline && (
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/[0.08] px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                                        <span className="size-1.5 rounded-full bg-emerald-400" />
                                        Online
                                    </span>
                                )}
                            </div>
                            {authUser.username && authUser.fullName && (
                                <p className="mt-1 text-sm text-[#A3ADA9]">@{authUser.username}</p>
                            )}
                            {authUser.email && (
                                <p className="mt-2 flex items-center gap-1.5 break-all text-sm text-[#A3ADA9]">
                                    <Mail size={14} className="shrink-0" />
                                    {authUser.email}
                                </p>
                            )}
                        </div>
                    </div>
                    <EditProfileDialog
                        trigger={
                            <Button
                                type="button"
                                variant="outline"
                                className="h-10 shrink-0 gap-2 border-white/[0.1] bg-white/[0.025] text-[#E4EBE7] hover:bg-white/[0.06]"
                            >
                                <UserRound size={15} />
                                Edit profile
                            </Button>
                        }
                    />
                </div>
            </section>

            <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
                <section className="rounded-2xl border border-white/[0.07] bg-[#29333D]/85 p-5 sm:p-6">
                    <div className="mb-3">
                        <h2 className="text-base font-semibold">Personal information</h2>
                        <p className="mt-1 text-sm text-[#A3ADA9]">The details associated with your account.</p>
                    </div>
                    {profileDetails.length ? (
                        <dl className="grid gap-x-8 sm:grid-cols-2">
                            {profileDetails.map(item => (
                                <ProfileInfoItem key={item.label} label={item.label} value={item.value} />
                            ))}
                        </dl>
                    ) : (
                        <p className="rounded-lg border border-dashed border-white/10 px-4 py-5 text-sm text-[#A3ADA9]">
                            No personal details are available yet.
                        </p>
                    )}
                </section>

                <section className="rounded-2xl border border-white/[0.07] bg-[#29333D]/85 p-5 sm:p-6">
                    <div className="mb-4">
                        <h2 className="text-base font-semibold">Workspace overview</h2>
                        <p className="mt-1 text-sm text-[#A3ADA9]">Your current TaskFlow footprint.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <ProfileMetricCard
                            icon={<Building2 size={18} />}
                            label="Workspaces"
                            value={myWorkspaces.length}
                            loading={isGettingWorkspaces}
                        />
                        <ProfileMetricCard
                            icon={<FolderKanban size={18} />}
                            label="Projects"
                            value={projects.length}
                            loading={isGettingProject}
                        />
                    </div>
                    {recentProject?.name && (
                        <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#222A33]/55 p-4">
                            <div className="flex items-start gap-3">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
                                    <BriefcaseBusiness size={16} />
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs text-[#A3ADA9]">Recent project</p>
                                    <p className="mt-1 truncate text-sm font-medium text-[#F0F4F2]">
                                        {recentProject.name}
                                    </p>
                                </div>
                                {canOpenRecentProject && (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => navigate(`/workspace/${workspaceId}/projects/${recentProject._id}`)}
                                        className="shrink-0 text-emerald-300 hover:bg-emerald-400/10 hover:text-emerald-200"
                                    >
                                        Open
                                    </Button>
                                )}
                            </div>
                        </div>
                    )}
                </section>

                {(createdAt || updatedAt) && (
                    <section className="rounded-2xl border border-white/[0.07] bg-[#29333D]/85 p-5 sm:p-6 lg:col-span-2">
                        <div className="mb-3 flex items-center gap-2">
                            <CircleCheck size={16} className="text-emerald-300" />
                            <h2 className="text-base font-semibold">Account details</h2>
                        </div>
                        <dl className="grid gap-x-8 sm:grid-cols-2">
                            {createdAt && <ProfileInfoItem label="Member since" value={createdAt} />}
                            {updatedAt && <ProfileInfoItem label="Last updated" value={updatedAt} />}
                        </dl>
                    </section>
                )}
            </div>

            <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-[#29333D]/65 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div>
                    <h2 className="text-sm font-semibold">Session</h2>
                    <p className="mt-1 text-xs text-[#A3ADA9]">Sign out of your TaskFlow account on this device.</p>
                </div>
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/auth/logout")}
                    className="gap-2 border-rose-400/20 bg-rose-400/[0.04] text-rose-200 hover:bg-rose-400/10 hover:text-rose-100"
                >
                    <LogOut size={15} />
                    Log out
                </Button>
            </div>
        </main>
    )
}
