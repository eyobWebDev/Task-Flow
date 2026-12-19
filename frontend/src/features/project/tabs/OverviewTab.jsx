import { useProjectStore } from "@/store/useProjectStore"
import OverviewEmptyState from "./overview/OverviewEmptyState"
import OverviewProjectHeader from "./overview/OverviewProjectHeader"
import ProjectMetrics from "./overview/ProjectMetrics"
import TaskProgressCard from "./overview/TaskProgressCard"
import MilestonesCard from "./overview/MilestonesCard"
import RecentActivityCard from "./overview/RecentActivityCard"
import ProjectTeamCard from "./overview/ProjectTeamCard"
import PinnedFilesCard from "./overview/PinnedFilesCard"

export default function OverviewTab() {
    const { selectedProject } = useProjectStore()
    const project = selectedProject || JSON.parse(localStorage.getItem("selectedProject"))

    if (!project || typeof project !== "object") {
        return (
            <OverviewEmptyState
                title="Project details are unavailable"
                description="Choose a project from your workspace to see its overview."
            />
        )
    }

    const tasks = Array.isArray(project.tasks) ? project.tasks : []
    const milestones = Array.isArray(project.milestones) ? project.milestones : []
    const members = Array.isArray(project.members) ? project.members : []
    const activityLog = Array.isArray(project.activityLog) ? project.activityLog : []
    const pinnedFiles = Array.isArray(project.pinnedFiles) ? project.pinnedFiles : []

    const completedTasks = tasks.filter(task => task.status === "done").length
    const completedMilestones = milestones.filter(milestone => milestone.isComplete).length
    const upcomingMilestones = milestones
        .filter(milestone => !milestone.isComplete)
        .sort((a, b) => {
            if (!a.dueDate) return 1
            if (!b.dueDate) return -1
            return new Date(a.dueDate) - new Date(b.dueDate)
        })
        .slice(0, 4)
    const recentActivity = [...activityLog]
        .sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0))
        .slice(0, 5)

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 text-[#F0F4F2] sm:px-6 lg:px-8">
            <OverviewProjectHeader project={project} />
            <ProjectMetrics
                project={project}
                taskCount={tasks.length}
                completedTaskCount={completedTasks}
                milestoneCount={milestones.length}
                completedMilestoneCount={completedMilestones}
                memberCount={members.length}
            />

            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.9fr)]">
                <TaskProgressCard tasks={tasks} completedTaskCount={completedTasks} />
                <MilestonesCard
                    milestones={milestones}
                    completedMilestoneCount={completedMilestones}
                    upcomingMilestones={upcomingMilestones}
                />
            </div>

            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
                <RecentActivityCard activity={recentActivity} />
                <ProjectTeamCard members={members} />
            </div>

            <PinnedFilesCard files={pinnedFiles} />
        </div>
    )
}
