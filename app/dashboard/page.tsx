import DashboardHeading from "@/components/dashboard/DashboardHeading"
import DashboardGrid from "@/components/dashboard/DashboardGrid"
import DashboardNavbar from "@/components/dashboard/DashboardNavbar"
import DashboardSidebar from "@/components/dashboard/DashboardSidebar"

const Dashboard = () => {
  return (
    <div className="dashboard-page flex h-dvh overflow-hidden bg-[#001215] text-mist-100">
      <DashboardSidebar />
      <div className="flex h-dvh min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardNavbar />
        <main className="dashboard-scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">
            <DashboardHeading />
            <DashboardGrid />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard