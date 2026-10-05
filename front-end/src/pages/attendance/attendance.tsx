"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  LogIn,
  LogOut,
  MoreHorizontal,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import { useAttendanceStore } from "@/store/attendance";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import Membersselect from "../members/membersselext";
import Classselect from "../class/classselect";

const AttendaceReport = () => {
  const {
    attendances,
    isListLoading,
    isLoading,
    errorMessage,
    listAttendance,
    getAttendanceByMember,
    getAttendanceByDate,
    createAttendance,
    checkoutAttendance,
    deleteAttendance,
  } = useAttendanceStore();

  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");
  const [openCheckIn, setOpenCheckIn] = useState(false);

  const [memberId, setMemberId] = useState("");
  const [classShiftId, setClassShiftId] = useState("");

  useEffect(() => {
    listAttendance();
  }, [listAttendance]);

  const handleSearch = async () => {
    const value = search.trim();

    if (!value) {
      await listAttendance();
      return;
    }

    const memberIdNumber = Number(value);

    if (!Number.isNaN(memberIdNumber) && memberIdNumber > 0) {
      await getAttendanceByMember(memberIdNumber);
      return;
    }

    toast.info("Search currently supports Member ID");
  };

  const handleDateChange = async (value: string) => {
    setDate(value);

    if (!value) {
      await listAttendance();
      return;
    }

    await getAttendanceByDate(value);
  };

  const clearFilters = async () => {
    setSearch("");
    setDate("");
    await listAttendance();
  };

  const handleCheckIn = async () => {
    if (!memberId || !classShiftId) {
      toast.error("Please select member and class");
      return;
    }

    const success = await createAttendance({
      member_id: Number(memberId),
      class_shift_id: Number(classShiftId),
      date: new Date().toISOString(),
      check_in: new Date().toISOString(),
    });

    if (success) {
      toast.success("Member checked in successfully");

      setOpenCheckIn(false);
      setMemberId("");
      setClassShiftId("");

      await listAttendance();
    }
  };

  const handleCheckout = async (id: number) => {
    const success = await checkoutAttendance(id);

    if (success) {
      toast.success("Member checked out successfully");
      await listAttendance();
    }
  };

  const handleDelete = async (id: number) => {
    const success = await deleteAttendance(id);

    if (success) {
      toast.success("Attendance deleted successfully");
      await listAttendance();
    }
  };

  const formatTime = (value?: string | null) => {
    if (!value) return "—";

    return new Date(value).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = (value?: string | null) => {
    if (!value) return "—";

    return new Date(value).toLocaleDateString([], {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-neutral-950 p-4 text-white sm:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-2xl font-bold">Attendance Report</h1>
            <p className="text-sm text-neutral-500">
              Track member attendance and check-in activity
            </p>
          </div>

          <Button
            onClick={() => setOpenCheckIn(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 sm:w-auto"
          >
            <LogIn className="mr-2 size-4" />
            Check In Member
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-500">
                    Attendance Records
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">
                    {attendances.length}
                  </h2>
                </div>

                <Users className="size-5 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-500">Checked In</p>
                  <h2 className="mt-2 text-2xl font-bold">
                    {
                      attendances.filter(
                        (item) => !item.check_out
                      ).length
                    }
                  </h2>
                </div>

                <LogIn className="size-5 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-500">Checked Out</p>
                  <h2 className="mt-2 text-2xl font-bold">
                    {
                      attendances.filter(
                        (item) => !!item.check_out
                      ).length
                    }
                  </h2>
                </div>

                <LogOut className="size-5 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-500">Still Inside</p>
                  <h2 className="mt-2 text-2xl font-bold">
                    {
                      attendances.filter(
                        (item) =>
                          item.check_in && !item.check_out
                      ).length
                    }
                  </h2>
                </div>

                <Clock className="size-5 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-neutral-800 bg-neutral-900">
          <CardContent className="p-4">
            <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto_auto]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />

                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                  placeholder="Search by member ID..."
                  className="border-neutral-800 bg-neutral-950 pl-9 text-white"
                />
              </div>

              <div className="relative">
                <CalendarDays className="absolute left-3 top-1/2 z-10 size-4 -translate-y-1/2 text-neutral-500" />

                <Input
                  type="date"
                  value={date}
                  onChange={(e) =>
                    handleDateChange(e.target.value)
                  }
                  className="border-neutral-800 bg-neutral-950 pl-9 text-white"
                />
              </div>

              <Button
                onClick={handleSearch}
                disabled={isListLoading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Search className="mr-2 size-4" />
                Search
              </Button>

              <Button
                variant="outline"
                onClick={clearFilters}
                className="border-neutral-700 bg-transparent text-neutral-300 hover:bg-neutral-800 hover:text-white"
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-neutral-800 bg-neutral-900">
          <CardHeader>
            <CardTitle className="text-base">
              Attendance Records
            </CardTitle>
          </CardHeader>

          <CardContent className="p-0">
            {isListLoading ? (
              <div className="flex h-60 items-center justify-center">
                <div className="size-7 animate-spin rounded-full border-2 border-neutral-700 border-t-blue-500" />
              </div>
            ) : errorMessage ? (
              <div className="flex h-60 items-center justify-center px-6 text-center text-sm text-red-400">
                {errorMessage}
              </div>
            ) : attendances.length === 0 ? (
              <div className="flex h-60 flex-col items-center justify-center">
                <Users className="mb-3 size-8 text-neutral-700" />

                <p className="text-sm text-neutral-500">
                  No attendance records found
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-sm">
                  <thead>
                    <tr className="border-b border-neutral-800 text-left text-neutral-500">
                      <th className="px-6 py-4 font-medium">
                        Member
                      </th>

                      <th className="px-6 py-4 font-medium">
                        Class
                      </th>

                      <th className="px-6 py-4 font-medium">
                        Date
                      </th>

                      <th className="px-6 py-4 font-medium">
                        Check In
                      </th>

                      <th className="px-6 py-4 font-medium">
                        Check Out
                      </th>

                      <th className="px-6 py-4 font-medium">
                        Status
                      </th>

                      <th className="px-6 py-4 text-right font-medium">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {attendances.map((item) => {
                      const isCheckedOut = !!item.check_out;

                      return (
                        <tr
                          key={item.id}
                          className="border-b border-neutral-800/70 hover:bg-neutral-800/30"
                        >
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-white">
                                {item.member?.full_name ||
                                  `Member #${item.member_id}`}
                              </p>

                              <p className="text-xs text-neutral-500">
                                {item.class_shift?.trainer
                                  ?.full_name
                                  ? `Trainer: ${item.class_shift.trainer.full_name}`
                                  : "No trainer"}
                              </p>
                            </div>
                          </td>

                          <td className="px-6 py-4 text-neutral-300">
                            {item.class_shift?.name || "—"}
                          </td>

                          <td className="px-6 py-4 text-neutral-400">
                            {formatDate(item.date)}
                          </td>

                          <td className="px-6 py-4 text-neutral-300">
                            {formatTime(item.check_in)}
                          </td>

                          <td className="px-6 py-4 text-neutral-300">
                            {formatTime(item.check_out)}
                          </td>

                          <td className="px-6 py-4">
                            {isCheckedOut ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400">
                                <CheckCircle2 className="size-3" />
                                Checked Out
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-400">
                                <Clock className="size-3" />
                                Inside
                              </span>
                            )}
                          </td>

                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              {!isCheckedOut && (
                                <Button
                                  size="sm"
                                  disabled={isLoading}
                                  onClick={() =>
                                    handleCheckout(item.id)
                                  }
                                  className="bg-blue-600 hover:bg-blue-700"
                                >
                                  <LogOut className="mr-1 size-3" />
                                  Check Out
                                </Button>
                              )}

                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="text-neutral-400 hover:bg-neutral-800 hover:text-white"
                                  >
                                    <MoreHorizontal className="size-4" />
                                  </Button>
                                </DropdownMenuTrigger>

                                <DropdownMenuContent
                                  align="end"
                                  className="border-neutral-800 bg-neutral-900 text-white"
                                >
                                  <DropdownMenuItem
                                    onClick={() =>
                                      handleDelete(item.id)
                                    }
                                    className="text-red-400 focus:bg-red-500/10 focus:text-red-400"
                                  >
                                    <Trash2 className="mr-2 size-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog
        open={openCheckIn}
        onOpenChange={setOpenCheckIn}
      >
        <DialogContent className="border-neutral-800 bg-neutral-900 text-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Check In Member</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            <div>
              <label className="mb-2 block text-sm text-neutral-400">
                Member
              </label>

              <Membersselect setMemberId={setMemberId} />
            </div>

            <div>
              <label className="mb-2 block text-sm text-neutral-400">
                Class Shift
              </label>

              <Classselect setClassShiftId={setClassShiftId} />
            </div>

            <Button
              onClick={handleCheckIn}
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              <Check className="mr-2 size-4" />

              {isLoading ? "Checking In..." : "Check In"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AttendaceReport;
