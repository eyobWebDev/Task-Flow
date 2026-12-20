import { Button } from "@/components/ui/button"
import CreateTaskDialog from "@/features/task/CreateTaskDialog"
import { Plus } from "lucide-react"
import TaskFilterMenu from "./TaskFilterMenu"
import TaskSortMenu from "./TaskSortMenu"
import TaskViewSwitcher from "./TaskViewSwitcher"

export default function TaskToolbar({
    view,
    onViewChange,
    sortBy,
    onSortChange,
    tasks,
    filters,
    onFiltersChange,
}) {
    return (
        <div className="flex flex-col gap-3 border-b border-white/10 py-3 sm:flex-row sm:items-center sm:justify-between">
            <TaskViewSwitcher view={view} onViewChange={onViewChange} />
            <div className="flex flex-wrap items-center gap-2">
                <TaskSortMenu sortBy={sortBy} onSortChange={onSortChange} />
                <TaskFilterMenu tasks={tasks} filters={filters} onFiltersChange={onFiltersChange} />
                <CreateTaskDialog
                    trigger={
                        <Button type="button" size="sm" className="h-9 gap-2 bg-emerald-500 px-3 text-[#14251E] hover:bg-emerald-400">
                            <Plus size={15} />
                            Create task
                        </Button>
                    }
                />
            </div>
        </div>
    )
}
