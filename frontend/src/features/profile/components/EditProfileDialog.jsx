import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useAuthStore } from "@/store/useAuthStore"
import { errorToaster } from "@/widget/toaster"
import { Loader2, Pencil } from "lucide-react"
import { useEffect, useState } from "react"

export default function EditProfileDialog({ trigger }) {
    const authUser = useAuthStore(state => state.authUser)
    const updateProfile = useAuthStore(state => state.updateProfile)
    const [open, setOpen] = useState(false)
    const [fullName, setFullName] = useState("")
    const [username, setUsername] = useState("")
    const [isSaving, setIsSaving] = useState(false)

    useEffect(() => {
        if (open && authUser) {
            setFullName(authUser.fullName || "")
            setUsername(authUser.username || "")
        }
    }, [open, authUser])

    const handleSubmit = async event => {
        event.preventDefault()
        const normalizedUsername = username.trim()
        if (!normalizedUsername) {
            errorToaster("Username is required.")
            return
        }

        setIsSaving(true)
        try {
            const updated = await updateProfile({
                fullName: fullName.trim(),
                username: normalizedUsername,
            })
            if (updated) setOpen(false)
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {trigger || (
                    <Button type="button" variant="outline" className="gap-2 border-white/10 bg-white/[0.03]">
                        <Pencil size={15} />
                        Edit profile
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent className="border-white/[0.08] bg-[#29333D] text-[#F0F4F2] sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Edit profile</DialogTitle>
                    <DialogDescription className="text-[#A3ADA9]">
                        Update the name and username shown on your TaskFlow profile.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                    <div className="space-y-2">
                        <label htmlFor="profile-full-name" className="text-sm font-medium text-[#D8E0DC]">
                            Full name
                        </label>
                        <input
                            id="profile-full-name"
                            value={fullName}
                            onChange={event => setFullName(event.target.value)}
                            autoComplete="name"
                            className="w-full rounded-lg border border-white/[0.1] bg-[#222A33] px-3 py-2.5 text-sm outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/10"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="profile-username" className="text-sm font-medium text-[#D8E0DC]">
                            Username
                        </label>
                        <input
                            id="profile-username"
                            value={username}
                            onChange={event => setUsername(event.target.value)}
                            autoComplete="username"
                            required
                            className="w-full rounded-lg border border-white/[0.1] bg-[#222A33] px-3 py-2.5 text-sm outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/10"
                        />
                    </div>
                    <div className="flex flex-col-reverse gap-2 border-t border-white/[0.07] pt-4 sm:flex-row sm:justify-end">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                            disabled={isSaving}
                            className="border-white/10 bg-transparent text-[#A3ADA9] hover:bg-white/[0.05] hover:text-[#F0F4F2]"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isSaving}
                            className="gap-2 bg-emerald-400 text-[#102019] hover:bg-emerald-300"
                        >
                            {isSaving && <Loader2 size={16} className="animate-spin" />}
                            {isSaving ? "Saving..." : "Save changes"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
