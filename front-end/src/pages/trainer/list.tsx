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
import dayjs from "dayjs";
import Trainerpopover from "@/component/utils/popover/trainer";

const ListTrainer = () => {
  const { trainers, ListTrainers } = useTrainerStore();
  const navigate = useNavigate();

  useEffect(() => {
    ListTrainers();
  }, [ListTrainers]);
  const totalTrainers = trainers.length;



  return (
    <div className="w-full space-y-6 p-6 text-white">

     <ComponentHeader
  title="trainer console"
  btntext="Create"
  description="view and track trainers information"
  to="/dashboard/trainers/create"
/>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
        <Table>
          <TableCaption>
            A list of your gym trainers.
          </TableCaption>

          <TableHeader>
            <TableRow className="border-neutral-800 hover:bg-transparent">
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
                 {
                  dayjs(trainer.created_at).format('DD/MM/YY')
                 }
                </TableCell>

                <TableCell>
                {
                  dayjs(trainer.updated_at).format('DD/MM/YYYY ')
                }
                </TableCell>
                <TableCell>
                  <Trainerpopover trainer={trainer}  />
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
