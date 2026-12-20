import TaskCard from "./components/TaskCard";
import TaskDetailsDrawer from "./TaskDetailsDrawer";

export default function TaskListView({ tasks = [] }) {
    if (tasks.length === 0) {
        return <div className="py-16 text-center text-sm text-[#A3ADA9]">No tasks match these filters.</div>
    }

    return (
        <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2 xl:grid-cols-3">
            {tasks.map((task) => (
                <TaskDetailsDrawer key={task._id} trigger={(openDetails) => <TaskCard task={task} variant="list" onOpenDetails={openDetails} />} />
            ))}
        </div>
    )
}