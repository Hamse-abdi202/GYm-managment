import { useMemberStore } from "@/store/member_store";
import React, { useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface membersprops {
  setMemberId: React.Dispatch<React.SetStateAction<string>>;
}

const Membersselect = ({ setMemberId }: membersprops) => {
  const {
    getMembers,
    members: items,
  } = useMemberStore();

  useEffect(() => {
    getMembers();
  }, [getMembers]);

  return (
    <Select onValueChange={setMemberId}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Member" />
      </SelectTrigger>

      <SelectContent position="popper">
        <SelectGroup>
          {items.map((item) => (
            <SelectItem
              className="text-white"
              key={item.id}
              value={String(item.id)}
            >
              {item.full_name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default Membersselect;