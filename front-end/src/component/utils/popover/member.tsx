import React from 'react'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"  
import { Button } from '@/components/ui/button'
import { Ellipsis } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { IMember } from '@/types/members'

const MemberPopoverProps = ({member}:{member:IMember}) => {
  const navigate=useNavigate()
  return (
    <div>
      <Popover>
  <PopoverTrigger asChild>
        <Button variant="outline">
    <Ellipsis />
  </Button>
  </PopoverTrigger>
  <PopoverContent  className="bg-white border-slate-700 text-black">
    <PopoverHeader>
    <Button onClick={() => navigate(`/dashboard/ViewMember/${member.id}`)} 
     className='bg-red-300'>View</Button>

       <Button onClick={() => navigate(`/dashboard/Deletmember/${member.id}`)} 
     className='bg-red-300'>Delete</Button>

        <Button onClick={() => navigate(`/dashboard/ Updatemember/${member.id}`)} 
     className='bg-red-300'>Edit</Button>
      
    </PopoverHeader>
  </PopoverContent>
</Popover>
      
    </div>
  )
}

export default MemberPopoverProps
