import { useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Loader2, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// Waxaan halkan ku wacaynaa component-kii DatePickerDemo ee ahaa midka saxan
import { useMonthlyFeeStore } from "@/store/mpuntlyfee";
import { DatePickerDemo } from "./datepicker";

const GenerateMonthlyFee = () => {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date>();

  const {
    generateMonthlyFee,
    isLoading,
    isError,
    errorMsg,
  } = useMonthlyFeeStore();

  const handleGenerate = async () => {
    if (!date) {
      toast.error("Please select a date");
      return;
    }

    const month = format(date, "MMMM");

    await generateMonthlyFee({
      month,
    });

    if (useMonthlyFeeStore.getState().isSuccess) {
      toast.success("Monthly fees generated successfully");

      setDate(undefined);
      setOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">
            Monthly Fees
          </h1>

          <p className="mt-1 text-sm text-neutral-400">
            Generate monthly fees for gym members.
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 text-white hover:bg-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Generate Monthly Fee
            </Button>
          </DialogTrigger>

          <DialogContent className="border-neutral-800 bg-black text-white sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-lg text-white">
                Generate Monthly Fee
              </DialogTitle>

              <DialogDescription className="text-neutral-400">
                Generate monthly fees for all members.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">
                  Select Date
                </label>

                {/* Halkan waxaan ku beddelnay badankii Popover-ka ahaa koodkii DatePickerDemo */}
                <DatePickerDemo date={date} setDate={setDate} />
              </div>

              {date && (
                <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-3">
                  <p className="text-xs text-neutral-500">
                    Selected Month
                  </p>

                  <p className="mt-1 text-sm font-medium text-white">
                    {format(date, "MMMM")}
                  </p>
                </div>
              )}

              {isError && (
                <p className="text-sm text-red-400">
                  {errorMsg}
                </p>
              )}

              <Button
                onClick={handleGenerate}
                disabled={isLoading || !date}
                className="w-full bg-blue-600 text-white hover:bg-blue-700"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate Fees"
                )}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default GenerateMonthlyFee;
