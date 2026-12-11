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
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition duration-200 hover:-translate-y-0.5 hover:border-teal-300/30 hover:bg-white/[0.045]">
      <Link
        href={`/forms/${form.slug}`}
        className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-300"
      >
        <div
          role="img"
          aria-label={`${form.name} cover`}
          className="relative h-32 bg-cover bg-center"
          style={
            form.coverImg
              ? { backgroundImage: `url("${form.coverImg}")` }
              : {
                  backgroundImage:
                    "linear-gradient(135deg, #0f766e, #0f172a 55%, #312e81)",
                }
          }
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#001215]/65 via-black/10 to-black/15" />
          <span
            className={`absolute right-3 top-3 rounded-full border border-white/10 px-3 py-1 text-xs font-medium backdrop-blur ${statusStyles[form.status]}`}
          >
            <span aria-hidden="true" className="mr-1.5">●</span>
            {form.status.charAt(0) + form.status.slice(1).toLowerCase()}
          </span>
        </div>

        <div className="p-4">
          <h2 className="min-w-0 truncate font-semibold text-mist-100 transition-colors group-hover:text-white">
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
