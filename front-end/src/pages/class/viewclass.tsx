import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useClassStore } from '@/store/classstore';
import Classespopover from '@/component/utils/popover/classpop';
import { ComponentHeader } from '@/component/utils/componentheader';
const Viewclass = () => {
const {Errormsg, Getclassdeatils,classdetails:item}=useClassStore()
  const columns = [,"Class Name","Start Time","End Time","Trainer","Status"]

    const {id}=useParams()
    useEffect(()=>{
        // if(id){

        //     Getclassdeatils(id)
        // }
Getclassdeatils(id!)
    },[Getclassdeatils])
    
  return (
    <div className='text-white'>
      <ComponentHeader
        title='view class details'
        btntext='back'
        description='view and track here class information!'
        to='/dashbourd/ListClasses'
      />
     <Table>

                {/* Header */}
                <TableHeader>
                  <TableRow className="border-neutral-800 hover:bg-transparent">
{
  columns.map((cls)=>(
    <TableHead key={cls}>{cls}</TableHead>
  ))
}
                  

                  </TableRow>
                </TableHeader>

                {/* Body */}
                <TableBody>
                    <TableRow>
                  {/* {item.id} */}
                    
{/* 
                      <TableCell className="font-medium">
                        {item.id}
                      </TableCell> */}

                      <TableCell className="font-medium">
                        {item.name}
                      </TableCell>

                      

                      <TableCell>
                        {item.start_time}
                      </TableCell>

                      <TableCell>
                        {item.end_time}
                      </TableCell>

                      <TableCell>
                        {item.trainer?.fullname || "No trainer"}
                      </TableCell>

                      {/* Status */}
                      <TableCell>
                        {item.is_active}
                        Active
                      </TableCell>
                      <TableCell>
                        {/* <Classespopover classdetails={item}/> */}
                      </TableCell>

                    </TableRow>
                </TableBody>

              </Table>
    </div>
  )
}

export default Viewclass
