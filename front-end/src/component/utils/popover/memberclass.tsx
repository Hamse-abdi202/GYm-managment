import React from "react";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Ellipsis } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { memclass } from "@/types/memberclass";

const Memberclasspop = ({member}:{member:memclass}) => {
    const navigate=useNavigate()
  return (
    <div>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">
            <Ellipsis />
          </Button>
        </PopoverTrigger>

        <PopoverContent>
          <PopoverHeader>
            
        
   <Button onClick={() => navigate(`/dashboard/Activate/${member.id}`)} 
             className='bg-red-300'>Activate</Button>
<Button onClick={() => navigate(`/dashboard/Deactive/${member.id}`)}
              className="bg-red-300">Deactivate</Button>
            
            <Button onClick={() => navigate(`/dashboard/Deletemembclass/${member.id}`)}
              className="bg-red-300"  >
              Delete

            </Button>
            
              
            </PopoverHeader>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default Memberclasspop;