import React, { useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useMemberStore } from "@/store/member_store";
import { useMemberPlanStore } from "@/store/memberplanstore";

const Membersselect = ({
  setMemberId,}: {setMemberId: React.Dispatch<React.SetStateAction<string>>;}) => {
  const {
    getMembers,
    members

  } = useMemberStore();

  useEffect(() => {
    getMembers();
  }, [getMembers]); 

  return (
    <div>
      <Select onValueChange={(value) => setMemberId(value)}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select Member" />
        </SelectTrigger>

        <SelectContent
  position="popper"
  className="bg-neutral-950 border-neutral-800 p-2"
>
  <SelectGroup>
    {members.map((item) => (
      <SelectItem
        key={item.id}
        value={String(item.id)}
        className="mb-1 h-12 rounded-md bg-neutral-800 text-base font-medium text-white focus:bg-blue-600 focus:text-white"
      >
        {item.full_name}
      </SelectItem>
    ))}
  </SelectGroup>
</SelectContent>
      </Select>
    </div>
  );
};

export default Membersselect;