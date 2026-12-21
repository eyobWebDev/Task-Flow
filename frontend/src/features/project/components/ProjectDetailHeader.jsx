
import {
    Bell,
    CheckCircle2,
    CircleDot,
    Clock3,
    FolderKanban,
    Settings2,
    Users,
    ListTodo,
    Flag,
    LayoutDashboard,
    ChevronDown
} from "lucide-react"

import { TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"

import CreateTaskDialog from "@/features/task/CreateTaskDialog"
import InviteMemberDialog from "@/features/team/components/invitation-dialog/InviteMemberDialog"

import CustomDot from "@/widget/CustomDot"

import { useAuthStore } from "@/store/useAuthStore"
import { useProjectStore } from "@/store/useProjectStore"
import { NavLink } from "react-router-dom"

const statusConfig = {
    active: {
        label: "Active",
        icon: CircleDot,
        style: "bg-emerald-400/10 text-emerald-300 border-emerald-400/15"
    },
    "on-hold": {
        label: "On hold",
        icon: Clock3,
        style: "bg-amber-400/10 text-amber-300 border-amber-400/15"
    },
    completed: {
        label: "Completed",
        icon: CheckCircle2,
        style: "bg-blue-400/10 text-blue-300 border-blue-400/15"
    },
    archive: {
        label: "Archived",
        icon: FolderKanban,
        style: "bg-slate-400/10 text-slate-300 border-slate-400/15"
    }
}

const tabIcons = {
    overview: LayoutDashboard,
    tasks: ListTodo,
    milestones: Flag,
    members: Users,
    settings: Settings2
}

export default function ProjectDetailHeader({ activeTab, tabs }) {
    const { authUser } = useAuthStore()

    const {
        selectedProject,
        invitations = []
    } = useProjectStore()

    const project = selectedProject
    const status = statusConfig[project?.status] || statusConfig.active
    const StatusIcon = status.icon

    const pendingInvitations = invitations.filter(
        invite =>
            invite.status === "pending" &&
            invite.username === authUser?.username
    )

    return (
        <div className="sticky top-0 z-20 bg-[#222A33]/95 backdrop-blur-xl">

            {/* Project identity and actions */}
            <div className="px-4 pb-5 pt-6 sm:px-6 lg:px-8">

                <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">

                    <div className="flex min-w-0 items-start gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-400/10">
                            <FolderKanban size={23} strokeWidth={1.7} />
                        </div>

                        <div className="min-w-0 space-y-2">

                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="truncate text-xl font-semibold tracking-tight text-[#F0F4F2] sm:text-2xl">
                                    {project?.name || "Project"}
                                </h1>

                                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${status.style}`}>
                                    <StatusIcon size={13} />
                                    {status.label}
                                </span>
                            </div>

                            <p className="max-w-2xl text-sm leading-6 text-[#94A19D]">
                                {project?.description || "Manage your project, organize tasks and collaborate with your team."}
                            </p>
                        </div>
                    </div>

                    {/* Project actions */}
                    <div className="flex flex-wrap items-center gap-2">

                        <NavLink to={"invitations"}>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="relative h-10 w-10 rounded-xl text-[#A3ADA9] hover:bg-white/[0.07] hover:text-white"
                                aria-label="Notifications"
                            >
                                <Bell size={19} />

                                {pendingInvitations.length > 0 && (
                                    <CustomDot content={pendingInvitations.length} />
                                )}
                            </Button>
                        </NavLink>

                        <div className="hidden h-7 w-px bg-white/[0.08] sm:block" />

                        <InviteMemberDialog
                            trigger={
                                <Button
                                    variant="outline"
                                    className="h-10 gap-2 rounded-xl border-white/[0.09] bg-white/[0.035] px-3 text-sm text-[#D5DEDA] hover:bg-white/[0.08] hover:text-white"
                                >
                                    <Users size={16} />
                                    <span>Invite members</span>
                                </Button>
                            }
                        />

                        <CreateTaskDialog
                            trigger={
                                <Button className="h-10 gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-500">
                                    <ListTodo size={16} />
                                    Add task
                                </Button>
                            }
                        />
                    </div>
                </div>
            </div>

            {/* Project tabs */}
            <div className="overflow-x-auto border-b border-white/[0.06] px-4 sm:px-6 lg:px-8">
                <TabsList className="flex h-auto min-w-max justify-start gap-1 rounded-none bg-transparent p-0">

                    {tabs.map(tab => {
                        const Icon = tabIcons[tab.value]
                        const isActive = activeTab === tab.value

                        return (
                            <TabsTrigger
                                key={tab.value}
                                value={tab.value}
                                className={`
                                    relative flex h-12 items-center gap-2 rounded-none
                                    border-0 border-b-2 border-transparent
                                    bg-transparent px-4 text-sm font-medium
                                    text-[#899691] shadow-none
                                    transition-colors duration-200
                                    hover:text-[#E5EAE8]
                                    data-[state=active]:border-emerald-400
                                    data-[state=active]:bg-transparent
                                    data-[state=active]:text-emerald-300
                                    data-[state=active]:shadow-none
                                `}
                            >
                                <Icon size={16} />
                                {tab.label}

                                {isActive && (
                                    <span className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.35)]" />
                                )}
                            </TabsTrigger>
                        )
                    })}

                </TabsList>
            </div>
        </div>
    )
}
