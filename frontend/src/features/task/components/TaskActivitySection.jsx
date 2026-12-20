import { Activity } from "lucide-react"
import { FormatDate } from "@/utils/FormatDate"

export default function TaskActivitySection({ activities = [] }) {
    return (
        <section aria-label="Recent activity" className="space-y-3">
            <div className="flex items-center gap-2">
                <Activity size={16} className="text-[#A3ADA9]" />
                <h2 className="text-sm font-semibold text-[#F0F4F2]">Recent activity</h2>
            </div>

            {activities.length > 0 ? (
                <ol className="space-y-2 border-l border-white/[0.08] pl-4">
                    {activities.map((item, index) => {
                        const user = item.user && typeof item.user === "object"
                            ? item.user.fullName || item.user.username
                            : null
                        return (
                            <li key={item._id || `${item.action || "activity"}-${item.createdAt || index}`} className="relative rounded-lg border border-white/[0.06] bg-[#29333D]/45 px-3 py-2.5 before:absolute before:-left-[1.3rem] before:top-4 before:size-2 before:rounded-full before:border before:border-emerald-300/50 before:bg-[#222A33]">
                                <p className="break-words text-sm leading-5 text-[#C7D0CC]">
                                    {item.message || item.action || "Task updated"}
                                </p>
                                <div className="mt-1 flex flex-wrap gap-x-2 text-[11px] text-[#87938F]">
                                    {user && <span>{user}</span>}
                                    {item.createdAt && <time dateTime={item.createdAt}>{FormatDate(item.createdAt)}</time>}
                                </div>
                            </li>
                        )
                    })}
                </ol>
            ) : (
                <p className="rounded-lg border border-dashed border-white/[0.08] px-3 py-3 text-xs text-[#87938F]">
                    No activity recorded yet.
                </p>
            )}
        </section>
    )
}
