export default function ProfileInfoItem({ label, value }) {
    return (
        <div className="flex min-w-0 flex-col gap-1.5 border-b border-white/[0.06] py-3 last:border-b-0">
            <dt className="text-xs font-medium text-[#899691]">{label}</dt>
            <dd className="break-words text-sm text-[#E4EBE7]">{value}</dd>
        </div>
    )
}