import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { CreditCard, Loader2 } from "lucide-react";

import { useMonthlyFeeStore } from "@/store/mpuntlyfee";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const AcceptPayment = () => {
  const navigate = useNavigate();

  const {
    monthlyFees,
    acceptPayment,
    isLoading,
    isError,
    errorMsg,
  } = useMonthlyFeeStore();

  const [monthlyFeeId, setMonthlyFeeId] = useState("");
  const [paidAmount, setPaidAmount] = useState("");
  const [discountAmount, setDiscountAmount] = useState("");

  const unpaidFees = monthlyFees.filter((fee) => !fee.is_paid);

  const selectedFee = monthlyFees.find(
    (fee) => fee.id === Number(monthlyFeeId)
  );

  const handlePayment = async () => {
    if (!monthlyFeeId) {
      toast.error("Please select a monthly fee");
      return;
    }

    if (!paidAmount || Number(paidAmount) <= 0) {
      toast.error("Please enter a valid paid amount");
      return;
    }

    const paid = Number(paidAmount);
    const discount = Number(discountAmount || 0);

    if (discount < 0) {
      toast.error("Discount cannot be negative");
      return;
    }

    if (
      selectedFee &&
      paid + discount > selectedFee.remaining_balance
    ) {
      toast.error(
        "Payment and discount cannot be greater than remaining balance"
      );
      return;
    }

    await acceptPayment({
      monthly_fee_id: Number(monthlyFeeId),
      paid_amount: paid,
      discount_amount: discount,
    });

    if (useMonthlyFeeStore.getState().isSuccess) {
      toast.success("Payment accepted successfully");

      setMonthlyFeeId("");
      setPaidAmount("");
      setDiscountAmount("");

      navigate("/dashboard/MonthlyFee");
    }
  };

  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <div className="mx-auto max-w-xl">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">
            Accept Payment
          </h1>

          <p className="mt-1 text-sm text-neutral-400">
            Accept payment for a member monthly fee
          </p>
        </div>

        <div className="space-y-5 rounded-xl border border-neutral-800 bg-black p-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">
              Search Member
            </label>

            <Combobox
              items={unpaidFees}
              value={selectedFee}
              onValueChange={(fee) => {
                setMonthlyFeeId(fee ? String(fee.id) : "");
              }}
              itemToStringLabel={(fee) =>
                fee?.member?.full_name ?? ""
              }
            >
              <ComboboxInput
                placeholder="Search member by name..."
                className="h-10 border-neutral-800 bg-neutral-950 text-white placeholder:text-neutral-600"
              />

              <ComboboxContent className="border-neutral-800 bg-black text-white">
                <ComboboxEmpty className="text-neutral-400">
                  No unpaid monthly fee found.
                </ComboboxEmpty>

                <ComboboxList>
                  {(fee) => (
                    <ComboboxItem
                      key={fee.id}
                      value={fee}
                      className="text-white focus:bg-blue-600 focus:text-white"
                    >
                      <div className="flex w-full flex-col">
                        <span className="font-medium">
                          {fee.member?.full_name}
                        </span>

                        <span className="text-xs text-neutral-400">
                          {fee.member?.phone_number ?? "No phone"} ·{" "}
                          {fee.member?.email ?? "No email"}
                        </span>

                        <span className="text-xs text-neutral-500">
                          {fee.month} · Remaining: $
                          {fee.remaining_balance.toFixed(2)}
                        </span>
                      </div>
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </div>

          {selectedFee && (
            <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-4">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <p className="text-xs text-neutral-500">
                    Member
                  </p>

                  <p className="mt-1 font-medium text-white">
                    {selectedFee.member?.full_name}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Month
                  </p>

                  <p className="mt-1 font-medium text-white">
                    {selectedFee.month}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Total Amount
                  </p>

                  <p className="mt-1 font-medium text-white">
                    ${selectedFee.amount.toFixed(2)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-neutral-500">
                    Remaining
                  </p>

                  <p className="mt-1 font-semibold text-red-400">
                    ${selectedFee.remaining_balance.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">
              Paid Amount
            </label>

            <Input
              type="number"
              min="0"
              step="0.01"
              value={paidAmount}
              onChange={(e) => setPaidAmount(e.target.value)}
              placeholder="Enter paid amount"
              className="h-10 border-neutral-800 bg-neutral-950 text-white placeholder:text-neutral-600"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">
              Discount Amount
            </label>

            <Input
              type="number"
              min="0"
              step="0.01"
              value={discountAmount}
              onChange={(e) => setDiscountAmount(e.target.value)}
              placeholder="Enter discount amount"
              className="h-10 border-neutral-800 bg-neutral-950 text-white placeholder:text-neutral-600"
            />
          </div>

          {isError && (
            <p className="text-sm text-red-400">
              {errorMsg}
            </p>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                navigate("/dashboard/MonthlyFee")
              }
              className="flex-1 border-neutral-800 bg-transparent text-white hover:bg-neutral-900 hover:text-white"
            >
              Cancel
            </Button>

            <Button
              onClick={handlePayment}
              disabled={isLoading}
              className="flex-1 bg-green-600 text-white hover:bg-green-700"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="mr-2 h-4 w-4" />
                  Accept Payment
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcceptPayment;