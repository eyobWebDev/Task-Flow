import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuthStore } from "@/store/useAuthStore";
import { useOpenComponentStore } from "@/store/useOpenComponentStore";
import { useProjectStore } from "@/store/useProjectStore";
import { useWorkspaceStore } from "@/store/useWorkspaceStore";
import { AlertCircle, Loader2, Send, Users } from "lucide-react";
import { useState } from "react";

const roleOptions = [
    { value: "project-admin", label: "Admin", description: "Can manage project work and members." },
    { value: "project-member", label: "Member", description: "Can collaborate on project work." },
    { value: "viewer", label: "Guest", description: "Can view project information." },
];

export default function InviteMemberDialog({ trigger, title }) {
    const { openInviteMemberDialog, setOpenInviteMemberDialog } = useOpenComponentStore();
    const { inviteMember, selectedProject, isInvitingMember } = useProjectStore();
    const { authUser } = useAuthStore();
    const { selectedWorkspace } = useWorkspaceStore();
    const [role, setRole] = useState("project-member");
    const [value, setValue] = useState("");
    const [formError, setFormError] = useState("");

    const canInvite = Boolean(selectedProject?.members?.some((member) => {
        const memberUser = member.userId && typeof member.userId === "object" ? member.userId : null;
        const isCurrentUser = memberUser?._id === authUser?._id || memberUser?.username === authUser?.username;
        return isCurrentUser && ["project-owner", "project-admin"].includes(member.role);
    }));
    const workspaceId = selectedWorkspace?._id || selectedProject?.workspaceId?._id || selectedProject?.workspaceId;
    const projectName = selectedProject?.name || title || "project";
    const selectedRole = roleOptions.find((option) => option.value === role);

    const handleOpenChange = (isOpen) => {
        setOpenInviteMemberDialog(isOpen);
        if (!isOpen) setFormError("");
    };

    const handleInvite = async (event) => {
        event.preventDefault();
        setFormError("");
        const recipient = value.trim().replace(/^@/, "");

        if (!value.trim()) {
            setFormError("Enter the username of the person you want to invite.");
            return;
        }
        if (value.includes("@") && !value.trim().startsWith("@")) {
            setFormError("Invitations currently require a TaskFlow username, not an email address.");
            return;
        }
        if (!selectedProject?._id || !workspaceId) {
            setFormError("Select a project and workspace before sending an invitation.");
            return;
        }
        if (!canInvite) {
            setFormError("Only project owners and admins can invite members.");
            return;
        }

        const sent = await inviteMember({
            projectId: selectedProject._id,
            workspaceId,
            username: recipient,
            email: "",
            role,
            token: Date.now().toString(),
        });

        if (sent) {
            setValue("");
            setRole("project-member");
            setOpenInviteMemberDialog(false);
        }
    };

    return (
        <Dialog open={openInviteMemberDialog} onOpenChange={handleOpenChange}>
            {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
            <DialogContent className="max-h-[90vh] overflow-y-auto border-white/[0.08] bg-[#222A33] p-0 text-[#F0F4F2] sm:max-w-lg">
                <DialogHeader className="border-b border-white/[0.07] px-5 py-5 pr-12 text-left sm:px-6">
                    <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-300/10 bg-emerald-300/[0.08] text-emerald-300">
                        <Users size={17} />
                    </div>
                    <DialogTitle className="text-lg font-semibold text-[#F0F4F2]">
                        Invite to {projectName}
                    </DialogTitle>
                    <DialogDescription className="max-w-md text-sm leading-5 text-[#A3ADA9]">
                        Add a collaborator to this project. They’ll receive an invitation in TaskFlow.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleInvite} className="space-y-5 px-5 py-5 sm:px-6">
                    <div className="space-y-2">
                        <label htmlFor="invite-username" className="text-sm font-medium text-[#D5DEDA]">Username</label>
                        <input
                            id="invite-username"
                            value={value}
                            onChange={(event) => {
                                setValue(event.target.value);
                                setFormError("");
                            }}
                            autoComplete="off"
                            placeholder="@username"
                            aria-invalid={Boolean(formError)}
                            aria-describedby={formError ? "invite-form-error" : "invite-username-hint"}
                            className="h-10 w-full rounded-lg border border-white/[0.09] bg-[#29333D] px-3 text-sm text-[#F0F4F2] outline-none transition placeholder:text-[#899691] focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/10"
                        />
                        <p id="invite-username-hint" className="text-xs text-[#899691]">
                            Enter a TaskFlow username, with or without the @ prefix.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-[#D5DEDA]">Project role</label>
                        <Select value={role} onValueChange={setRole}>
                            <SelectTrigger className="h-10 border-white/[0.09] bg-[#29333D] text-[#F0F4F2] focus:ring-emerald-400/20">
                                <SelectValue placeholder="Choose a role" />
                            </SelectTrigger>
                            <SelectContent className="border-white/[0.09] bg-[#29333D] text-[#F0F4F2]">
                                {roleOptions.map((option) => (
                                    <SelectItem key={option.value} value={option.value} className="focus:bg-white/[0.06] focus:text-[#F0F4F2]">
                                        <span className="flex flex-col items-start">
                                            <span>{option.label}</span>
                                            <span className="text-xs text-[#899691]">{option.description}</span>
                                        </span>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {selectedRole && <p className="text-xs text-[#899691]">{selectedRole.description}</p>}
                    </div>

                    <div className="flex items-start gap-2 rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 text-xs leading-5 text-[#A3ADA9]">
                        <Users size={14} className="mt-0.5 shrink-0 text-emerald-300" />
                        <span>
                            Invitation applies to <strong className="font-medium text-[#D5DEDA]">{projectName}</strong>
                            {selectedWorkspace?.name ? <> in <strong className="font-medium text-[#D5DEDA]">{selectedWorkspace.name}</strong></> : ""}.
                        </span>
                    </div>

                    {formError && (
                        <p id="invite-form-error" role="alert" className="flex items-start gap-2 text-xs leading-5 text-rose-200">
                            <AlertCircle size={14} className="mt-0.5 shrink-0" /> {formError}
                        </p>
                    )}
                    {!canInvite && selectedProject && (
                        <p className="text-xs text-amber-200/90">Only project owners and admins can invite members.</p>
                    )}

                    <DialogFooter className="flex-col-reverse border-t border-white/[0.07] pt-4 sm:flex-row">
                        <Button
                            type="button"
                            variant="ghost"
                            disabled={isInvitingMember}
                            onClick={() => handleOpenChange(false)}
                            className="text-[#A3ADA9] hover:bg-white/[0.06] hover:text-[#F0F4F2]"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isInvitingMember || !canInvite}
                            className="bg-emerald-500 font-semibold text-[#10231C] hover:bg-emerald-400 disabled:opacity-50"
                        >
                            {isInvitingMember ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
                            {isInvitingMember ? "Sending…" : "Send invitation"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
