import { AlignLeft } from "lucide-react"

export default function TaskDescriptionSection({ description }) {
    return (
        <section aria-label="Task description" className="space-y-3">
            <div className="flex items-center gap-2">
                <AlignLeft size={16} className="text-[#A3ADA9]" />
                <h2 className="text-sm font-semibold text-[#F0F4F2]">Description</h2>
            </div>
            <div className="rounded-lg border border-white/[0.07] bg-[#29333D]/60 px-4 py-3">
                {description?.trim() ? (
                    <p className="whitespace-pre-wrap break-words text-sm leading-6 text-[#C7D0CC]">{description}</p>
                ) : (
                    <p className="text-sm text-[#87938F]">No description provided.</p>
                )}
            </div>
        </section>
    )
}
