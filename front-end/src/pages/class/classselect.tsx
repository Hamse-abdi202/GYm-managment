import React, { useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useClassStore } from "@/store/classstore";

const Classselect = ({setClassShiftId,}: {setClassShiftId: React.Dispatch<React.SetStateAction<string>>;}) => {
  const {
    Listclasses,
    classes,
  } = useClassStore();

  useEffect(() => {
    Listclasses();
  }, [Listclasses]);

  return (
    <div>
      <Select
        onValueChange={(value) => setClassShiftId(value)}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select Class" />
        </SelectTrigger>

      <SelectContent position="popper">
  <SelectGroup>
    {classes.map((item) => (
      <SelectItem
        key={item.id}
        value={String(item.id)}
        className="mb-1 rounded-md bg-neutral-900 px-3 text-white hover:bg-blue-600 focus:bg-blue-600 focus:text-white"
      >
        {item.name}
      </SelectItem>
    ))}
  </SelectGroup>
</SelectContent>
      </Select>
    </div>
  );
};

export default Classselect;