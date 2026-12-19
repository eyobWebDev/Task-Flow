
import { useMemo, useState } from "react"
import { useProjectStore } from "@/store/useProjectStore"
import ProjectsHeader from "../components/ProjectsHeader"
import ProjectsList from "../components/ProjectsList"
import { useParams } from "react-router-dom"

export default function ProjectsPage() {
    const { projects , isGettingProject } = useProjectStore()
    const [sortBy, setSortBy] = useState("newest")
    const [statusFilter, setStatusFilter] = useState("all")

    const visibleProjects = useMemo(() => {
        let result = [...projects]

        if (statusFilter !== "all") {
            result = result.filter(
                project => project.status === statusFilter
            )
        }

        result.sort((a, b) => {
            if (sortBy === "name") {
                return (a.name || "").localeCompare(b.name || "")
            }

            if (sortBy === "oldest") {
                return new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
            }

            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        })

        return result
    }, [projects, sortBy, statusFilter])

    return (
        <div className="min-h-full bg-[#222A33]">
            <ProjectsHeader
                projects={projects}
                sortBy={sortBy}
                setSortBy={setSortBy}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
            />

            <ProjectsList
                projects={visibleProjects}
                isLoading={isGettingProject}
            />
        </div>
    )
}
