"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import createFormSchema from "@/lib/form-schema/createForm"
import { Plus } from "lucide-react"
import z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import createForm from "@/lib/forms/createForm"

const CreateFormDialog = () => {

  type CreateFormData = z.infer<typeof createFormSchema>

  const [pending, startTransition] = useTransition()
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateFormData>({
    resolver: zodResolver(createFormSchema),
  })

  const onSubmit = (data: CreateFormData) => {
    startTransition(async () => {

      const form = await createForm(data)

      if (!form) return

      router.push(`/forms/${form.slug}`)

    })
  }

  return (
    <Dialog>
      <DialogTrigger className="inline-flex items-center justify-center gap-2 rounded-xs  bg-teal-700 px-3 py-2 text-sm font-medium text-white">
        <Plus size={16} />
        Create New Form
      </DialogTrigger>

      <DialogContent className="gap-0 overflow-hidden rounded-2xl border border-white/10 bg-[#071b1c] p-0 text-mist-100 shadow-2xl shadow-black/40 sm:max-w-lg">
        <DialogHeader className="border-b border-white/10 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-300">
            New project
          </p>
          <DialogTitle className="text-xl font-semibold tracking-tight text-white">
            Create a form
          </DialogTitle>
          <DialogDescription className="text-sm leading-5 text-mist-200/60">
            Start with a name. You can add questions and customize it next.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 px-6 py-6">
          <Field className="gap-2">
            <FieldLabel
              className="text-sm font-medium text-mist-100"
              htmlFor="input-field-title"
            >
              Form title
            </FieldLabel>
            <Input
              className="h-11 rounded-lg border-white/10 bg-white/[0.04] px-3 text-white shadow-none placeholder:text-mist-200/35 focus-visible:border-teal-400 focus-visible:ring-2 focus-visible:ring-teal-400/20"
              {...register("title")}
              id="input-field-title"
              type="text"
              placeholder="e.g. Customer feedback"
              disabled={pending}
              aria-invalid={Boolean(errors.title)}
              aria-describedby="form-title-help"
            />
            <FieldDescription
              id="form-title-help"
              className={errors.title ? "text-rose-300" : "text-mist-200/45"}
            >
              {errors.title?.message || "Give your form a clear, memorable name."}
            </FieldDescription>
          </Field>

          <div className="flex justify-end border-t border-white/10 pt-5">
            <Button
              disabled={pending}
              className="h-10 rounded-md bg-teal-500 px-4 font-semibold text-[#001215] hover:bg-teal-400"
              type="submit"
            >
              {pending ? "Creating..." : "Create form"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreateFormDialog