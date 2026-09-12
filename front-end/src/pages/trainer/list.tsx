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
import { useTrainerStore } from "@/store/treainer";
import { ComponentHeader } from "@/component/utils/componentheader";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserCheck,
  UserX,
  Award,
  Mail,
  Phone,
} from "lucide-react";

const ListTrainer = () => {
  const { trainers, ListTrainers } = useTrainerStore();
  const navigate = useNavigate();

  useEffect(() => {
    ListTrainers();
  }, [ListTrainers]);
  const totalTrainers = trainers.length;

  const activeTrainers = trainers.filter(
    (trainer) => trainer.status === true
  ).length;

  const inactiveTrainers = trainers.filter(
    (trainer) => trainer.status === false
  ).length;

  const trainersWithEmail = trainers.filter(
    (trainer) => trainer.email?.trim()
  ).length;

  const trainersWithPhone = trainers.filter(
    (trainer) => trainer.phonenumber?.trim()
  ).length;

  const specialties = trainers.filter(
    (trainer) => trainer.specialty?.trim()
  ).length;

  const activeRate =
    totalTrainers > 0
      ? Math.round((activeTrainers / totalTrainers) * 100)
      : 0;

  const reports = [
    {
      title: "Total Trainers",
      value: totalTrainers,
      description: "All gym trainers",
      icon: Users,
    },
    {
      title: "Active Trainers",
      value: activeTrainers,
      description: "Currently active",
      icon: UserCheck,
    },
    {
      title: "Inactive Trainers",
      value: inactiveTrainers,
      description: "Currently inactive",
      icon: UserX,
    },
    {
      title: "Specialties",
      value: specialties,
      description: "Trainers with specialty",
      icon: Award,
    },
    {
      title: "Email Available",
      value: trainersWithEmail,
      description: "Trainers with email",
      icon: Mail,
    },
    {
      title: "Phone Available",
      value: trainersWithPhone,
      description: "Trainers with phone",
      icon: Phone,
    },
  ];

  return (
    <div className="w-full space-y-6 p-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <ComponentHeader
          title="Trainers Console"
          description="Manage your gym trainers"
        />

        <button
          onClick={() => navigate("/dashboard/trainers/create")}
          className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black shadow-sm transition hover:bg-neutral-200"
        >
          + Create Trainer
        </button>
      </div>

      {/* Trainer Reports */}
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

                <span className="text-2xl font-bold text-white">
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
              Trainer Active Rate
            </h3>

            <p className="mt-1 text-xs text-neutral-500">
              Percentage of trainers currently active
            </p>
          </div>

          <span className="text-2xl font-bold text-white">
            {activeRate}%
          </span>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-neutral-800">
          <div
            className="h-full rounded-full bg-green-500 transition-all"
            style={{ width: `${activeRate}%` }}
          />
        </div>

        <div className="mt-2 flex justify-between text-xs text-neutral-500">
          <span>{activeTrainers} active</span>
          <span>{inactiveTrainers} inactive</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
        <Table>
          <TableCaption>
            A list of your gym trainers.
          </TableCaption>

          <TableHeader>
            <TableRow className="border-neutral-800 hover:bg-transparent">
              <TableHead>ID</TableHead>
              <TableHead>Full Name</TableHead>
              <TableHead>Phone Number</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Specialty</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead>Updated At</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {trainers.map((trainer) => (
              <TableRow
                key={trainer.id}
                className="border-neutral-800"
              >
                <TableCell className="font-medium">
                  {trainer.id}
                </TableCell>

                <TableCell>
                  {trainer.fullname}
                </TableCell>

                <TableCell>
                  {trainer.phonenumber}
                </TableCell>

                <TableCell>
                  {trainer.email}
                </TableCell>

                <TableCell>
                  {trainer.address}
                </TableCell>

                <TableCell>
                  {trainer.specialty}
                </TableCell>

                <TableCell>
                  <span
                    className={
                      trainer.status
                        ? "rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400"
                        : "rounded-full bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-400"
                    }
                  >
                    {trainer.status ? "Active" : "Inactive"}
                  </span>
                </TableCell>

                <TableCell>
                  {new Date(
                    trainer.created_at
                  ).toLocaleDateString()}
                </TableCell>

                <TableCell>
                  {new Date(
                    trainer.updated_at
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

export default ListTrainer;
