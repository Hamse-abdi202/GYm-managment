import React, { useEffect } from "react";
import { useMemberPlanStore } from "@/store/memberplanstore";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface MemberPlanProps {
  setmemberplanid: React.Dispatch<React.SetStateAction<string>>;
}

const Memplanselect = ({
  setmemberplanid,
}: MemberPlanProps) => {
  const {
    memberplans,
    ListMemberPlans,
  } = useMemberPlanStore();

  useEffect(() => {
    ListMemberPlans();
  }, [ListMemberPlans]);

  return (
    <Select
      onValueChange={(value) => {
        setmemberplanid(value);
        console.log("Selected Member Plan:", value);
      }}
    >
      <SelectTrigger className="w-full border-neutral-700 bg-neutral-950 text-white">
        <SelectValue placeholder="Select Member Plan" />
      </SelectTrigger>

      <SelectContent className="z-[9999] border-neutral-700 bg-neutral-950 text-white">
        {memberplans.length > 0 ? (
          memberplans.map((item) => (
            <SelectItem
              key={item.id}
              value={String(item.id)}
              className="text-white focus:bg-neutral-800 focus:text-white"
            >
              {item.name}
            </SelectItem>
          ))
        ) : (
          <div className="px-3 py-2 text-sm text-neutral-400">
            No Member Plans
          </div>
        )}
      </SelectContent>
    </Select>
  );
};

export default Memplanselect;
