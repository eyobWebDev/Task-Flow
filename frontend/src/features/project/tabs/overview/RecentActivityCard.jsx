import { Activity } from "lucide-react"
import { formatRelativeDate } from "../../../../utils/overviewUtils"
import OverviewEmptyState from "./OverviewEmptyState"

export default function RecentActivityCard({ activity }) {
    return (
        <section className="rounded-xl border border-white/[0.07] bg-[#191F26]/45 p-5 sm:p-6">
            <div className="mb-4">
                <div className="flex items-center gap-2">
                    <Activity size={16} className="text-emerald-300" />
                    <h3 className="text-sm font-semibold">Recent activity</h3>
                </div>
                <p className="mt-1 text-xs text-[#899691]">
                    Latest updates recorded for this project
                </p>
            </div>

            {activity.length ? (
                <div className="space-y-1">
                    {activity.map((item, index) => {
                        const relativeTime = formatRelativeDate(item.timestamp)

                        return (
                            <div
                                key={item._id || `${item.timestamp}-${index}`}
                                className="flex gap-3 rounded-lg px-2 py-3"
                            >
                                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-[#A3ADA9]">
                                    <Activity size={14} />
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm leading-5 text-[#D5DEDA]">
                                        {item.message || "Project activity"}
                                    </p>
                                    {relativeTime && (
                                        <p className="mt-1 text-xs text-[#899691]">
                                            {relativeTime}
                                        </p>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            ) : (
                <OverviewEmptyState
                    icon={<Activity size={17} />}
                    title="No activity yet"
                    description="Project updates will appear here."
                    compact
                />
            )}
        </section>
    )
}
