import React, { useEffect } from "react";
// import {dayjs} from "dayjs"
import dayjs from "dayjs";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useParams } from "react-router-dom";

import { useMemberStore } from "@/store/member_store";

import { ComponentHeader } from "@/component/utils/componentheader";
import Spiner from "@/component/utils/spineer";

const ViewMember = () => {
  const { id } = useParams();

  const {
    detials,
    getmemberdetail,
    errorMsg,
    isLoading,
  } = useMemberStore();

  const colums = ["Full Name","Phone Number","Email","Address","Gender","Status","Member Plan","Created At","Updated At",
  ];

  useEffect(() => {
    if (id) {
      getmemberdetail(id);
    }
  }, [getmemberdetail, id]);

  if (isLoading) {
    return <Spiner />;
  }

  if (errorMsg) {
    return (
      <div className="p-6 text-red-500 text-white">
        {errorMsg}
      </div>
    );
  }

  return (
    <div className="p-6">
      <ComponentHeader
        title="Member Details"
        btntext="Back"
        to="/dashbourd/members"
        description="View member detail"
      />

      <Table className="text-white">
        <TableCaption>Member Details</TableCaption>

        <TableHeader>
          <TableRow>
            {colums.map((column) => (
              <TableHead key={column}>{column}</TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {detials ? (
            <TableRow className="text-white">
              <TableCell>{detials.full_name}</TableCell>
              <TableCell>{detials.phone_number}</TableCell>
              <TableCell>{detials.email}</TableCell>
              <TableCell>{detials.address}</TableCell>
              <TableCell>{detials.gender}</TableCell>
              <TableCell>{detials.status}</TableCell>
              <TableCell>
                {detials.member_plan?.name || "-"}
              </TableCell>
              <TableCell>{dayjs(detials.created_at).format('DD/MM/YYYY HH:mm')}

              </TableCell>
              <TableCell>{dayjs(detials.updated_at).format('DD/MM/YYY HH:mm')}</TableCell>
            </TableRow>
          ) : (
            <TableRow>
             
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ViewMember;