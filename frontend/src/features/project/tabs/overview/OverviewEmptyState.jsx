import { ListTodo } from "lucide-react"

export default function OverviewEmptyState({
    icon = <ListTodo size={21} />,
    title,
    description,
    compact = false,
}) {
    return (
        <div className={`mx-auto flex max-w-3xl flex-col items-center justify-center px-6 text-center ${compact ? "py-6" : "min-h-64"}`}>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04] text-[#A3ADA9]">
                {icon}
            </div>
            <h2 className="text-base font-semibold text-[#F0F4F2]">{title}</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-[#A3ADA9]">
                {description}
            </p>
        </div>
    )
}
