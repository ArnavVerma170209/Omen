import { useClerk, UserButton } from '@clerk/nextjs';
import { currentUser } from '@clerk/nextjs/server'
import Image from 'next/image'
import { Separator } from '../ui/separator';
import { OrganizationSwitcher } from '@clerk/nextjs/preview';
import { RiLogoutBoxLine, RiLogoutCircleLine } from '@remixicon/react';
import { Button } from '../ui/button';
import { Home, LogOut, Search, Globe, Settings, CaretsFromAxisDashedVertical, CaretsToAxisVertical, ChevronDownCircle, ArrowDown, LayoutTemplate, Road, Star, Astroid, Book, Phone, PhoneCall, LucideSmilePlus } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';

const DashboardSidebar = async () => {
  const user = await currentUser()

  if (!user) return null; 

  return (
    <main  className='h-screen p-4 flex-col justify-between flex  w-60 bg-mist-900 border-mist-800 border-r'>
      {/* Header  */}
      <div className=" flex flex-col gap-4 border-b border-mist-800 pb-4 ">

      <div className='flex gap-x-2 justify-between text-white items-center'>
          {/* <Image src="/omen.svg" alt="logo" height={35} width={35} /> */}
          <p className="text-white text-2xl ">OMEN</p>
      </div>

      </div>

    <div className='py-4 flex-col h-full  w-full flex'>
     {/* Main Links  */}
      <div className="flex h-min flex-col">
         
      <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min  text-sm gap-x-1 w-full   items-center">
        <Home size={16} /> Home
      </div>      <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min text-sm gap-x-1 w-full   items-center">
        <Search size={16} /> Search
      </div>      <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min text-sm gap-x-1 w-full   items-center">
        <Globe size={16} /> Domains
      </div>      <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min text-sm gap-x-1 w-full   items-center">
        <Settings size={16} /> Settings
      </div><div className="hover:bg-teal-600/20 text-teal-600 transition duration-75 px-2 py-1 rounded-xs flex h-min text-sm gap-x-1 w-full   items-center">
        <Astroid size={16} /> Buy Pro
      </div>
      </div>
    {/* Recent Projects */}
      <div>
        <p className='text-sm my-2 flex items-center text-muted-foreground'>Recent Projects </p>
        <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min  text-sm gap-x-1 w-full   items-center">
         Untitled 1
      </div>      <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min text-sm gap-x-1 w-full   items-center">
         Untitled 2
      </div>      <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min text-sm gap-x-1 w-full   items-center">
         Untitled 3
      </div>      <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min text-sm gap-x-1 w-full   items-center">
         Untitled 4
      </div>
      </div>
    {/* Product */}
      <div>
        <p className='text-sm my-2 flex items-center text-muted-foreground'>Product </p>
        <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min  text-sm gap-x-1 w-full   items-center">
        <LayoutTemplate size={16} />  Templates
      </div>      <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min text-sm gap-x-1 w-full   items-center">
         <Road size={16} />  Roadmap
      </div>   
      </div>
       {/* Help */}
      <div>
        <p className='text-sm my-2 flex items-center text-muted-foreground'>Help </p>
        <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min  text-sm gap-x-1 w-full   items-center">
        <Book size={16} />  Documentation
      </div>      <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min text-sm gap-x-1 w-full   items-center">
         <PhoneCall size={16} />  Contact
      </div> <div className="hover:bg-white/5 transition duration-75 px-2 py-1 rounded-xs flex h-min text-sm gap-x-1 w-full   items-center">
         <LucideSmilePlus size={16} />  Request Features
      </div>
    </div>
    </div>
    
    
           {/* Footer */}
      <div className='flex flex-col justify-center gap-4 text-white'>
        <div className='h-[1px] w-full bg-mist-800 rounded-full' /> 
  
  <div className="flex justify-between">
   <div className="flex items-center gap-x-2">

   <UserButton/>
        

      </div>
      <Link href={'/log-out'}>
      <Button variant={'destructive'} size={'icon-sm'}>
        <LogOut size={12} /> 
      </Button>
      </Link>

   </div>
 </div> 
    </main>
  )
}

export default DashboardSidebar