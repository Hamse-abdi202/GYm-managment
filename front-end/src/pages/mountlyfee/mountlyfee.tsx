import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, Loader2, Plus } from "lucide-react";
import { CiSearch } from "react-icons/ci";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { useMonthlyFeeStore } from "@/store/mpuntlyfee";
import MountlyfeeFilter from "./filtermounltyfe";

const MonthlyFee = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const {
    monthlyFees,
    isLoading,
    isError,
    errorMsg,
    getMonthlyFees,
    mountlyfeefilrter,
    Filters,
  } = useMonthlyFeeStore();

  const columns = [
    "Member",
    "Month",
    "Amount",
    "Paid",
    "Discount",
    "Remaining",
    "Status",
  ];

  useEffect(() => {
    getMonthlyFees();
  }, [getMonthlyFees]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);

    Filters({
      ...mountlyfeefilrter,
      full_name: value,
      page: 1,
    });
  };

  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Monthly Fees
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            List of member monthly fees
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => navigate("/dashboard/GenerateMonthlyFee")}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            Generate Monthly Fee
          </Button>

          <Button
            onClick={() => navigate("/dashboard/AcceptPayment")}
            className="bg-green-600 text-white hover:bg-green-700"
          >
            <CreditCard className="mr-2 h-4 w-4" />
            Accept Payment
          </Button>
        </div>
      </div>

      {/* Sifeeynta iyo raadinta oo midigta loo raray */}
      <div className="mb-6 flex justify-end gap-2">
        <div className="flex h-9 w-full max-w-xs items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/50 px-3 transition focus-within:border-neutral-700">
          <CiSearch className="h-4 w-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={handleSearchChange}
            className="w-full bg-transparent text-xs text-white placeholder:text-neutral-500 focus:outline-none"
          />
        </div>
        <MountlyfeeFilter/>
      </div>

      <div className="overflow-hidden rounded-xl border border-neutral-800 bg-black">
        {isLoading ? (
          <div className="flex min-h-[300px] items-center justify-center text-sm text-neutral-400">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Loading...
          </div>
        ) : isError ? (
          <div className="flex min-h-[300px] items-center justify-center text-sm text-red-400">
            {errorMsg}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-neutral-800 hover:bg-transparent">
                {columns.map((column) => (
                  <TableHead key={column} className="h-12 text-neutral-400">
                    {column}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>

            <TableBody>
              {monthlyFees.length === 0 ? (
                <TableRow className="border-neutral-800">
                  <TableCell
                    colSpan={columns.length}
                    className="h-32 text-center text-neutral-500"
                  >
                    No monthly fees found
                  </TableCell>
                </TableRow>
              ) : (
                monthlyFees.map((fee) => (
                  <TableRow
                    key={fee.id}
                    className="border-neutral-800 transition-colors hover:bg-neutral-900"
                  >
                    <TableCell>
                      <div>
                        <p className="font-medium text-white">
                          {fee.member?.full_name}
                        </p>
                        <p className="mt-1 text-xs text-neutral-500">
                          {fee.member?.phone_number}
                        </p>
                      </div>
                    </TableCell>

                    <TableCell className="text-neutral-300">
                      {fee.month}
                    </TableCell>

                    <TableCell className="font-medium text-white">
                      ${fee.amount.toFixed(2)}
                    </TableCell>

                    <TableCell className="font-medium text-green-400">
                      ${fee.paid_amount.toFixed(2)}
                    </TableCell>

                    <TableCell className="font-medium text-yellow-400">
                      ${fee.discount_amount.toFixed(2)}
                    </TableCell>

                    <TableCell className="font-medium text-red-400">
                      ${fee.remaining_balance.toFixed(2)}
                    </TableCell>

                    <TableCell>
                      {fee.is_paid ? (
                        <Badge className="border-0 bg-green-600/15 text-green-400 hover:bg-green-600/15">
                          Paid
                        </Badge>
                      ) : (
                        <Badge className="border-0 bg-red-600/15 text-red-400 hover:bg-red-600/15">
                          Unpaid
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default MonthlyFee;
