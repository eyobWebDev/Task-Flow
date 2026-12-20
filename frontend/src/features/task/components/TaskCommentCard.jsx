import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { FormatDate } from "@/utils/FormatDate"

export default function TaskCommentCard({ comment }) {
    const author = comment?.author && typeof comment.author === "object" ? comment.author : null
    const authorName = author?.fullName || author?.username || "Task member"

    return (
        <article className="flex items-start gap-3 rounded-lg border border-white/[0.06] bg-[#29333D]/55 p-3">
            <Avatar className="size-8 shrink-0 border border-white/[0.08]">
                <AvatarImage src={author?.profilePic} alt="" />
                <AvatarFallback className="bg-white/[0.06] text-xs text-[#D3DCD8]">
                    {authorName.slice(0, 1).toUpperCase()}
                </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="text-xs font-medium text-[#E4EBE8]">{authorName}</span>
                    {comment?.createdAt && (
                        <time dateTime={comment.createdAt} className="text-[11px] text-[#87938F]">
                            {FormatDate(comment.createdAt)}
                        </time>
                    )}
                </div>
                <p className="whitespace-pre-wrap break-words text-sm leading-5 text-[#C7D0CC]">
                    {comment?.text || ""}
                </p>
            </div>
        </article>
    )
}
