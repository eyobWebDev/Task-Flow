import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ArrowDownUp, ChevronDown } from "lucide-react"

const sortOptions = [
    { value: "updatedAt", label: "Last updated" },
    { value: "title", label: "Name" },
    { value: "priority", label: "Priority" },
    { value: "dueDate", label: "Due date" },
    { value: "status", label: "Status" },
]

export default function TaskSortMenu({ sortBy, onSortChange }) {
    const selectedLabel = sortOptions.find((option) => option.value === sortBy)?.label

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button type="button" className="inline-flex h-9 items-center gap-2 rounded-md border border-white/10 px-3 text-sm text-[#A3ADA9] transition hover:border-white/20 hover:text-[#F0F4F2]">
                    <ArrowDownUp size={15} />
                    <span>Sort: {selectedLabel}</span>
                    <ChevronDown size={14} />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="border-white/10 bg-[#29333D] text-[#F0F4F2]">
                <DropdownMenuLabel className="text-xs text-[#A3ADA9]">Sort tasks by</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuRadioGroup value={sortBy} onValueChange={onSortChange}>
                    {sortOptions.map((option) => (
                        <DropdownMenuRadioItem key={option.value} value={option.value} className="focus:bg-white/10 focus:text-[#F0F4F2]">
                            {option.label}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
