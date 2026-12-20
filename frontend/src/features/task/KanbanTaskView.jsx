import { useEffect, useRef, useState } from "react"
import {
    DndContext,
    DragOverlay,
    KeyboardSensor,
    PointerSensor,
    closestCorners,
    useDroppable,
    useSensor,
    useSensors,
} from "@dnd-kit/core"
import {
    SortableContext,
    sortableKeyboardCoordinates,
    useSortable,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { CheckCircle2, CircleDot, PauseCircle } from "lucide-react"
import { useTaskStore } from "@/store/useTaskStore"
import TaskCard from "./components/TaskCard"
import TaskDetailsDrawer from "./TaskDetailsDrawer";

const columns = [
    { id: "active", title: "Active", statuses: ["todo", "in-progress"], targetStatus: "todo", icon: <CircleDot size={16} />, color: "text-sky-300", dot: "bg-sky-300" },
    { id: "on-hold", title: "On Hold", statuses: ["review"], targetStatus: "review", icon: <PauseCircle size={16} />, color: "text-amber-300", dot: "bg-amber-300" },
    { id: "completed", title: "Completed", statuses: ["done"], targetStatus: "done", icon: <CheckCircle2 size={16} />, color: "text-emerald-300", dot: "bg-emerald-300" },
]
const dropDuration = 180
const motionCurve = "cubic-bezier(0.2, 0, 0, 1)"

function getColumnForStatus(status) {
    return columns.find((column) => column.statuses.includes(status))?.id
}

function SortableTask({ task, prefersReducedMotion }) {
    const isPending = useTaskStore((state) => Boolean(state.pendingStatusChanges[task._id]))
    const {
        attributes,
        listeners,
        setNodeRef,
        setActivatorNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: task._id,
        disabled: isPending,
        transition: { duration: prefersReducedMotion ? 0 : 160, easing: motionCurve },
    })
    const pointerDown = (event) => {
        const target = event.target
        const isInteractiveTarget = target instanceof Element && target.closest(
            '[data-task-card-action], button:not([data-dnd-handle]), a, input, select, textarea, [contenteditable="true"], [role="menuitem"], [role="combobox"]'
        )
        if (!isInteractiveTarget) listeners?.onPointerDown?.(event)
    }
    const style = {
        transform: CSS.Transform.toString(transform),
        transition: prefersReducedMotion ? "transform 0ms" : transition,
    }
    const dragHandleProps = isPending ? undefined : {
        ...attributes,
        ref: setActivatorNodeRef,
        onKeyDown: listeners?.onKeyDown,
    }

    return (
        <TaskDetailsDrawer
            trigger={(openDetails) => (
                <TaskCard
                    task={task}
                    variant="kanban"
                    onOpenDetails={openDetails}
                    dragAttributes={isPending ? undefined : attributes}
                    dragPointerDown={isPending ? undefined : pointerDown}
                    dragHandleProps={dragHandleProps}
                    dragNodeRef={setNodeRef}
                    dragStyle={style}
                    isDragging={isDragging}
                />
            )}
        />
    )
}

function KanbanColumn({ column, tasks, isDragActive, isDropTarget, prefersReducedMotion }) {
    const { setNodeRef, isOver } = useDroppable({ id: column.id })
    const Icon = column.icon.type

    return (
        <section
            ref={setNodeRef}
            aria-label={`${column.title} tasks`}
            data-drop-target={isDropTarget || isOver}
            className={`flex min-h-[360px] flex-col rounded-lg border p-3 transition-colors motion-reduce:transition-none ${isDropTarget || isOver ? "border-emerald-300/40 bg-[#26362F] ring-1 ring-emerald-300/20" : "border-white/10 bg-[#222A33]"}`}
        >
            <header className="flex items-center justify-between border-b border-white/10 px-1 pb-3">
                <h2 className={`flex items-center gap-2 text-sm font-semibold ${column.color}`}>
                    <Icon size={16} />
                    {column.title}
                </h2>
                <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-[#A3ADA9]">{tasks.length}</span>
            </header>
            <SortableContext items={tasks.map((task) => task._id)} strategy={verticalListSortingStrategy}>
                <div className="flex flex-1 flex-col gap-3 pt-3">
                    {tasks.length > 0 ? tasks.map((task) => (
                        <SortableTask key={task._id} task={task} prefersReducedMotion={prefersReducedMotion} />
                    )) : (
                        <div className={`flex flex-1 items-center justify-center gap-2 rounded-md border border-dashed py-8 text-xs text-[#A3ADA9] ${isDragActive ? "border-emerald-300/30 bg-emerald-300/5" : "border-white/10"}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${column.dot}`} />
                            No tasks in this column
                        </div>
                    )}
                </div>
            </SortableContext>
        </section>
    )
}

export default function KanbanTaskView({ tasks = [] }) {
    const changeStatus = useTaskStore((state) => state.changeStatus)
    const [activeTask, setActiveTask] = useState(null)
    const [overColumnId, setOverColumnId] = useState(null)
    const [activeCardWidth, setActiveCardWidth] = useState(null)
    const [overlayLifted, setOverlayLifted] = useState(false)
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
    const liftFrameRef = useRef(null)
    const resetTimerRef = useRef(null)
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    )

    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
        const updatePreference = (event) => setPrefersReducedMotion(event.matches)
        setPrefersReducedMotion(mediaQuery.matches)
        mediaQuery.addEventListener("change", updatePreference)
        return () => mediaQuery.removeEventListener("change", updatePreference)
    }, [])

    useEffect(() => () => {
        if (liftFrameRef.current !== null) window.cancelAnimationFrame(liftFrameRef.current)
        if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current)
    }, [])

    const resolveColumn = (id) => {
        const directColumn = columns.find((column) => column.id === String(id))
        if (directColumn) return directColumn
        const overTask = tasks.find((task) => task._id === id)
        return overTask ? columns.find((column) => column.id === getColumnForStatus(overTask.status)) : null
    }

    const handleDragStart = ({ active }) => {
        const task = tasks.find((item) => item._id === active.id)
        if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current)
        setActiveTask(task || null)
        setActiveCardWidth(active.rect.current.initial?.width || null)
        setOverColumnId(task ? getColumnForStatus(task.status) : null)
        setOverlayLifted(false)
        if (liftFrameRef.current !== null) window.cancelAnimationFrame(liftFrameRef.current)
        if (!prefersReducedMotion) {
            liftFrameRef.current = window.requestAnimationFrame(() => {
                setOverlayLifted(true)
                liftFrameRef.current = null
            })
        }
    }

    const handleDragOver = ({ over }) => {
        setOverColumnId(over ? resolveColumn(over.id)?.id || null : null)
    }

    const finishDrag = () => {
        if (liftFrameRef.current !== null) window.cancelAnimationFrame(liftFrameRef.current)
        if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current)
        setOverColumnId(null)
        const delay = prefersReducedMotion ? 0 : dropDuration + 30
        resetTimerRef.current = window.setTimeout(() => {
            setActiveTask(null)
            setActiveCardWidth(null)
            setOverlayLifted(false)
            resetTimerRef.current = null
        }, delay)
    }

    const handleDragEnd = async ({ active, over }) => {
        const task = tasks.find((item) => item._id === active.id)
        const targetColumn = over ? resolveColumn(over.id) : null
        if (task && targetColumn && getColumnForStatus(task.status) !== targetColumn.id) {
            const statusUpdate = changeStatus({ taskId: task._id, status: targetColumn.targetStatus })
            finishDrag()
            await statusUpdate
            return
        }
        finishDrag()
    }

    const handleDragCancel = () => finishDrag()

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
            onDragCancel={handleDragCancel}
        >
            <div className="grid grid-cols-1 gap-4 py-4 lg:grid-cols-3">
                {columns.map((column) => {
                    const columnTasks = tasks.filter((task) => column.statuses.includes(task.status))
                    return (
                        <KanbanColumn
                            key={column.id}
                            column={column}
                            tasks={columnTasks}
                            isDragActive={Boolean(activeTask)}
                            isDropTarget={Boolean(activeTask && overColumnId === column.id && getColumnForStatus(activeTask.status) !== column.id)}
                            prefersReducedMotion={prefersReducedMotion}
                        />
                    )
                })}
            </div>
            <DragOverlay
                adjustScale={false}
                dropAnimation={prefersReducedMotion ? null : { duration: dropDuration, easing: motionCurve }}
                style={activeCardWidth ? { width: `${activeCardWidth}px` } : undefined}
            >
                {activeTask && (
                    <TaskCard
                        task={activeTask}
                        variant="kanban"
                        isDragOverlay
                        overlayLifted={overlayLifted && !prefersReducedMotion}
                    />
                )}
            </DragOverlay>
        </DndContext>
    )
}