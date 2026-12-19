
import { useEffect, useState } from "react"
import { Tabs, TabsContent } from "@/components/ui/tabs"

import ProjectDetailHeader from "../components/ProjectDetailHeader"

import OverviewTab from "../tabs/OverviewTab"
import TasksTab from "../tabs/TasksTab"
import MilestonesTab from "../tabs/MilestonesTab"
import MembersTab from "../tabs/MembersTab"
import SettingsTab from "../tabs/SettingsTab"


const tabs = [
    { value: "overview", label: "Overview" },
    { value: "tasks", label: "Tasks" },
    { value: "milestones", label: "Milestones" },
    { value: "members", label: "Members" },
    { value: "settings", label: "Settings" }
]

export default function ProjectDetailPage() {
    const [activeTab, setActiveTab] = useState("overview")
    

    return (
        <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="min-h-full bg-[#222A33]"
        >
            <ProjectDetailHeader
                activeTab={activeTab}
                tabs={tabs}
            />

            <div className="px-4 py-6 sm:px-6 lg:px-8">
                <TabsContent
                    value="overview"
                    className="mt-0 animate-in fade-in-0 duration-300"
                >
                    <OverviewTab />
                </TabsContent>

                <TabsContent
                    value="tasks"
                    className="mt-0 animate-in fade-in-0 duration-300"
                >
                    <TasksTab />
                </TabsContent>

                <TabsContent
                    value="milestones"
                    className="mt-0 animate-in fade-in-0 duration-300"
                >
                    <MilestonesTab />
                </TabsContent>

                <TabsContent
                    value="members"
                    className="mt-0 animate-in fade-in-0 duration-300"
                >
                    <MembersTab />
                </TabsContent>

                <TabsContent
                    value="settings"
                    className="mt-0 animate-in fade-in-0 duration-300"
                >
                    <SettingsTab />
                </TabsContent>
            </div>
        </Tabs>
    )
}
