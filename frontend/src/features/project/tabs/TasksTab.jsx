import KanbanTaskView from "@/features/task/KanbanTaskView";
import TaskListView from "@/features/task/TaskListView";
import { useProjectStore } from "@/store/useProjectStore";
import { useMemo, useState } from "react";
import TaskToolbar from "@/features/task/components/TaskToolbar";

const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 }
const statusOrder = { todo: 0, "in-progress": 1, review: 2, done: 3 }
const emptyFilters = { statuses: [], priorities: [], assignees: [] }
const emptyTasks = []

function getAssigneeId(assignee) {
    if (!assignee) return null
    return typeof assignee === "object" ? assignee._id : assignee
}

function compareTasks(a, b, sortBy) {
    if (sortBy === "title") return (a.title || "").localeCompare(b.title || "")
    if (sortBy === "priority") {
        return (priorityOrder[a.priority?.toLowerCase()] ?? 99) - (priorityOrder[b.priority?.toLowerCase()] ?? 99)
    }
    if (sortBy === "dueDate") {
        const aDate = a.dueDate ? new Date(a.dueDate).getTime() : Number.POSITIVE_INFINITY
        const bDate = b.dueDate ? new Date(b.dueDate).getTime() : Number.POSITIVE_INFINITY
        return aDate - bDate
    }
    if (sortBy === "status") {
        return (statusOrder[a.status] ?? 99) - (statusOrder[b.status] ?? 99)
    }
    return new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime()
}

export default function TasksTab() {
    const selectedProject = useProjectStore((state) => state.selectedProject)
    const [view, setView] = useState("list")
    const [sortBy, setSortBy] = useState("updatedAt")
    const [filters, setFilters] = useState(emptyFilters)
    const projectTasks = selectedProject?.tasks || emptyTasks

    const visibleTasks = useMemo(() => {
        return projectTasks
            .filter((task) => (
                (!filters.statuses.length || filters.statuses.includes(task.status)) &&
                (!filters.priorities.length || filters.priorities.includes(task.priority?.toLowerCase())) &&
                (!filters.assignees.length || filters.assignees.includes(getAssigneeId(task.assignee)))
            ))
            .sort((a, b) => compareTasks(a, b, sortBy))
    }, [projectTasks, filters, sortBy])

    return (
        <section className="text-[#F0F4F2]">
            <TaskToolbar
                view={view}
                onViewChange={setView}
                sortBy={sortBy}
                onSortChange={setSortBy}
                tasks={projectTasks}
                filters={filters}
                onFiltersChange={setFilters}
            />
            {projectTasks.length === 0 ? (
                <div className="flex flex-col items-center gap-2 py-16 text-center">
                    <h2 className="text-base font-medium">No tasks yet</h2>
                    <p className="text-sm text-[#A3ADA9]">Create a task to start organizing this project.</p>
                </div>
            ) : view === "list" ? (
                <TaskListView tasks={visibleTasks} />
            ) : (
                <KanbanTaskView tasks={visibleTasks} />
            )}
        </section>
    )
}