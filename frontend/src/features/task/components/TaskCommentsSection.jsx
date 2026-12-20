import { Button } from "@/components/ui/button"
import { MessageCircle, Send } from "lucide-react"
import { useState } from "react"
import TaskCommentCard from "./TaskCommentCard"

export default function TaskCommentsSection({ comments = [], onSubmitComment, isSubmitting = false }) {
    const [draft, setDraft] = useState("")
    const canSubmit = typeof onSubmitComment === "function"

    const handleSubmit = async (event) => {
        event.preventDefault()
        const text = draft.trim()
        if (!canSubmit || !text || isSubmitting) return

        const submitted = await onSubmitComment(text)
        if (submitted !== false) setDraft("")
    }

    return (
        <section aria-label="Comments" className="space-y-3">
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <MessageCircle size={16} className="text-[#A3ADA9]" />
                    <h2 className="text-sm font-semibold text-[#F0F4F2]">Comments</h2>
                </div>
                <span className="text-xs text-[#87938F]">{comments.length}</span>
            </div>

            {comments.length > 0 ? (
                <ul className="space-y-2">
                    {comments.map((comment, index) => (
                        <li key={comment._id || `${comment.createdAt || "comment"}-${index}`}>
                            <TaskCommentCard comment={comment} />
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="rounded-lg border border-dashed border-white/[0.08] px-3 py-3 text-xs text-[#87938F]">
                    No comments yet.
                </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-2 rounded-lg border border-white/[0.07] bg-[#29333D]/50 p-3">
                <label htmlFor="task-comment-draft" className="text-xs font-medium text-[#A3ADA9]">
                    Add a comment
                </label>
                <textarea
                    id="task-comment-draft"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    disabled={isSubmitting}
                    placeholder="Write a comment..."
                    rows={3}
                    aria-describedby={!canSubmit ? "task-comment-status" : undefined}
                    className="min-h-20 w-full resize-y rounded-md border border-white/[0.08] bg-[#222A33] px-3 py-2 text-sm text-[#F0F4F2] outline-none placeholder:text-[#77837F] focus-visible:border-emerald-300/40 focus-visible:ring-2 focus-visible:ring-emerald-300/20 disabled:cursor-not-allowed disabled:opacity-50"
                />
                <div className="flex flex-col-reverse justify-between gap-2 sm:flex-row sm:items-center">
                    <p id="task-comment-status" aria-live="polite" className="text-[11px] leading-relaxed text-[#87938F]">
                        {canSubmit ? "Comments are ready to submit." : "Comment submission is not connected. Drafts are not saved."}
                    </p>
                    <Button
                        type="submit"
                        disabled={!canSubmit || !draft.trim() || isSubmitting}
                        className="h-9 shrink-0 gap-2 bg-[#34D399] px-3 text-xs font-medium text-[#10231B] hover:bg-[#4BE0A7] disabled:bg-white/[0.06] disabled:text-[#87938F]"
                    >
                        <Send size={14} />
                        {isSubmitting ? "Sending..." : "Post comment"}
                    </Button>
                </div>
            </form>
        </section>
    )
}
