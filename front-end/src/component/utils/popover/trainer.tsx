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
import type { Itrainer } from '@/types/trianer'

const Trainerpopover = ({trainer}:{trainer:Itrainer}) => {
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
    <Button onClick={() => navigate(`/dashboard/Viewtrainer/${trainer.id}`)} 
     className='bg-red-300'>View</Button>
      <Button onClick={() => navigate(`/dashboard/UpdateTrainer/${trainer.id}`)} 
     className='bg-red-300'>edit</Button>
      
    </PopoverHeader>
  </PopoverContent>
</Popover>
      
    </div>
  )
}

export default Trainerpopover
