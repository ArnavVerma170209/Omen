import DynamicBreadcrumb from '../MyBreadcrumb';
import CreateFormDialog from '../dialogs/form/CreateFormDialog';
const DashboardNavbar = () => {
  return (
    <header className='sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-x-2 border-b border-white/10 bg-[#001215]/95 px-4 backdrop-blur sm:px-6'>
        <DynamicBreadcrumb /> 
        <CreateFormDialog />
    </header>
  )
}

export default DashboardNavbar