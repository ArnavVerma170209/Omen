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
    <section className="flex min-h-0 flex-1 flex-col" aria-label="Your forms">
      {!userForms?.length ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 py-8 text-center">
          <Image
            src="/empty-dashboard.png"
            alt="No forms have been created yet"
            width={280}
            height={180}
            className="h-auto w-full max-w-[250px] object-contain"
            priority
          />
          <p className="text-muted-foreground">Create a form to get started</p>
        </div>
      ) : (
        <div className="grid gap-3 py-4 sm:grid-cols-2 xl:grid-cols-3">
          {userForms.map((form) => (
            <FormCard key={form.id} form={form} />
          ))}
        </div>
      )}
    </section>
  )
}

export default DashboardGrid