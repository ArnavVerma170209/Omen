import { UserButton } from '@clerk/nextjs';
import { currentUser } from '@clerk/nextjs/server';
import { Button } from '../ui/button';
import { Home, LogOut, Search, Globe, Settings, LayoutTemplate, Road, Astroid, Book, PhoneCall, LucideSmilePlus } from 'lucide-react';
import Link from 'next/link';
import getUserForms from '@/lib/user/get-user-forms';

const DashboardSidebar = async () => {
  const user = await currentUser()

  if (!user) return null; 
  const recentForms = await getUserForms(user.id, 4);

  return (
    <aside className='sticky top-0 flex h-dvh w-52 shrink-0 flex-col justify-between overflow-hidden border-r border-muted-foreground/30 bg-[#001215] p-4'>
      {/* Header  */}
      <div className=" flex flex-col gap-4 border-b border-muted-foreground/30 pb-4 ">

      <div className='flex gap-x-2 justify-between text-white items-center'>
          {/* <Image src="/omen.svg" alt="logo" height={35} width={35} /> */}
          <p className="text-white text-2xl ">OMEN</p>
      </div>

      </div>

    <div className='dashboard-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto py-4'>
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
        {recentForms?.length ? recentForms.map((form) => (
          <Link
            key={form.id}
            href={`/forms/${form.slug}`}
            title={form.name}
            className="flex h-min w-full min-w-0 items-center gap-x-1 rounded-xs px-2 py-1 text-sm transition duration-75 hover:bg-white/5"
          >
            <span className="block min-w-0 flex-1 truncate">{form.name}</span>
          </Link>
        )) : (
          <p className="px-2 py-1 text-sm text-muted-foreground">No forms yet</p>
        )}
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
        <div className='h-[1px] w-full bg-muted-foreground/30 rounded-full' />
  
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
    </aside>
  )
}

export default DashboardSidebar