import { CalendarDays, ChartNoAxesColumn, MoreHorizontal } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import Link from "next/link"
import type { Prisma } from "@/app/generated/prisma/client"

type FormCardProps = {
  form: {
    id: string
    slug: string
    name: string
    status: "DRAFT" | "PUBLISHED" | "ARCHIVED"
    coverImg: string | null
    updatedAt: Date
    currentVersion: {
      structure: Prisma.JsonValue
      _count: { responses: number }
    } | null
  }
}

const statusStyles = {
  DRAFT: "bg-amber-500/30 text-amber-300",
  PUBLISHED: "bg-emerald-500/15 text-emerald-200",
  ARCHIVED: "bg-violet-500/15 text-violet-200",
} satisfies Record<FormCardProps["form"]["status"], string>

function getDescription(structure: Prisma.JsonValue) {
  if (typeof structure !== "object" || structure === null || Array.isArray(structure)) {
    return ""
  }

  const description = structure.description
  return typeof description === "string" ? description : ""
}

export default function FormCard({ form }: FormCardProps) {
  const description = form.currentVersion
    ? getDescription(form.currentVersion.structure)
    : ""
  const responseCount = form.currentVersion?._count.responses ?? 0

  return (
    <article className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition-colors hover:border-teal-400/40 hover:bg-white/[0.06]">
      <Link href={`/forms/${form.slug}`} className="block">
        <div
          role="img"
          aria-label={`${form.name} cover`}
          className="relative h-28 bg-cover bg-center"
          style={
            form.coverImg
              ? { backgroundImage: `url("${form.coverImg}")` }
              : {
                  backgroundImage:
                    "linear-gradient(135deg, #0f766e, #0f172a 55%, #312e81)",
                }
          }
        >
          <div className="absolute inset-0 bg-black/20" />
          <span
            className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-medium ${statusStyles[form.status]}`}
          >
            <span aria-hidden="true" className="mr-1.5">●</span>
            {form.status.charAt(0) + form.status.slice(1).toLowerCase()}
          </span>
        </div>

        <div className="p-3">
          <h2 className="min-w-0 truncate font-semibold text-mist-100 group-hover:text-white">
            {form.name}
          </h2>
          <p className="mt-1 line-clamp-2 min-h-10 text-sm text-muted-foreground">
            {description || "No description added yet."}
          </p>

          <div className="mt-3 flex items-center gap-3 pr-8 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} aria-hidden="true" />
              Updated {formatDistanceToNow(form.updatedAt, { addSuffix: true })}
            </span>
            <span className="h-4 w-px bg-white/15" />
            <span className="flex items-center gap-1.5">
              <ChartNoAxesColumn size={14} aria-hidden="true" />
              {responseCount} {responseCount === 1 ? "response" : "responses"}
            </span>
          </div>
        </div>
      </Link>

      <button
        type="button"
        aria-label={`More options for ${form.name}`}
        className="absolute bottom-2.5 right-2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
      >
        <MoreHorizontal size={18} aria-hidden="true" />
      </button>
    </article>
  )
}
