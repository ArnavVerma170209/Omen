import { UserButton } from "@clerk/nextjs"
import { currentUser } from "@clerk/nextjs/server"
import {
  Astroid,
  Book,
  Globe,
  Home,
  LayoutTemplate,
  LogOut,
  LucideSmilePlus,
  PhoneCall,
  Road,
  Search,
  Settings,
} from "lucide-react"
import Link from "next/link"
import { geistPixel } from "@/lib/fonts"
import getUserForms from "@/lib/user/get-user-forms"
import { Button } from "../ui/button"

const compactLabelClass = "sr-only md:not-sr-only"
const sidebarItemClass =
  "flex h-10 w-full items-center justify-center gap-3 rounded-lg px-2 text-sm text-mist-200/75 transition-colors hover:bg-white/[0.06] hover:text-white md:justify-start md:px-3"

const DashboardSidebar = async () => {
  const user = await currentUser()

  if (!user) return null
  const recentForms = await getUserForms(user.id, 4)

  return (
    <aside className="sticky top-0 flex h-dvh w-16 shrink-0 flex-col justify-between overflow-hidden border-r border-white/10 bg-[#000f12] p-2 md:w-60 md:p-4">
      <div className="flex items-center justify-center border-b border-white/10 pb-4 md:justify-start">
        <p
          aria-label="OMEN"
          className={`${geistPixel.className} text-xl font-black text-white md:text-2xl`}
        >
          <span className="md:hidden">O</span>
          <span className="hidden md:inline">OMEN</span>
        </p>
      </div>

      <div className="dashboard-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto py-4 pr-2">
        <nav aria-label="Main navigation" className="flex flex-col gap-1">
          <div
            aria-current="page"
            title="Home"
            className={`${sidebarItemClass} bg-white/[0.08] text-white`}
          >
            <Home size={18} aria-hidden="true" />
            <span className={compactLabelClass}>Home</span>
          </div>
          <div title="Search" className={sidebarItemClass}>
            <Search size={18} aria-hidden="true" />
            <span className={compactLabelClass}>Search</span>
          </div>
          <div title="Domains" className={sidebarItemClass}>
            <Globe size={18} aria-hidden="true" />
            <span className={compactLabelClass}>Domains</span>
          </div>
          <div title="Settings" className={sidebarItemClass}>
            <Settings size={18} aria-hidden="true" />
            <span className={compactLabelClass}>Settings</span>
          </div>
          <div
            title="Buy Pro"
            className={`${sidebarItemClass} text-teal-300 hover:bg-teal-400/10 hover:text-white hover:ring-1 hover:ring-inset hover:ring-teal-300/25`}
          >
            <Astroid size={18} aria-hidden="true" />
            <span className={compactLabelClass}>Buy Pro</span>
          </div>
        </nav>

        <section className="mt-7 hidden md:block" aria-label="Recent projects">
          <h2 className="mb-2 px-3 text-xs font-medium uppercase tracking-wide text-mist-200/45">
            Recent projects
          </h2>
          {recentForms?.length ? (
            <div className="flex flex-col gap-1">
              {recentForms.map((form) => (
                <Link
                  key={form.id}
                  href={`/forms/${form.slug}`}
                  title={form.name}
                  className="flex h-9 min-w-0 items-center rounded-lg px-3 text-sm text-mist-200/70 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <span className="truncate">{form.name}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="px-3 py-1 text-sm text-mist-200/45">No forms yet</p>
          )}
        </section>

        <section className="mt-7" aria-label="Product">
          <h2 className="mb-2 hidden px-3 text-xs font-medium uppercase tracking-wide text-mist-200/45 md:block">
            Product
          </h2>
          <div title="Templates" className={sidebarItemClass}>
            <LayoutTemplate size={18} aria-hidden="true" />
            <span className={compactLabelClass}>Templates</span>
          </div>
          <div title="Roadmap" className={sidebarItemClass}>
            <Road size={18} aria-hidden="true" />
            <span className={compactLabelClass}>Roadmap</span>
          </div>
        </section>

        <section className="mt-7" aria-label="Help">
          <h2 className="mb-2 hidden px-3 text-xs font-medium uppercase tracking-wide text-mist-200/45 md:block">
            Help
          </h2>
          <div title="Documentation" className={sidebarItemClass}>
            <Book size={18} aria-hidden="true" />
            <span className={compactLabelClass}>Documentation</span>
          </div>
          <div title="Contact" className={sidebarItemClass}>
            <PhoneCall size={18} aria-hidden="true" />
            <span className={compactLabelClass}>Contact</span>
          </div>
          <div title="Request features" className={sidebarItemClass}>
            <LucideSmilePlus size={18} aria-hidden="true" />
            <span className={compactLabelClass}>Request features</span>
          </div>
        </section>
      </div>

      <footer className="flex flex-col gap-3 border-t border-white/10 pt-4 text-white">
        <div className="flex flex-col items-center gap-2 md:flex-row md:justify-between">
          <UserButton />
          <Link href="/log-out" aria-label="Log out" title="Log out">
            <Button variant="destructive" size="icon-sm">
              <LogOut size={14} aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </footer>
    </aside>
  )
}

export default DashboardSidebar