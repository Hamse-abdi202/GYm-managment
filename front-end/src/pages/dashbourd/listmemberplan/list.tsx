import React, { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ComponentHeader } from "@/component/utils/componentheader";
import { useNavigate } from "react-router-dom";
import { useMemberPlanStore } from "@/store/memberplanstore";
import {
  CreditCard,
  CheckCircle,
  XCircle,
  TrendingUp,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

const ListMemberPlan = () => {
  const {
    memberplans,
    ListMemberPlans,
  } = useMemberPlanStore();

  const navigate = useNavigate();

  useEffect(() => {
    ListMemberPlans();
  }, [ListMemberPlans]);

  // =========================
  // Member Plan Reports
  // =========================

  const totalPlans = memberplans.length;

  const activePlans = memberplans.filter(
    (plan) => plan.status === true
  ).length;

  const inactivePlans = memberplans.filter(
    (plan) => plan.status === false
  ).length;

  const totalPrice = memberplans.reduce(
    (total, plan) => total + Number(plan.price || 0),
    0
  );

  const averagePrice =
    totalPlans > 0
      ? totalPrice / totalPlans
      : 0;

  const highestPrice =
    totalPlans > 0
      ? Math.max(
          ...memberplans.map((plan) =>
            Number(plan.price || 0)
          )
        )
      : 0;

  const lowestPrice =
    totalPlans > 0
      ? Math.min(
          ...memberplans.map((plan) =>
            Number(plan.price || 0)
          )
        )
      : 0;

  const activeRate =
    totalPlans > 0
      ? Math.round((activePlans / totalPlans) * 100)
      : 0;

  // =========================
  // Report Cards
  // =========================

  const reports = [
    {
      title: "Total Plans",
      value: totalPlans,
      description: "All member plans",
      icon: CreditCard,
    },
    {
      title: "Active Plans",
      value: activePlans,
      description: "Currently active",
      icon: CheckCircle,
    },
    {
      title: "Inactive Plans",
      value: inactivePlans,
      description: "Currently inactive",
      icon: XCircle,
    },
    {
      title: "Average Price",
      value: `$${averagePrice.toFixed(2)}`,
      description: "Average plan price",
      icon: TrendingUp,
    },
    {
      title: "Highest Price",
      value: `$${highestPrice.toFixed(2)}`,
      description: "Most expensive plan",
      icon: ArrowUp,
    },
    {
      title: "Lowest Price",
      value: `$${lowestPrice.toFixed(2)}`,
      description: "Least expensive plan",
      icon: ArrowDown,
    },
  ];

  return (
    <div className="w-full space-y-6 p-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <ComponentHeader
          title="Member Plans Console"
          description="Manage your gym member plans"
        />

        <button
          onClick={() =>
            navigate("/dashboard/memberplans/create")
          }
          className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black shadow-sm transition hover:bg-neutral-200"
        >
          + Create Member Plan
        </button>
      </div>

      {/* Reports */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {reports.map((report) => {
          const Icon = report.icon;

          return (
            <div
              key={report.title}
              className="rounded-xl border border-neutral-800 bg-neutral-950 p-4"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-2">
                  <Icon className="h-5 w-5 text-white" />
                </div>

                <span className="text-xl font-bold text-white">
                  {report.value}
                </span>
              </div>

              <div className="mt-4">
                <p className="text-sm font-medium text-white">
                  {report.title}
                </p>

                <p className="mt-1 text-xs text-neutral-500">
                  {report.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Rate */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">
              Plan Active Rate
            </h3>

            <p className="mt-1 text-xs text-neutral-500">
              Percentage of plans currently active
            </p>
          </div>

          <span className="text-2xl font-bold text-white">
            {activeRate}%
          </span>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-neutral-800">
          <div
            className="h-full rounded-full bg-green-500 transition-all"
            style={{
              width: `${activeRate}%`,
            }}
          />
        </div>

        <div className="mt-2 flex justify-between text-xs text-neutral-500">
          <span>{activePlans} active</span>
          <span>{inactivePlans} inactive</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
        <Table>
          <TableCaption>
            A list of your gym member plans.
          </TableCaption>

          <TableHeader>
            <TableRow className="border-neutral-800 hover:bg-transparent">
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead>Updated At</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {memberplans.map((plan) => (
              <TableRow
                key={plan.id}
                className="border-neutral-800"
              >
                <TableCell className="font-medium">
                  {plan.id}
                </TableCell>

                <TableCell>
                  {plan.name}
                </TableCell>

                <TableCell>
                  ${Number(plan.price).toFixed(2)}
                </TableCell>

                <TableCell>
                  {plan.duration}
                </TableCell>

                <TableCell>
                  {plan.description}
                </TableCell>

                <TableCell>
                  <span
                    className={
                      plan.status
                        ? "rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400"
                        : "rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-400"
                    }
                  >
                    {plan.status
                      ? "Active"
                      : "Inactive"}
                  </span>
                </TableCell>

                <TableCell>
                  {new Date(
                    plan.created_at
                  ).toLocaleDateString()}
                </TableCell>

                <TableCell>
                  {new Date(
                    plan.updated_at
                  ).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ListMemberPlan;
