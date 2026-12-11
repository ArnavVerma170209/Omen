"use client"

import { useState } from "react"
import { CalendarDays, ChartNoAxesColumn, Settings } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import Link from "next/link"
import type { Prisma } from "@/app/generated/prisma/client"
import { getDefaultFormCover } from "@/lib/forms/default-cover"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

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
    } | null
    versions: { _count: { responses: number } }[]
  }
}

const statusStyles = {
  DRAFT: "border-amber-200/15 bg-amber-300/10 text-amber-100/90",
  PUBLISHED: "border-emerald-200/15 bg-emerald-300/10 text-emerald-100/90",
  ARCHIVED: "border-violet-200/15 bg-violet-300/10 text-violet-100/90",
} satisfies Record<FormCardProps["form"]["status"], string>

const formStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const

function isFormStatus(value: string): value is (typeof formStatuses)[number] {
  return formStatuses.some((status) => status === value)
}

function getStatusLabel(status: FormCardProps["form"]["status"]) {
  return status.charAt(0) + status.slice(1).toLowerCase()
}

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
  const responseCount = form.versions.reduce(
    (total, version) => total + version._count.responses,
    0,
  )
  const [name, setName] = useState(form.name)
  const [draftName, setDraftName] = useState(form.name)
  const [status, setStatus] = useState(form.status)
  const [draftStatus, setDraftStatus] = useState(form.status)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleted, setDeleted] = useState(false)
  const coverImg = form.coverImg?.startsWith("https://images.unsplash.com/")
    ? getDefaultFormCover(form.slug)
    : form.coverImg || getDefaultFormCover(form.slug)
  const coverBackground =
    coverImg.startsWith("linear-gradient(") || coverImg.startsWith("radial-gradient(")
      ? coverImg
      : `url("${coverImg}")`

  if (deleted) return null

  return (
    <>
      <article className="group relative rounded-xl border border-white/[0.08] bg-[#0d1e22] transition-colors hover:border-white/[0.14] hover:bg-[#102328]">
        <Link href={`/forms/${form.slug}`} className="block overflow-hidden rounded-t-xl">
          <div
            role="img"
            aria-label={`${form.name} cover`}
            className="relative h-20 bg-cover bg-center"
            style={{ backgroundImage: coverBackground }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-black/10" />
            <span
              className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 text-xs font-medium backdrop-blur ${statusStyles[status]}`}
            >
              {getStatusLabel(status)}
            </span>
          </div>
        </Link>

        <div className="p-4">
          <div className="flex items-start gap-2">
            <Link
              href={`/forms/${form.slug}`}
              className="min-w-0 flex-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
            >
              <h2 className="truncate text-lg font-semibold leading-6 text-mist-100 transition-colors group-hover:text-white">
                {name}
              </h2>
            </Link>
            <button
              type="button"
              aria-label={`Settings for ${name}`}
              title="Form settings"
              onClick={() => {
                setDraftName(name)
                setDraftStatus(status)
                setConfirmDelete(false)
                setSettingsOpen(true)
              }}
              className="-mr-1 -mt-1 flex size-8 shrink-0 items-center justify-center rounded-md text-mist-200/45 transition-colors hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
            >
              <Settings size={16} aria-hidden="true" />
            </button>
          </div>
          <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-mist-200/55">
            {description || "No description added yet."}
          </p>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3 text-xs leading-4 text-mist-200/45">
            <span className="flex min-w-0 items-center gap-1.5">
              <CalendarDays size={13} aria-hidden="true" />
              <span className="truncate">
                Updated {formatDistanceToNow(form.updatedAt, { addSuffix: true })}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5">
              <ChartNoAxesColumn size={13} aria-hidden="true" />
              {responseCount} {responseCount === 1 ? "response" : "responses"}
            </span>
          </div>
        </div>
      </article>

      <Dialog
        open={settingsOpen}
        onOpenChange={(open) => {
          setSettingsOpen(open)
          if (!open) setConfirmDelete(false)
        }}
      >
        <DialogContent className="gap-0 overflow-hidden rounded-2xl border border-white/10 bg-[#071b1c] p-0 text-mist-100 shadow-2xl shadow-black/40 sm:max-w-lg">
          <DialogHeader className="border-b border-white/10 px-6 py-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-300">
              Form settings
            </p>
            <DialogTitle className="text-xl font-semibold tracking-tight text-white">
              {name}
            </DialogTitle>
            <DialogDescription className="text-sm leading-5 text-mist-200/60">
              Preview only — changes are not saved and reset when you refresh.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 px-6 py-6">
            <section className="space-y-3">
              <div>
                <h3 className="text-sm font-medium text-white">Rename form</h3>
                <p className="mt-1 text-xs text-mist-200/45">
                  Choose a clear name for this form.
                </p>
              </div>
              <form
                className="flex flex-col gap-2 sm:flex-row"
                onSubmit={(event) => {
                  event.preventDefault()
                  const nextName = draftName.trim()
                  if (nextName) setName(nextName)
                }}
              >
                <Input
                  aria-label="Form name"
                  maxLength={200}
                  value={draftName}
                  onChange={(event) => setDraftName(event.target.value)}
                  className="h-10 border-white/10 bg-white/[0.04] text-white placeholder:text-mist-200/35 focus-visible:border-teal-400 focus-visible:ring-2 focus-visible:ring-teal-400/20"
                />
                <Button
                  type="submit"
                  className="h-10 shrink-0 bg-teal-500 font-semibold text-[#001215] hover:bg-teal-400"
                >
                  Save name
                </Button>
              </form>
            </section>

            <section className="space-y-3 border-t border-white/[0.08] pt-5">
              <div>
                <h3 className="text-sm font-medium text-white">Form status</h3>
                <p className="mt-1 text-xs text-mist-200/45">
                  Update how this form is labeled in your workspace.
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <select
                  aria-label="Form status"
                  value={draftStatus}
                  onChange={(event) => {
                    if (isFormStatus(event.target.value)) {
                      setDraftStatus(event.target.value)
                    }
                  }}
                  className="h-10 min-w-0 flex-1 rounded-md border border-white/10 bg-[#102328] px-3 text-sm text-white outline-none focus-visible:border-teal-400 focus-visible:ring-2 focus-visible:ring-teal-400/20"
                >
                  {formStatuses.map((formStatus) => (
                    <option key={formStatus} value={formStatus}>
                      {getStatusLabel(formStatus)}
                    </option>
                  ))}
                </select>
                <Button
                  type="button"
                  onClick={() => setStatus(draftStatus)}
                  className="h-10 shrink-0 bg-teal-500 font-semibold text-[#001215] hover:bg-teal-400"
                >
                  Save status
                </Button>
              </div>
            </section>

            <section className="border-t border-rose-300/10 pt-5">
              {confirmDelete ? (
                <div className="rounded-lg border border-rose-300/15 bg-rose-300/[0.04] p-4">
                  <h3 className="text-sm font-medium text-rose-100">Remove this form?</h3>
                  <p className="mt-1 text-xs leading-5 text-mist-200/55">
                    This only hides the card in this preview. It does not delete saved data.
                  </p>
                  <div className="mt-4 flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setConfirmDelete(false)}
                      className="border-white/10 bg-transparent text-mist-100 hover:bg-white/[0.06]"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={() => {
                        setDeleted(true)
                        setSettingsOpen(false)
                      }}
                    >
                      Remove preview
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-rose-100/90">Delete form</h3>
                    <p className="mt-1 text-xs text-mist-200/45">
                      This action is a local preview only.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => setConfirmDelete(true)}
                  >
                    Delete
                  </Button>
                </div>
              )}
            </section>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
