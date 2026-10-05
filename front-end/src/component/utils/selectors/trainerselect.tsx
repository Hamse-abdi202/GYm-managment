import React, { useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTrainerStore } from "@/store/treainer";

const Trainerselect = ({setTrainerId,}: {setTrainerId: React.Dispatch<React.SetStateAction<string>>;}) => {
  const { ListTrainers, trainers } = useTrainerStore();

  useEffect(() => {
    ListTrainers();
  }, [ListTrainers]);

  return (
    <Select onValueChange={setTrainerId}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select Trainer" />
      </SelectTrigger>

      <SelectContent className="bg-neutral-900 border-neutral-700 text-white">
        <SelectGroup>
          {trainers.map((item) => (
            <SelectItem
              key={item.id}
              value={String(item.id)}
              className="text-white focus:bg-blue-600 focus:text-white"
            >
              {item.fullname}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default Trainerselect;