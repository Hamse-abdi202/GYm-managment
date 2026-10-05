import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
  EllipsisVertical,
  Eye,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Idetails } from "@/types/memberplan";

const Memberplanpopover = ({
  memberplan,
}: {
  memberplan: Idetails;
}) => {
  const navigate = useNavigate();

 

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-md text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <EllipsisVertical className="h-4 w-4" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="w-44 border border-slate-800 bg-slate-950 p-1.5 shadow-xl"
      >
        <div className="flex flex-col gap-1">
          <Button
            type="button"
                      // onClick={()=>navigate(`/dashboard/Viewmemberplandetials/${memberplan.id}`)}
                      onClick={() => navigate(`/dashboard/Viewmemberplandetials/${memberplan.id}`)}

            variant="ghost"
            className="w-full justify-start gap-3 text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <Eye className="h-4 w-4" />
            View
          </Button>

          <Button
            type="button"
            variant="ghost"
            className="w-full justify-start gap-3 text-red-400 hover:bg-red-500/10 hover:text-red-300"
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default Memberplanpopover;