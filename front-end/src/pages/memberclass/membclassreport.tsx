import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Dumbbell,
  Filter,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
  UserRound,
  X,
} from "lucide-react";
import { useMemberClassStore } from "@/store/memberclass";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Membclassreport = () => {
  const {
    report,
    reportTotal,
    reportPage,
    reportPageSize,
    getMemberClassReport,
    isLoading,
  } = useMemberClassStore();

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");
  const [status, setStatus] = useState("");
  const [isActive, setIsActive] = useState("");
  const [trainerId, setTrainerId] = useState("");
  const [page, setPage] = useState(1);

  const loadReport = async (currentPage = page) => {
    await getMemberClassReport({
      full_name: search || undefined,
      gender: gender || undefined,
      status: status || undefined,
      trainer_id: trainerId
        ? Number(trainerId)
        : undefined,
      is_active:
        isActive === ""
          ? undefined
          : isActive === "true",
      page: currentPage,
      page_size: 10,
    });
  };

  useEffect(() => {
    loadReport(1);
  }, []);

  const activeCount = useMemo(
    () =>
      report.filter(
        (item) => item.is_active === true
      ).length,
    [report]
  );

  const inactiveCount = useMemo(
    () =>
      report.filter(
        (item) => item.is_active === false
      ).length,
    [report]
  );

  const trainers = useMemo(() => {
    const trainerMap = new Map<
      number,
      {
        id: number;
        fullname: string;
      }
    >();

    report.forEach((item) => {
      const trainer =
        item.classshift?.trainer;

      if (trainer) {
        trainerMap.set(trainer.id, {
          id: trainer.id,
          fullname: trainer.fullname,
        });
      }
    });

    return Array.from(trainerMap.values());
  }, [report]);

  const classes = useMemo(() => {
    const classMap = new Map<
      number,
      {
        id: number;
        name: string;
      }
    >();

    report.forEach((item) => {
      const classShift = item.classshift;

      if (classShift) {
        classMap.set(classShift.id, {
          id: classShift.id,
          name: classShift.name,
        });
      }
    });

    return Array.from(classMap.values());
  }, [report]);

  const genderStats = useMemo(() => {
    const male = report.filter(
      (item) =>
        item.member?.gender?.toLowerCase() ===
        "male"
    ).length;

    const female = report.filter(
      (item) =>
        item.member?.gender?.toLowerCase() ===
        "female"
    ).length;

    return {
      male,
      female,
    };
  }, [report]);

  const classStats = useMemo(() => {
    const stats = new Map<string, number>();

    report.forEach((item) => {
      const name =
        item.classshift?.name || "Unknown";

      stats.set(
        name,
        (stats.get(name) || 0) + 1
      );
    });

    return Array.from(stats.entries()).map(
      ([name, count]) => ({
        name,
        count,
      })
    );
  }, [report]);

  const trainerStats = useMemo(() => {
    const stats = new Map<string, number>();

    report.forEach((item) => {
      const name =
        item.classshift?.trainer?.fullname ||
        "Unknown";

      stats.set(
        name,
        (stats.get(name) || 0) + 1
      );
    });

    return Array.from(stats.entries()).map(
      ([name, count]) => ({
        name,
        count,
      })
    );
  }, [report]);

  const totalPages = Math.ceil(
    reportTotal / reportPageSize
  );

  const handleSearch = async () => {
    setPage(1);
    await loadReport(1);
  };

  const handleReset = async () => {
    setSearch("");
    setGender("");
    setStatus("");
    setIsActive("");
    setTrainerId("");
    setPage(1);

    await getMemberClassReport({
      page: 1,
      page_size: 10,
    });
  };

  const handleRefresh = async () => {
    await loadReport(page);
  };

  const handlePrevious = async () => {
    if (page <= 1) return;

    const nextPage = page - 1;
    setPage(nextPage);
    await loadReport(nextPage);
  };

  const handleNext = async () => {
    if (page >= totalPages) return;

    const nextPage = page + 1;
    setPage(nextPage);
    await loadReport(nextPage);
  };

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-white">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-600/10 p-3">
                <Dumbbell className="h-7 w-7 text-blue-500" />
              </div>

              <div>
                <h1 className="text-2xl font-bold">
                  Member Class Report
                </h1>

                <p className="text-sm text-neutral-400">
                  Complete overview of member class
                  assignments
                </p>
              </div>
            </div>
          </div>

          <Button
            onClick={handleRefresh}
            variant="outline"
            disabled={isLoading}
            className="border-neutral-800 bg-neutral-900 text-white hover:bg-neutral-800"
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${
                isLoading ? "animate-spin" : ""
              }`}
            />
            Refresh
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-400">
                    Total Assignments
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    {reportTotal}
                  </h2>
                </div>

                <div className="rounded-xl bg-blue-500/10 p-3">
                  <Users className="h-6 w-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-400">
                    Active
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-green-500">
                    {activeCount}
                  </h2>
                </div>

                <div className="rounded-xl bg-green-500/10 p-3">
                  <Activity className="h-6 w-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-400">
                    Inactive
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-red-500">
                    {inactiveCount}
                  </h2>
                </div>

                <div className="rounded-xl bg-red-500/10 p-3">
                  <ShieldCheck className="h-6 w-6 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-neutral-400">
                    Trainers
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    {trainers.length}
                  </h2>
                </div>

                <div className="rounded-xl bg-purple-500/10 p-3">
                  <UserRound className="h-6 w-6 text-purple-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-neutral-800 bg-neutral-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-blue-500" />
              Report Filters
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />

                <Input
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                  placeholder="Search member..."
                  className="border-neutral-800 bg-neutral-950 pl-10 text-white"
                />
              </div>

              <Select
                value={gender}
                onValueChange={setGender}
              >
                <SelectTrigger className="border-neutral-800 bg-neutral-950 text-white">
                  <SelectValue placeholder="Gender" />
                </SelectTrigger>

                <SelectContent className="border-neutral-800 bg-neutral-900 text-white">
                  <SelectItem value="male">
                    Male
                  </SelectItem>

                  <SelectItem value="female">
                    Female
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={trainerId}
                onValueChange={setTrainerId}
              >
                <SelectTrigger className="border-neutral-800 bg-neutral-950 text-white">
                  <SelectValue placeholder="Trainer" />
                </SelectTrigger>

                <SelectContent className="border-neutral-800 bg-neutral-900 text-white">
                  {trainers.map((trainer) => (
                    <SelectItem
                      key={trainer.id}
                      value={String(trainer.id)}
                    >
                      {trainer.fullname}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={isActive}
                onValueChange={setIsActive}
              >
                <SelectTrigger className="border-neutral-800 bg-neutral-950 text-white">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>

                <SelectContent className="border-neutral-800 bg-neutral-900 text-white">
                  <SelectItem value="true">
                    Active
                  </SelectItem>

                  <SelectItem value="false">
                    Inactive
                  </SelectItem>
                </SelectContent>
              </Select>

              <div className="flex gap-2">
                <Button
                  onClick={handleSearch}
                  disabled={isLoading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  <Search className="mr-2 h-4 w-4" />
                  Filter
                </Button>

                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-neutral-800 bg-neutral-950 text-white hover:bg-neutral-800"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-neutral-800 bg-neutral-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Dumbbell className="h-5 w-5 text-blue-500" />
                Classes Overview
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              {classStats.length === 0 ? (
                <p className="text-sm text-neutral-500">
                  No class data available
                </p>
              ) : (
                classStats.map((item) => {
                  const percentage =
                    report.length > 0
                      ? (item.count /
                          report.length) *
                        100
                      : 0;

                  return (
                    <div key={item.name}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span>
                          {item.name}
                        </span>

                        <span className="text-neutral-400">
                          {item.count}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-neutral-800">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserRound className="h-5 w-5 text-purple-500" />
                Trainer Overview
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              {trainerStats.length === 0 ? (
                <p className="text-sm text-neutral-500">
                  No trainer data available
                </p>
              ) : (
                trainerStats.map((item) => {
                  const percentage =
                    report.length > 0
                      ? (item.count /
                          report.length) *
                        100
                      : 0;

                  return (
                    <div key={item.name}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span>
                          {item.name}
                        </span>

                        <span className="text-neutral-400">
                          {item.count}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-neutral-800">
                        <div
                          className="h-full rounded-full bg-purple-600"
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 text-blue-500" />

                <div>
                  <p className="text-sm text-neutral-400">
                    Classes
                  </p>

                  <p className="text-xl font-bold">
                    {classes.length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <UserRound className="h-5 w-5 text-purple-500" />

                <div>
                  <p className="text-sm text-neutral-400">
                    Male Members
                  </p>

                  <p className="text-xl font-bold">
                    {genderStats.male}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-neutral-800 bg-neutral-900">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-pink-500" />

                <div>
                  <p className="text-sm text-neutral-400">
                    Female Members
                  </p>

                  <p className="text-xl font-bold">
                    {genderStats.female}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="overflow-hidden border-neutral-800 bg-neutral-900">
          <CardHeader>
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <CardTitle>
                Member Class Assignments
              </CardTitle>

              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <Clock3 className="h-4 w-4" />
                {reportTotal} records
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-y border-neutral-800 bg-neutral-950">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-neutral-500">
                      Member
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-neutral-500">
                      Phone
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-neutral-500">
                      Class
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-neutral-500">
                      Trainer
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-neutral-500">
                      Schedule
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-neutral-500">
                      Gender
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-neutral-500">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {isLoading ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-12 text-center text-neutral-500"
                      >
                        Loading report...
                      </td>
                    </tr>
                  ) : report.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-12 text-center text-neutral-500"
                      >
                        No member class records found
                      </td>
                    </tr>
                  ) : (
                    report.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-neutral-800 transition hover:bg-neutral-800/40"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/10">
                              <UserRound className="h-4 w-4 text-blue-500" />
                            </div>

                            <div>
                              <p className="font-medium">
                                {item.member?.full_name ||
                                  "Unknown"}
                              </p>

                              <p className="text-xs text-neutral-500">
                                ID #{item.member_id}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-neutral-300">
                          {item.member?.phone_number ||
                            "-"}
                        </td>

                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium">
                              {item.classshift?.name ||
                                "-"}
                            </p>

                            <p className="text-xs text-neutral-500">
                              {item.classshift?.day ||
                                "-"}
                            </p>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <UserRound className="h-4 w-4 text-purple-500" />

                            <span className="text-sm">
                              {item.classshift?.trainer
                                ?.fullname || "-"}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-neutral-300">
                            <Clock3 className="h-4 w-4 text-blue-500" />

                            {item.classshift?.start_time ||
                              "-"}{" "}
                            -{" "}
                            {item.classshift?.end_time ||
                              "-"}
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <Badge
                            variant="outline"
                            className="border-neutral-700"
                          >
                            {item.member?.gender ||
                              "-"}
                          </Badge>
                        </td>

                        <td className="px-6 py-4">
                          {item.is_active ? (
                            <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/10">
                              Active
                            </Badge>
                          ) : (
                            <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/10">
                              Inactive
                            </Badge>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col justify-between gap-4 rounded-xl border border-neutral-800 bg-neutral-900 p-4 md:flex-row md:items-center">
          <p className="text-sm text-neutral-400">
            Page {reportPage} of{" "}
            {totalPages || 1}
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={
                page <= 1 || isLoading
              }
              className="border-neutral-800 bg-neutral-950 text-white hover:bg-neutral-800"
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Previous
            </Button>

            <div className="rounded-md border border-neutral-800 bg-neutral-950 px-4 py-2 text-sm">
              {reportPage}
            </div>

            <Button
              variant="outline"
              onClick={handleNext}
              disabled={
                page >= totalPages ||
                isLoading
              }
              className="border-neutral-800 bg-neutral-950 text-white hover:bg-neutral-800"
            >
              Next
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Membclassreport;