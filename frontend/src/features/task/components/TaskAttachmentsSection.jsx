import { FileText, Paperclip } from "lucide-react"
import { FormatDateShort } from "@/utils/FormatDate"

export default function TaskAttachmentsSection({ attachments = [] }) {
    return (
        <section aria-label="Attachments" className="space-y-3">
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <Paperclip size={16} className="text-[#A3ADA9]" />
                    <h2 className="text-sm font-semibold text-[#F0F4F2]">Attachments</h2>
                </div>
                <span className="text-xs text-[#87938F]">{attachments.length}</span>
            </div>

            {attachments.length > 0 ? (
                <ul className="space-y-2">
                    {attachments.map((attachment, index) => {
                        const name = attachment.name || "Untitled attachment"
                        const uploader = attachment.uploadedBy
                        const uploaderName = typeof uploader === "object"
                            ? uploader?.fullName || uploader?.username
                            : null
                        const content = (
                            <>
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-white/[0.05] text-[#A3ADA9]">
                                    <FileText size={16} />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-medium text-[#E4EBE8]">{name}</span>
                                    <span className="mt-0.5 block truncate text-xs text-[#87938F]">
                                        {[attachment.type, uploaderName, attachment.uploadedAt ? FormatDateShort(attachment.uploadedAt) : null]
                                            .filter(Boolean)
                                            .join(" | ") || "Attached to task"}
                                    </span>
                                </span>
                                {attachment.url && <span className="text-xs text-emerald-300">Open</span>}
                            </>
                        )

                        return (
                            <li key={attachment._id || attachment.url || `${name}-${index}`}>
                                {attachment.url ? (
                                    <a
                                        href={attachment.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-[#29333D]/55 px-3 py-2.5 transition-colors hover:border-white/[0.12] hover:bg-[#303B46]"
                                    >
                                        {content}
                                    </a>
                                ) : (
                                    <div className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-[#29333D]/55 px-3 py-2.5">
                                        {content}
                                    </div>
                                )}
                            </li>
                        )
                    })}
                </ul>
            ) : (
                <p className="rounded-lg border border-dashed border-white/[0.08] px-3 py-3 text-xs text-[#87938F]">
                    No attachments on this task.
                </p>
            )}
        </section>
    )
}
