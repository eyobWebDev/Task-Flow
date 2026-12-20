import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CalendarDays, Loader2, RotateCcw, Save } from "lucide-react"
import { useEffect, useState } from "react"

function toInputDate(value) {
    if (!value) return ""
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10)
}

export default function TaskDeadlineField({ taskId, dueDate, onSave }) {
    const [savedValue, setSavedValue] = useState(() => toInputDate(dueDate))
    const [draftValue, setDraftValue] = useState(() => toInputDate(dueDate))
    const [isSaving, setIsSaving] = useState(false)
    const isDirty = draftValue !== savedValue
    const canSave = typeof onSave === "function"

    useEffect(() => {
        const nextValue = toInputDate(dueDate)
        setSavedValue(nextValue)
        setDraftValue(nextValue)
    }, [taskId, dueDate])

    const handleSave = async () => {
        if (!canSave || !isDirty || isSaving) return

        setIsSaving(true)
        try {
            const saved = await onSave(draftValue || null)
            if (saved !== false) setSavedValue(draftValue)
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <section aria-label="Deadline" className="space-y-3 rounded-lg border border-white/[0.06] bg-[#222A33]/70 p-3">
            <label htmlFor="task-deadline" className="flex items-center gap-2 text-xs font-medium text-[#A3ADA9]">
                <CalendarDays size={14} className="text-[#87938F]" />
                Deadline
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                    id="task-deadline"
                    type="date"
                    value={draftValue}
                    onChange={(event) => setDraftValue(event.target.value)}
                    disabled={isSaving}
                    className="h-9 min-w-0 border-white/[0.08] bg-[#29333D] text-sm text-[#F0F4F2] scheme-dark focus-visible:border-emerald-300/40 focus-visible:ring-emerald-300/20"
                    aria-describedby="task-deadline-status"
                />
                {isDirty && (
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setDraftValue(savedValue)}
                        disabled={isSaving}
                        className="h-9 shrink-0 gap-2 text-[#A3ADA9] hover:bg-white/[0.06] hover:text-[#F0F4F2]"
                    >
                        <RotateCcw size={14} />
                        Reset
                    </Button>
                )}
                <Button
                    type="button"
                    onClick={handleSave}
                    disabled={!canSave || !isDirty || isSaving}
                    className="h-9 shrink-0 gap-2 bg-[#34D399] px-3 text-xs font-medium text-[#10231B] hover:bg-[#4BE0A7] disabled:bg-white/[0.06] disabled:text-[#87938F]"
                >
                    {isSaving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                    Save
                </Button>
            </div>
            <p id="task-deadline-status" aria-live="polite" className="text-[11px] text-[#87938F]">
                {isDirty
                    ? canSave
                        ? "Unsaved deadline change."
                        : "Deadline saving is not connected yet. This change will not be saved."
                    : dueDate
                        ? "Deadline"
                        : "No deadline set."}
            </p>
        </section>
    )
}
