
import { ArrowLeft, UserRound, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "@/store/useAuthStore";
import { useOpenComponentStore } from "@/store/useOpenComponentStore";
import SidebarNavigationGroup from "./SidebarNavigationGroup";
import InviteMemberDialog from "@/features/team/components/invitation-dialog/InviteMemberDialog";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";

export default function SidebarFooter({ onNavigate }) {
    const navigate = useNavigate();
    const { authUser } = useAuthStore();
    const { setOpenInviteMemberDialog } = useOpenComponentStore();
    const { selectedWorkspace } = useWorkspaceStore();

    const workspaceId = selectedWorkspace?._id;


    const items = [
        {
            label: "Invite member",
            icon: <UserPlus size={17} />,
            onClick: () => setOpenInviteMemberDialog(true),
        },
        {
            label: "My profile",
            icon: <UserRound size={17} />,
            to: `/workspace/${workspaceId}/projects/my-profile`,
        },
        {
            label: "Back to workspaces",
            icon: <ArrowLeft size={17} />,
            onClick: () => navigate("/workspace"),
        },
    ];

    return (
        <div className="mt-auto border-t-[0.5px] border-t-white/30 border-border/10 pt-3">
            <SidebarNavigationGroup
                items={items}
                onNavigate={onNavigate}
            />

            <div className="mx-3 mt-2 flex items-center gap-1 rounded-lg bg-muted/40 p-3">
                <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-sm font-semibold text-foreground">
                    {authUser?.profilePic ? (
                        <img
                            src={authUser.profilePic}
                            alt=""
                            className="size-full object-cover"
                        />
                    ) : (
                        authUser?.username?.[0]?.toUpperCase() || "U"
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                        {authUser?.username || "Account"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Personal account
                    </p>
                </div>
            </div>

            <InviteMemberDialog title="Workspace" />
        </div>
    );
}
