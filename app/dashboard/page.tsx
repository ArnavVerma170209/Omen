import DashboardCTA from "@/components/dashboard/CTA"
import DashboardGrid from "@/components/dashboard/DashboardGrid"
import DashboardNavbar from "@/components/dashboard/DashboardNavbar"
import DashboardSidebar from "@/components/dashboard/DashboardSidebar"

const Dashboard = () => {
  return (
    <div className="flex h-dvh overflow-hidden bg-[#001215] text-mist-100">
      <DashboardSidebar />
      <div className="flex h-dvh min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardNavbar />
        <main className="dashboard-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-2">
          <DashboardCTA />
          <DashboardGrid />
        </main>
      </div>
    </div>
  )
}

export default Dashboard