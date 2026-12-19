
import { Routes, Route, useParams } from "react-router-dom"
import { useEffect } from "react"

import { useProjectStore } from "@/store/useProjectStore"
import { useWorkspaceStore } from "@/store/useWorkspaceStore"

import ProjectsPage from "@/features/project/pages/ProjectsPage"
import ProjectDetailPage from "@/features/project/pages/ProjectDetailPage"
import ProjectDetailHeader from "@/features/project/ProjectDetailHeader"

import MembersListView from "@/features/workspace/MembersListView"
import RecentActivitiesListView from "@/features/workspace/RecentActivitiesListView"
import MyProfile from "@/features/auth/MyProfile"
import InvitationsListView from "@/features/team/InvitationsListView"

export default function ProjectPage() {
    const {projects, getWorkspaceProjects} = useProjectStore()
    const {workspaceId: id} = useParams()
    const workspaceId = useWorkspaceStore(
        state => state.selectedWorkspace?._id
    ) || id
    console.log("projects", projects);


    useEffect(() => {
        if (workspaceId) {
            getWorkspaceProjects(workspaceId)
        }
    }, [workspaceId])

    return (
        <Routes>
            <Route index element={<ProjectsPage />} />

            <Route
                path=":projectId"
                element={
                    <>
                        
                        <ProjectDetailPage />
                    </>
                }
            />

            <Route path="members" element={<MembersListView />} />
            <Route path="activities" element={<RecentActivitiesListView />} />
            <Route path="my-profile" element={<MyProfile />} />
            <Route path=":projectId/invitations" element={<InvitationsListView />} />
        </Routes>
    )
}
