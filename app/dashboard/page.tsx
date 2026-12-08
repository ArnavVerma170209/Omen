import DashboardNavbar from "@/components/dashboard/DashboardNavbar"
import DashboardSidebar from "@/components/dashboard/DashboardSidebar"
import { currentUser } from "@clerk/nextjs/server"

const Dashboard = () => {
  return (
    <div className="flex bg-mist-900 h-screen text-mist-100">
       <DashboardSidebar />
       <DashboardNavbar /> 
    </div>
  )
}

export default Dashboard