import { Button } from "@/components/ui/button"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer"
import { useOpenComponentStore } from "@/store/useOpenComponentStore"
import { useProjectStore } from "@/store/useProjectStore"
import { FolderKanban, X } from "lucide-react"
import EditProjectForm from "./EditProjectForm"

export default function EditProjectDrawer({ trigger }) {
    const { selectedProject } = useProjectStore()
    const { openEditProjectDrawer, setOpenEditProjectDrawer } = useOpenComponentStore()
    const project = selectedProject && typeof selectedProject === "object"
        ? selectedProject
        : null

    return (
        <Drawer
            direction="right"
            open={openEditProjectDrawer}
            onOpenChange={setOpenEditProjectDrawer}
        >
            <DrawerTrigger>{trigger}</DrawerTrigger>
            <DrawerContent className="h-full max-h-screen min-w-2/3 overflow-hidden border-white/[0.09] bg-[#222A33] p-0 text-[#F0F4F2] sm:max-w-2xl">
                <div className="flex h-full min-h-0 flex-col">
                    <DrawerHeader className="shrink-0 border-b border-white/[0.07] px-5 py-5 text-left sm:px-7">
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#30443C] text-[#A8D8BC]">
                                    <FolderKanban size={19} />
                                </span>
                                <div>
                                    <DrawerTitle className="text-lg font-semibold text-[#F0F4F2]">
                                        Edit project
                                    </DrawerTitle>
                                    <DrawerDescription className="mt-1 text-sm leading-5 text-[#A3ADA9]">
                                        Update project details, schedule, and visibility.
                                    </DrawerDescription>
                                </div>
                            </div>
                            <DrawerClose asChild>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Close edit project drawer"
                                    className="h-9 w-9 shrink-0 text-[#A3ADA9] hover:bg-white/[0.06] hover:text-white"
                                >
                                    <X size={18} />
                                </Button>
                            </DrawerClose>
                        </div>
                    </DrawerHeader>

                    {project ? (
                        <EditProjectForm key={project._id} project={project} />
                    ) : (
                        <div className="flex flex-1 items-center justify-center px-6 text-center text-sm text-[#A3ADA9]">
                            Select a project before editing its details.
                        </div>
                    )}
                </div>
            </DrawerContent>
        </Drawer>
    )
}