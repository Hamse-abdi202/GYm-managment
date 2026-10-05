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

  const {
    members,
    getMembers,
    expiremembship,
    ListExpireMemberships,
  } = useMemberStore();

  const { trainers, ListTrainers } = useTrainerStore();

  const { monthlyFees, getMonthlyFees } = useMonthlyFeeStore();

  useEffect(() => {
    getMembers();
    ListTrainers();
    getMonthlyFees();
    ListExpireMemberships();
  }, [
    getMembers,
    ListTrainers,
    getMonthlyFees,
    ListExpireMemberships,
  ]);

  const totalRevenue =
    monthlyFees?.reduce(
      (total, payment) =>
        total + Number(payment.paid_amount || 0),
      0
    ) || 0;

  const recentMembers = [...(members || [])]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    )
    .slice(0, 5);

  const recentPayments = [...(monthlyFees || [])]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
    )
    .slice(0, 5);

  const currentYear = new Date().getFullYear();

  const monthlyRevenue = Array.from(
    { length: 12 },
    (_, index) => {
      const total =
        monthlyFees?.reduce((sum, payment) => {
          const date = new Date(payment.created_at);

          if (
            date.getFullYear() === currentYear &&
            date.getMonth() === index
          ) {
            return sum + Number(payment.paid_amount || 0);
          }

          return sum;
        }, 0) || 0;

      return {
        month: new Date(
          currentYear,
          index,
          1
        ).toLocaleDateString("en-US", {
          month: "short",
        }),
        value: total,
      };
    }
  );

  const maxRevenue = Math.max(
    ...monthlyRevenue.map((item) => item.value),
    1
  );

  const stats = [
    {
      title: "Total Members",
      value: members?.length || 0,
      icon: Users,
      color: "blue",
    },
    {
      title: "Total Trainers",
      value: trainers?.length || 0,
      icon: UserRound,
      color: "violet",
    },
    {
      title: "Total Classes",
      value: 0,
      icon: Dumbbell,
      color: "emerald",
    },
    {
      title: "Monthly Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: CreditCard,
      color: "amber",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 p-4 text-white sm:p-6">
      <div className="mx-auto max-w-7xl space-y-6">

        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-blue-500">
              GYMPRO
            </p>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Overview of your gym activity and performance.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-slate-900 px-3 py-2">
            <CalendarDays className="h-4 w-4 text-blue-500" />

            <span className="text-sm text-slate-300">
              {new Date().toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card
                key={stat.title}
                className="border-white/10 bg-slate-900/70 shadow-none"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-slate-400">
                        {stat.title}
                      </p>

                      <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                        {stat.value}
                      </h2>

                      <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                        <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                        Live system data
                      </div>
                    </div>

                    <div className="rounded-lg border border-white/10 bg-slate-950 p-2.5">
                      <Icon className="h-5 w-5 text-blue-500" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-4 xl:grid-cols-3">

          <Card className="border-white/10 bg-slate-900/70 shadow-none xl:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base font-medium">
                    Revenue Overview
                  </CardTitle>

                  <p className="mt-1 text-xs text-slate-500">
                    Revenue collected during {currentYear}
                  </p>
                </div>

                <Badge
                  variant="secondary"
                  className="border border-white/10 bg-slate-950 text-slate-300"
                >
                  {currentYear}
                </Badge>
              </div>
            </CardHeader>

            <CardContent>
              <div className="flex h-64 items-end gap-2 border-b border-white/10 px-1 sm:gap-3">
                {monthlyRevenue.map((item) => {
                  const height =
                    item.value > 0
                      ? Math.max(
                          (item.value / maxRevenue) * 100,
                          5
                        )
                      : 2;

                  return (
                    <div
                      key={item.month}
                      className="group flex h-full flex-1 items-end"
                    >
                      <div className="flex h-full w-full items-end">
                        <div
                          className="w-full rounded-t-sm bg-blue-600/80 transition-all group-hover:bg-blue-500"
                          style={{
                            height: `${height}%`,
                          }}
                          title={`${item.month}: $${item.value.toLocaleString()}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 grid grid-cols-6 gap-2 text-center text-[11px] text-slate-600 sm:grid-cols-12">
                {monthlyRevenue.map((item) => (
                  <span key={item.month}>
                    {item.month}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-slate-900/70 shadow-none">
            <CardHeader>
              <CardTitle className="text-base font-medium">
                Quick Actions
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <button
                type="button"
                onClick={() =>
                  navigate("/dashboard/Createmember")
                }
                className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-slate-950 p-3.5 text-left transition hover:border-blue-500/50 hover:bg-blue-500/5"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-500/10 p-2">
                    <UserPlus className="h-4 w-4 text-blue-500" />
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      Add Member
                    </p>

                    <p className="text-xs text-slate-500">
                      Register new member
                    </p>
                  </div>
                </div>

                <ArrowUpRight className="h-4 w-4 text-slate-600" />
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate("/dashboard/AcceptPayment")
                }
                className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-slate-950 p-3.5 text-left transition hover:border-emerald-500/50 hover:bg-emerald-500/5"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-emerald-500/10 p-2">
                    <CreditCard className="h-4 w-4 text-emerald-500" />
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      Accept Payment
                    </p>

                    <p className="text-xs text-slate-500">
                      Record member payment
                    </p>
                  </div>
                </div>

                <ArrowUpRight className="h-4 w-4 text-slate-600" />
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate("/dashboard/CreateClass")
                }
                className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-slate-950 p-3.5 text-left transition hover:border-violet-500/50 hover:bg-violet-500/5"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-violet-500/10 p-2">
                    <Dumbbell className="h-4 w-4 text-violet-500" />
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      Create Class
                    </p>

                    <p className="text-xs text-slate-500">
                      Add a new gym class
                    </p>
                  </div>
                </div>

                <ArrowUpRight className="h-4 w-4 text-slate-600" />
              </button>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">

          <Card className="border-white/10 bg-slate-900/70 shadow-none">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-medium">
                    Recent Members
                  </CardTitle>

                  <p className="mt-1 text-xs text-slate-500">
                    Recently registered members
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate("/dashboard/members")
                  }
                  className="text-xs text-blue-500 hover:text-blue-400"
                >
                  View all
                </button>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-1">
                {recentMembers.length > 0 ? (
                  recentMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between rounded-lg p-3 transition hover:bg-slate-950"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/10">
                          <Users className="h-4 w-4 text-blue-500" />
                        </div>

                        <div>
                          <p className="text-sm font-medium">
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
                              ? "mt-1 bg-emerald-600 text-white hover:bg-emerald-600"
                              : "mt-1 bg-red-600 text-white hover:bg-red-600"
                          }
                        >
                          {member.status}
                        </Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="py-8 text-center text-sm text-slate-500">
                    No members found
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-slate-900/70 shadow-none">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-medium">
                    Recent Payments
                  </CardTitle>

                  <p className="mt-1 text-xs text-slate-500">
                    Latest membership payments
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate("/dashboard/AcceptPayment")
                  }
                  className="text-xs text-blue-500 hover:text-blue-400"
                >
                  View all
                </button>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-1">
                {recentPayments.length > 0 ? (
                  recentPayments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between rounded-lg p-3 transition hover:bg-slate-950"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-emerald-500/10 p-2">
                          <CreditCard className="h-4 w-4 text-emerald-500" />
                        </div>

                        <div>
                          <p className="text-sm font-medium">
                            {payment.member?.full_name ||
                              "Unknown Member"}
                          </p>

                          <p className="text-xs text-slate-500">
                            {payment.month || "Current Month"}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-semibold">
                          $
                          {Number(
                            payment.paid_amount || 0
                          ).toLocaleString()}
                        </p>

                        <Badge
                          className={
                            payment.is_paid
                              ? "mt-1 bg-emerald-600 text-white hover:bg-emerald-600"
                              : "mt-1 bg-yellow-600 text-white hover:bg-yellow-600"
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
                  <p className="py-8 text-center text-sm text-slate-500">
                    No payments found
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-white/10 bg-slate-900/70 shadow-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-medium">
                  Expiring Memberships
                </CardTitle>

                <p className="mt-1 text-xs text-slate-500">
                  Members whose memberships expire soon
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/dashboard/Expirememberships"
                  )
                }
                className="text-xs text-blue-500 hover:text-blue-400"
              >
              </button>
            </div>
          </CardHeader>

          <CardContent>
            {expiremembship.length > 0 ? (
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {expiremembship
                  .slice(0, 6)
                  .map((member)=> (
                    <div
                      key={member.id}
                      className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-950 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/10">
                          <CalendarDays className="h-4 w-4 text-amber-500" />
                        </div>

                        <div>
                          <p className="text-sm font-medium">
                            {member.full_name}
                          </p>

                          <p className="mt-0.5 text-xs text-slate-500">
                            {member.member_plan?.name ||
                              "No Plan"}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-slate-500">
                          Expires
                        </p>

                        <p className="mt-1 text-xs font-medium text-amber-400">
                          {member.membership_end_date
                            ? new Date(
                                member.membership_end_date
                              ).toLocaleDateString()
                            : "N/A"}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="rounded-full bg-emerald-500/10 p-3">
                  <CalendarDays className="h-5 w-5 text-emerald-500" />
                </div>

                <p className="mt-3 text-sm font-medium">
                  No expiring memberships
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  All memberships are currently in good standing.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;