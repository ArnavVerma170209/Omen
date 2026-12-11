import getUserForms from "@/lib/user/get-user-forms"
import { currentUser } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import Image from "next/image"
import FormCard from "./FormCard"

const DashboardGrid = async () => {
  const user = await currentUser()
  
  if (!user) {
    redirect("/")
  }

  const userForms = await getUserForms(user.id)

  return (
    <section className="flex min-h-0 flex-col pt-6" aria-label="Your forms">
      {!userForms?.length ? (
        <div className="flex min-h-80 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/10 bg-white/[0.015] px-4 py-8 text-center">
          <Image
            src="/empty-dashboard.png"
            alt="No forms have been created yet"
            width={280}
            height={180}
            className="h-auto w-full max-w-[220px] object-contain"
            priority
          />
          <div>
            <h2 className="font-medium text-mist-100">No forms yet</h2>
            <p className="mt-1 text-sm text-mist-200/55">
              Create a form to get your workspace started.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {userForms.map((form) => (
            <FormCard key={form.id} form={form} />
          ))}
        </div>
      )}
    </section>
  )
}

export default DashboardGrid