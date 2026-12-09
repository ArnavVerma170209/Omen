import React from 'react'
import { Button } from '../ui/button'
import { Camera, Eye, Plus } from 'lucide-react'; 
import DynamicBreadcrumb from '../MyBreadcrumb';
import { RiTeamFill, RiTeamLine } from '@remixicon/react';
import CreateFormDialog from '../dialogs/form/CreateFormDialog';
const DashboardNavbar = () => {
  return (
    <div className='w-full h-16.5 gap-x-2 flex items-center justify-between border-b border-b-mist-800 mx-4'>
        <DynamicBreadcrumb /> 
       <div>

        <CreateFormDialog />
       </div>

    </div>  
  )
}

export default DashboardNavbar