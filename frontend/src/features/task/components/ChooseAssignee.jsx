import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"


export default function ChooseAssignee({ members = [], setAssignee, assignee, error, disabled = false }) {
    const projectMembers = members.filter((member) => member.userId?._id)

    return (
        <div className="space-y-2">
            {projectMembers.length > 0 ? (
                <RadioGroup
                    value={assignee}
                    onValueChange={setAssignee}
                    disabled={disabled}
                    aria-label="Task assignee"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "create-task-assignee-error" : undefined}
                    className="grid max-h-56 gap-2 overflow-y-auto pr-1"
                >
                    {projectMembers.map((member) => {
                        const user = member.userId
                        const displayName = user.fullName || user.username || "Project member"
                        const initials = displayName.slice(0, 1).toUpperCase()
                        const isSelected = assignee === user._id

                        return (
                            <label
                                key={user._id}
                                htmlFor={`create-task-assignee-${user._id}`}
                                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-2.5 transition-colors ${isSelected ? "border-emerald-300/35 bg-emerald-300/[0.08]" : "border-white/[0.06] bg-[#222A33]/55 hover:border-white/[0.12] hover:bg-white/[0.035]"} ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
                            >
                                <RadioGroupItem
                                    id={`create-task-assignee-${user._id}`}
                                    value={user._id}
                                    className="border-white/30 text-emerald-300 focus-visible:ring-emerald-300/30 data-[state=checked]:border-emerald-300"
                                />
                                <Avatar className="size-8 border border-white/[0.08]">
                                    <AvatarImage src={user.profilePic} alt="" />
                                    <AvatarFallback className="bg-white/[0.06] text-xs text-[#C6D0CC]">{initials}</AvatarFallback>
                                </Avatar>
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-medium text-[#E8EFEC]">{displayName}</span>
                                    {user.username && user.fullName && (
                                        <span className="block truncate text-xs text-[#87938F]">@{user.username}</span>
                                    )}
                                </span>
                            </label>
                        )
                    })}
                </RadioGroup>
            ) : (
                <p className="rounded-lg border border-dashed border-white/[0.1] px-3 py-4 text-center text-xs text-[#A3ADA9]">
                    No project members are available to assign.
                </p>
            )}
            {error && <p id="create-task-assignee-error" className="text-xs text-rose-300">{error}</p>}
        </div>
    )
}