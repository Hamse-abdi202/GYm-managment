import { AppSidebar } from '@/component/utils/appsidebar'
import { SidebarProvider } from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div className='bg-black'>
    <SidebarProvider>
      <TooltipProvider>
        <AppSidebar />

        <main className="flex-1">
          <Outlet />
        </main>
      </TooltipProvider>
      </SidebarProvider>
      </div>
  )
}

export default Dashboard