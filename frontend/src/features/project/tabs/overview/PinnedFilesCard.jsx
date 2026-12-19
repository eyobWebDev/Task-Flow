import { FileText, Pin } from "lucide-react"
import { formatOverviewDate } from "../../../../utils/overviewUtils"
import OverviewEmptyState from "./OverviewEmptyState"

export default function PinnedFilesCard({ files }) {
    return (
        <section className="rounded-xl border border-white/[0.07] bg-[#191F26]/45 p-5 sm:p-6">
            <div className="mb-4">
                <div className="flex items-center gap-2">
                    <Pin size={16} className="text-amber-300" />
                    <h3 className="text-sm font-semibold">Pinned files</h3>
                </div>
                <p className="mt-1 text-xs text-[#899691]">
                    {files.length} {files.length === 1 ? "file" : "files"} attached to this project
                </p>
            </div>

            {files.length ? (
                <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                    {files.slice(0, 6).map((file, index) => (
                        <div
                            key={file._id || `${file.fileName}-${index}`}
                            className="flex min-w-0 items-center gap-3 rounded-lg bg-white/[0.035] p-3"
                        >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-amber-400/10 text-amber-300">
                                <FileText size={16} />
                            </span>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-[#D5DEDA]">
                                    {file.fileName || "Untitled file"}
                                </p>
                                <p className="mt-1 text-xs text-[#899691]">
                                    {[file.fileType, formatOverviewDate(file.uploadedAt)]
                                        .filter(Boolean)
                                        .join(" · ") || "Project file"}
                                </p>
                            </div>
                        </div>
                    ))}
                    {files.length > 6 && (
                        <div className="flex items-center justify-center rounded-lg border border-dashed border-white/[0.1] p-3 text-xs text-[#A3ADA9]">
                            +{files.length - 6} more files
                        </div>
                    )}
                </div>
            ) : (
                <OverviewEmptyState
                    icon={<FileText size={17} />}
                    title="No pinned files"
                    description="Files pinned to this project will show here."
                    compact
                />
            )}
        </section>
    )
}
