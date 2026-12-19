import { FormatDateRelative } from "@/utils/FormatDate"

export function formatOverviewDate(value) {
    if (!value) return null

    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return null

    return new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(date)
}

export function getDaysUntil(value) {
    if (!value) return null

    const dueDate = new Date(value)
    if (Number.isNaN(dueDate.getTime())) return null

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    dueDate.setHours(0, 0, 0, 0)

    return Math.ceil((dueDate - today) / 86400000)
}

export function formatRelativeDate(value) {
    if (!value || Number.isNaN(new Date(value).getTime())) return null
    return FormatDateRelative(value)
}
