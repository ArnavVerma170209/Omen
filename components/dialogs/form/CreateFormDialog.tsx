"use client"

import {
  Dialog,
  DialogContent,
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
      <DialogTrigger className="inline-flex items-center justify-center gap-2 rounded-xs bg-teal-700 px-3 py-2 text-sm font-medium text-white">
        <Plus size={16} />
        Create New Form
      </DialogTrigger>

      <DialogContent className="bg-mist-900 text-mist-100">
        <DialogHeader>
          <DialogTitle>Fill in the form details</DialogTitle>
        </DialogHeader>

        <div className="mt-8">
          <form onSubmit={handleSubmit(onSubmit)}>

            <Field>
              <FieldLabel className="text-mist-100/60" htmlFor="input-field-title">
                Form Title
              </FieldLabel>

              <Input
                className="ring-0 border border-mist-800 active:ring-0"
                {...register("title")}
                id="input-field-title"
                type="text"
                placeholder="Untitled 1"
                disabled={pending}
              />

              <FieldDescription>
                {errors.title?.message}
              </FieldDescription>
            </Field>

            <Button
              disabled={pending}
              className="mt-8"
              type="submit"
            >
              {pending ? "Creating..." : "Submit"}
            </Button>

          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default CreateFormDialog