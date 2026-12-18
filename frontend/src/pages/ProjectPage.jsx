
import { Routes, Route } from "react-router-dom"
import { useEffect } from "react"

import { useProjectStore } from "@/store/useProjectStore"
import { useWorkspaceStore } from "@/store/useWorkspaceStore"

import ProjectsPage from "@/features/project/pages/ProjectsPage"
import ProjectDetailPage from "@/features/project/ProjectDetailPage"
import ProjectDetailHeader from "@/features/project/ProjectDetailHeader"

import MembersListView from "@/features/workspace/MembersListView"
import RecentActivitiesListView from "@/features/workspace/RecentActivitiesListView"
import MyProfile from "@/features/auth/MyProfile"
import InvitationsListView from "@/features/team/InvitationsListView"

export default function ProjectPage() {
    const getProjects = useProjectStore(state => state.getProjects)
    const workspaceId = useWorkspaceStore(
        state => state.selectedWorkspace?._id
    )

    useEffect(() => {
        if (workspaceId) {
            getProjects()
        }
    }, [workspaceId, getProjects])

    return (
        <Routes>
            <Route index element={<ProjectsPage />} />

            <Route
                path=":projectId"
                element={
                    <>
                        <ProjectDetailHeader />
                        <ProjectDetailPage />
                    </>
                }
            />

            <Route path="members" element={<MembersListView />} />
            <Route path="activities" element={<RecentActivitiesListView />} />
            <Route path="my-profile" element={<MyProfile />} />
            <Route path="invitations" element={<InvitationsListView />} />
        </Routes>
    )
}
