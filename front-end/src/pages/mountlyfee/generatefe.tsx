import { useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMonthlyFeeStore } from "@/store/mpuntlyfee";

const GenerateMonthlyFee = () => {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState("");
  const { generateMonthlyFee, isLoading, isError, errorMsg } =
    useMonthlyFeeStore();

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handleGenerate = async () => {
    if (!month) {
      toast.error("Please select a month");
      return;
    }

    await generateMonthlyFee({
      month,
    });

    if (useMonthlyFeeStore.getState().isSuccess) {
      toast.success("Monthly fees generated successfully");
      setMonth("");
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
              <Plus className="mr-2 h-4 w-4" /> Generate Monthly Fee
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
                  Select Month
                </label>
                <Select value={month} onValueChange={setMonth}>
                  <SelectTrigger className="h-10 border-neutral-800 bg-black text-white">
                    <SelectValue placeholder="Select month" />
                  </SelectTrigger>
                  <SelectContent className="border-neutral-800 bg-black text-white">
                    {months.map((month) => (
                      <SelectItem
                        key={month}
                        value={month}
                        className="text-white focus:bg-blue-600 focus:text-white"
                      >
                        {month}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {isError && (
                <p className="text-sm text-red-400">
                  {errorMsg}
                </                p>
              )}

              <Button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full bg-blue-600 text-white hover:bg-blue-700"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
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
