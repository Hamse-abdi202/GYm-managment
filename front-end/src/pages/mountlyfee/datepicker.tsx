"use client";

import * as React from "react";
import { format } from "date-fns";
import { ChevronDownIcon, CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type DatePickerDemoProps = {
  date: Date | undefined;
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
};

export function DatePickerDemo({ date, setDate }: DatePickerDemoProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-between border-neutral-800 bg-neutral-900/50 text-left font-normal text-neutral-200 hover:bg-neutral-800 hover:text-white transition-colors"
        >
          <div className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 text-neutral-400" />
            <span>{date ? format(date, "PPP") : "Pick a date"}</span>
          </div>
          <ChevronDownIcon className="h-4 w-4 text-neutral-500" />
        </Button>
      </PopoverTrigger>
      
      <PopoverContent 
        align="start" 
        className="w-auto border-neutral-800 bg-neutral-950 p-2 text-neutral-200 shadow-xl"
      >
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          defaultMonth={date}
          className="bg-neutral-950 text-neutral-200"
        />
      </PopoverContent>
    </Popover>
  );
}
