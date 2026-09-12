import {
  Users,
  UserRound,
  Dumbbell,
  CreditCard,
  TrendingUp,
  UserPlus,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { useMemberStore } from "@/store/member_store";
import { useTrainerStore } from "@/store/treainer";
import { useMonthlyFeeStore } from "@/store/mpuntlyfee";

const Reports = () => {
  const navigate = useNavigate();

  const { members, getMembers } = useMemberStore();

  const { trainers, ListTrainers } = useTrainerStore();

  const { monthlyFees, getMonthlyFees } = useMonthlyFeeStore();

  useEffect(() => {
    getMembers();
    ListTrainers();
    getMonthlyFees();
  }, []);

  const totalRevenue =
    monthlyFees?.reduce(
      (total: number, payment: any) =>
        total + Number(payment.paid_amount || 0),
      0
    ) || 0;

  const recentMembers = [...(members || [])]
    .sort(
      (a: any, b: any) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    )
    .slice(0, 5);

  const recentPayments = [...(monthlyFees || [])]
    .sort(
      (a: any, b: any) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    )
    .slice(0, 5);

  const stats = [
    {
      title: "Total Members",
      value: members?.length || 0,
      icon: Users,
    },
    {
      title: "Total Trainers",
      value: trainers?.length || 0,
      icon: UserRound,
    },
    {
      title: "Total Classes",
      value: 0,
      icon: Dumbbell,
    },
    {
      title: "Monthly Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: CreditCard,
    },
  ];

  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Reports
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Welcome back to GYMPRO management system
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950 px-4 py-2">
            <CalendarDays className="h-4 w-4 text-blue-500" />

            <span className="text-sm text-slate-300">
              {new Date().toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card
                key={stat.title}
                className="rounded-xl border border-white/10 bg-slate-900"
              >
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm text-slate-400">
                        {stat.title}
                      </p>

                      <h2 className="mt-2 text-2xl font-bold text-white">
                        {stat.value}
                      </h2>

                      <div className="mt-2 flex items-center gap-1 text-xs text-green-400">
                        <TrendingUp className="h-3 w-3" />
                        <span>Live data</span>

                        <span className="text-slate-500">
                          from system
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-blue-600/10 p-3">
                      <Icon className="h-6 w-6 text-blue-500" />
                    </div>

                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Revenue + Quick Actions */}
        <div className="mt-6 grid gap-6 xl:grid-cols-3">

          {/* Revenue */}
          <Card className="rounded-xl border border-white/10 bg-slate-900 xl:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">

                <div>
                  <CardTitle className="text-white">
                    Revenue Overview
                  </CardTitle>

                  <p className="mt-1 text-sm text-slate-400">
                    Monthly revenue performance
                  </p>
                </div>

                <Badge className="bg-blue-600 hover:bg-blue-600">
                  This Year
                </Badge>

              </div>
            </CardHeader>

            <CardContent>
              <div className="flex h-64 items-end gap-4 border-b border-white/10 px-2 pb-2">
                {[
                  35,
                  50,
                  42,
                  68,
                  55,
                  75,
                  62,
                  82,
                  70,
                  88,
                  76,
                  94,
                ].map((height, index) => (
                  <div
                    key={index}
                    className="group flex h-full flex-1 items-end"
                  >
                    <div
                      style={{
                        height: `${height}%`,
                      }}
                      className="w-full rounded-t-md bg-blue-600 transition-all group-hover:bg-blue-500"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-6 gap-2 text-center text-xs text-slate-500 sm:grid-cols-12">
                {[
                  "Jan",
                  "Feb",
                  "Mar",
                  "Apr",
                  "May",
                  "Jun",
                  "Jul",
                  "Aug",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Dec",
                ].map((month) => (
                  <span key={month}>{month}</span>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="rounded-xl border border-white/10 bg-slate-900">
            <CardHeader>
              <CardTitle className="text-white">
                Quick Actions
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">

              {/* Add Member */}
              <button
                type="button"
                onClick={() =>
                  navigate("/dashboard/Createmember")
                }
                className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-black p-4 text-left transition hover:border-blue-600"
              >
                <div className="flex items-center gap-3">

                  <div className="rounded-lg bg-blue-600/10 p-2">
                    <UserPlus className="h-5 w-5 text-blue-500" />
                  </div>

                  <div>
                    <p className="font-medium text-white">
                      Add Member
                    </p>

                    <p className="text-xs text-slate-500">
                      Register new member
                    </p>
                  </div>

                </div>

                <ArrowUpRight className="h-4 w-4 text-slate-500" />
              </button>

              {/* Accept Payment */}
              <button
                type="button"
                onClick={() =>
                  navigate("/dashboard/AcceptPayment")
                }
                className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-black p-4 text-left transition hover:border-green-600"
              >
                <div className="flex items-center gap-3">

                  <div className="rounded-lg bg-green-600/10 p-2">
                    <CreditCard className="h-5 w-5 text-green-500" />
                  </div>

                  <div>
                    <p className="font-medium text-white">
                      Accept Payment
                    </p>

                    <p className="text-xs text-slate-500">
                      Record member payment
                    </p>
                  </div>

                </div>

                <ArrowUpRight className="h-4 w-4 text-slate-500" />
              </button>

              {/* Create Class */}
              <button
                type="button"
                onClick={() =>
                  navigate("/dashboard/CreateClass")
                }
                className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-black p-4 text-left transition hover:border-purple-600"
              >
                <div className="flex items-center gap-3">

                  <div className="rounded-lg bg-purple-600/10 p-2">
                    <Dumbbell className="h-5 w-5 text-purple-500" />
                  </div>

                  <div>
                    <p className="font-medium text-white">
                      Create Class
                    </p>

                    <p className="text-xs text-slate-500">
                      Add a new gym class
                    </p>
                  </div>

                </div>

                <ArrowUpRight className="h-4 w-4 text-slate-500" />
              </button>

            </CardContent>
          </Card>
        </div>

        {/* Tables */}
        <div className="mt-6 grid gap-6 xl:grid-cols-2">

          {/* Recent Members */}
          <Card className="rounded-xl border border-white/10 bg-slate-900">
            <CardHeader>
              <div className="flex items-center justify-between">

                <CardTitle className="text-white">
                  Recent Members
                </CardTitle>

                <button
                  onClick={() =>
                    navigate("/dashboard/members")
                  }
                  className="text-xs text-blue-500 hover:underline"
                >
                  View all
                </button>

              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">

                {recentMembers.length > 0 ? (
                  recentMembers.map((member: any) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between border-b border-white/10 pb-4 last:border-0 last:pb-0"
                    >

                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600/10">
                          <Users className="h-5 w-5 text-blue-500" />
                        </div>

                        <div>
                          <p className="text-sm font-medium text-white">
                            {member.full_name}
                          </p>

                          <p className="text-xs text-slate-500">
                            {member.phone_number}
                          </p>
                        </div>

                      </div>

                      <div className="text-right">

                        <p className="text-xs text-slate-400">
                          {member.member_plan?.name || "No Plan"}
                        </p>

                        <Badge
                          className={
                            member.status === "active"
                              ? "mt-1 bg-green-600 hover:bg-green-600"
                              : "mt-1 bg-red-600 hover:bg-red-600"
                          }
                        >
                          {member.status || "inactive"}
                        </Badge>

                      </div>

                    </div>
                  ))
                ) : (
                  <p className="py-5 text-center text-sm text-slate-500">
                    No members found
                  </p>
                )}

              </div>
            </CardContent>
          </Card>

          {/* Recent Payments */}
          <Card className="rounded-xl border border-white/10 bg-slate-900">
            <CardHeader>
              <div className="flex items-center justify-between">

                <CardTitle className="text-white">
                  Recent Payments
                </CardTitle>

                <button
                  onClick={() =>
                    navigate("/dashboard/AcceptPayment")
                  }
                  className="text-xs text-blue-500 hover:underline"
                >
                  View all
                </button>

              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">

                {recentPayments.length > 0 ? (
                  recentPayments.map((payment: any) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between border-b border-white/10 pb-4 last:border-0 last:pb-0"
                    >

                      <div className="flex items-center gap-3">

                        <div className="rounded-lg bg-green-600/10 p-2">
                          <CreditCard className="h-5 w-5 text-green-500" />
                        </div>

                        <div>
                          <p className="text-sm font-medium text-white">
                            {payment.member?.full_name ||
                              "Unknown Member"}
                          </p>

                          <p className="text-xs text-slate-500">
                            {payment.month ||
                              "Current Month"}
                          </p>
                        </div>

                      </div>

                      <div className="text-right">

                        <p className="font-semibold text-white">
                          $
                          {Number(
                            payment.paid_amount || 0
                          ).toLocaleString()}
                        </p>

                        <Badge
                          className={
                            payment.is_paid
                              ? "mt-1 bg-green-600 hover:bg-green-600"
                              : "mt-1 bg-yellow-600 hover:bg-yellow-600"
                          }
                        >
                          {payment.is_paid
                            ? "Paid"
                            : "Pending"}
                        </Badge>

                      </div>

                    </div>
                  ))
                ) : (
                  <p className="py-5 text-center text-sm text-slate-500">
                    No payments found
                  </p>
                )}

              </div>
            </CardContent>
          </Card>

        </div>

      </div>
    </div>
  );
};

export default Reports;