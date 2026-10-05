import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import dayjs from "dayjs";
import { useTrainerStore } from "@/store/treainer";
import Spiner from "@/component/utils/spineer";
import { ComponentHeader } from "@/component/utils/componentheader";

const Viewtrainer = () => {
  const { id } = useParams();

  const {
    details: trainer,
    gettrianerdetails,
    isLoading
  } = useTrainerStore();

  useEffect(() => {
    if (id) {
      gettrianerdetails(id);
    }
  }, [id, gettrianerdetails]);

  return isLoading ?<Spiner/>:  (
    <div className="w-full text-white">
<ComponentHeader
  title="View Trainer Details"
  btntext="Back"
  description="View detailed information about this trainer, including contact details, specialty, status, and account dates."
  to="/dashbourd/Createtrainer"
/>

      <Table>
        <TableCaption>Trainer details</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Full Name</TableHead>
            <TableHead>Phone Number</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Address</TableHead>
            <TableHead>Specialty</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Updated At</TableHead>
            {/* <TableHead>Action</TableHead> */}
          </TableRow>
        </TableHeader>

        <TableBody>
          {trainer && (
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
                {dayjs(trainer.created_at).format(
                  "DD/MM/YYYY hh:mm A"
                )}
              </TableCell>

              <TableCell>
                {dayjs(trainer.updated_at).format(
                  "DD/MM/YYYY hh:mm A"
                )}
              </TableCell>

              <TableCell>
                {/* <Trainerpopover trainers={trainer} /> */}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default Viewtrainer;