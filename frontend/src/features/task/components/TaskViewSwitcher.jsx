import { Button } from "@/components/ui/button"
import { Kanban, List } from "lucide-react"

export default function TaskViewSwitcher({ view, onViewChange }) {
    return (
        <div className="inline-flex items-center rounded-md border border-white/10 bg-[#222A33] p-1" role="group" aria-label="Task view">
            <Button
                type="button"
                size="sm"
                variant="ghost"
                aria-pressed={view === "list"}
                onClick={() => onViewChange("list")}
                className={`h-8 gap-2 px-3 text-xs ${view === "list" ? "bg-[#30443C] text-[#A8D8BC] hover:bg-[#30443C] hover:text-[#A8D8BC]" : "text-[#A3ADA9] hover:bg-white/5 hover:text-[#F0F4F2]"}`}
            >
                <List size={15} />
                List
            </Button>
            <Button
                type="button"
                size="sm"
                variant="ghost"
                aria-pressed={view === "kanban"}
                onClick={() => onViewChange("kanban")}
                className={`h-8 gap-2 px-3 text-xs ${view === "kanban" ? "bg-[#30443C] text-[#A8D8BC] hover:bg-[#30443C] hover:text-[#A8D8BC]" : "text-[#A3ADA9] hover:bg-white/5 hover:text-[#F0F4F2]"}`}
            >
                <Kanban size={15} />
                Kanban
            </Button>
        </div>
    )
}
