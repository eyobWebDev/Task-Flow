export default function ProfileMetricCard({ icon, label, value, loading = false }) {
    return (
        <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.06] bg-[#222A33]/55 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
                {icon}
            </span>
            <div className="min-w-0">
                <p className="text-xs text-[#A3ADA9]">{label}</p>
                {loading ? (
                    <div className="mt-1.5 h-5 w-10 animate-pulse rounded bg-white/[0.08]" aria-label="Loading" />
                ) : (
                    <p className="mt-1 text-lg font-semibold tabular-nums text-[#F0F4F2]">{value}</p>
                )}
            </div>
        </div>
    )
}