import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Filter, X } from "lucide-react"

const statusOptions = [
    { value: "todo", label: "To do" },
    { value: "in-progress", label: "In progress" },
    { value: "review", label: "In review" },
    { value: "done", label: "Completed" },
]

const priorityOptions = [
    { value: "urgent", label: "Urgent" },
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" },
]

function getAssigneeId(assignee) {
    if (!assignee) return null
    return typeof assignee === "object" ? assignee._id : assignee
}

export default function TaskFilterMenu({ tasks, filters, onFiltersChange }) {
    const assignees = [...new Map(
        tasks
            .filter((task) => getAssigneeId(task.assignee))
            .map((task) => [getAssigneeId(task.assignee), {
                id: getAssigneeId(task.assignee),
                name: task.assignee?.username || task.assignee?.fullName || "Assigned",
            }])
    ).values()]
    const activeCount = filters.statuses.length + filters.priorities.length + filters.assignees.length

    const toggleFilter = (key, value, checked) => {
        onFiltersChange({
            ...filters,
            [key]: checked ? [...filters[key], value] : filters[key].filter((item) => item !== value),
        })
    }

    return (
        <div className="flex items-center gap-1">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <button type="button" className={`inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm transition ${activeCount ? "border-emerald-300/30 bg-[#30443C] text-[#A8D8BC]" : "border-white/10 text-[#A3ADA9] hover:border-white/20 hover:text-[#F0F4F2]"}`}>
                        <Filter size={15} />
                        <span>Filter{activeCount ? ` (${activeCount})` : ""}</span>
                    </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="max-h-[70vh] overflow-y-auto border-white/10 bg-[#29333D] text-[#F0F4F2]">
                    <DropdownMenuLabel className="text-xs text-[#A3ADA9]">Status</DropdownMenuLabel>
                    {statusOptions.map((option) => (
                        <DropdownMenuCheckboxItem
                            key={option.value}
                            checked={filters.statuses.includes(option.value)}
                            onCheckedChange={(checked) => toggleFilter("statuses", option.value, checked)}
                            className="focus:bg-white/10 focus:text-[#F0F4F2]"
                        >
                            {option.label}
                        </DropdownMenuCheckboxItem>
                    ))}
                    <DropdownMenuSeparator className="bg-white/10" />
                    <DropdownMenuLabel className="text-xs text-[#A3ADA9]">Priority</DropdownMenuLabel>
                    {priorityOptions.map((option) => (
                        <DropdownMenuCheckboxItem
                            key={option.value}
                            checked={filters.priorities.includes(option.value)}
                            onCheckedChange={(checked) => toggleFilter("priorities", option.value, checked)}
                            className="focus:bg-white/10 focus:text-[#F0F4F2]"
                        >
                            {option.label}
                        </DropdownMenuCheckboxItem>
                    ))}
                    {assignees.length > 0 && (
                        <>
                            <DropdownMenuSeparator className="bg-white/10" />
                            <DropdownMenuLabel className="text-xs text-[#A3ADA9]">Assignee</DropdownMenuLabel>
                            {assignees.map((assignee) => (
                                <DropdownMenuCheckboxItem
                                    key={assignee.id}
                                    checked={filters.assignees.includes(assignee.id)}
                                    onCheckedChange={(checked) => toggleFilter("assignees", assignee.id, checked)}
                                    className="focus:bg-white/10 focus:text-[#F0F4F2]"
                                >
                                    {assignee.name}
                                </DropdownMenuCheckboxItem>
                            ))}
                        </>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>
            {activeCount > 0 && (
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label="Clear task filters"
                    onClick={() => onFiltersChange({ statuses: [], priorities: [], assignees: [] })}
                    className="h-8 w-8 p-0 text-[#A3ADA9] hover:bg-white/5 hover:text-[#F0F4F2]"
                >
                    <X size={15} />
                </Button>
            )}
        </div>
    )
}
