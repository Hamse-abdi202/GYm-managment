import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


import React from 'react'

const selectmember = () => {
  return (
    <div>
      

<Select >
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      
    </SelectGroup>
  </SelectContent>
</Select>
    </div>
  )
}

export default selectmember
