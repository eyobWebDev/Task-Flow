import { Button } from "@/components/ui/button"
import { useAuthStore } from "@/store/useAuthStore"
import { errorToaster } from "@/widget/toaster"
import { ImagePlus, Loader2, UserRound } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export default function ProfileAvatar({ user, size = "large" }) {
    const updateProfilePic = useAuthStore(state => state.updateProfilePic)
    const inputRef = useRef(null)
    const [isUploading, setIsUploading] = useState(false)
    const [imageFailed, setImageFailed] = useState(false)
    const isLarge = size === "large"
    const initials = (user.fullName || user.username || "")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0].toUpperCase())
        .join("")

    useEffect(() => {
        setImageFailed(false)
    }, [user.profilePic])

    const handleFileChange = async event => {
        const input = event.currentTarget
        const file = input.files?.[0]
        if (!file) return

        if (!file.type.startsWith("image/")) {
            errorToaster("Choose an image file to update your profile picture.")
            input.value = ""
            return
        }

        setIsUploading(true)
        try {
            const profilePic = await new Promise((resolve, reject) => {
                const reader = new FileReader()
                reader.onload = () => {
                    if (typeof reader.result === "string") {
                        resolve(reader.result)
                    } else {
                        reject(new Error("The selected image could not be read."))
                    }
                }
                reader.onerror = () => reject(reader.error || new Error("The selected image could not be read."))
                reader.readAsDataURL(file)
            })

            await updateProfilePic({ profilePic })
        } catch (error) {
            errorToaster(error.message || "The selected image could not be read.")
        } finally {
            setIsUploading(false)
            input.value = ""
        }
    }

    return (
        <div className={`group relative shrink-0 overflow-hidden rounded-full border border-white/10 bg-[#222A33] ${
            isLarge ? "size-24 sm:size-28" : "size-12"
        }`}>
            {user.profilePic && !imageFailed ? (
                <img
                    key={user.profilePic}
                    src={user.profilePic}
                    alt={`${user.fullName || user.username || "User"} profile`}
                    onError={() => setImageFailed(true)}
                    className="size-full object-cover"
                />
            ) : (
                <div className="flex size-full items-center justify-center bg-emerald-400/10 font-semibold text-emerald-200">
                    {initials || <UserRound size={isLarge ? 34 : 20} />}
                </div>
            )}

            {isLarge && (
                <>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Change profile picture"
                        disabled={isUploading}
                        onClick={() => inputRef.current?.click()}
                        className="absolute inset-0 size-full rounded-full bg-[#10151A]/0 text-white opacity-0 transition hover:bg-[#10151A]/65 hover:text-white focus-visible:bg-[#10151A]/65 focus-visible:opacity-100 group-hover:opacity-100"
                    >
                        {isUploading
                            ? <Loader2 size={20} className="animate-spin" />
                            : <ImagePlus size={20} />}
                    </Button>
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="sr-only"
                        aria-label="Select a profile picture"
                    />
                </>
            )}
        </div>
    )
}
