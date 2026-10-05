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
import { useMemberStore } from "@/store/member_store";
import Spiner from "@/component/utils/spineer";

const Expirememberships = () => {
  const {
    ListExpireMemberships,
    expiremembship,
    isLoading,
    isError,
    errorMsg,
  } = useMemberStore();

  useEffect(() => {
    ListExpireMemberships();
  }, [ListExpireMemberships]);

  if (isLoading) {
    return <Spiner />;
  }

  if (isError) {
    return <div>{errorMsg}</div>;
  }

  return (
    <div>
      <Table>
        <TableCaption>A list of your expiring memberships.</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Name</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead>End Date</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {expiremembship.map((member) => (
            <TableRow key={member.id}>
              <TableCell className="font-medium">
                {member.full_name}
              </TableCell>

              <TableCell>
                {member.phone_number}
              </TableCell>

              <TableCell>
                {member.member_plan?.name}
              </TableCell>

              <TableCell>
                {member.membership_end_date
                  ? new Date(
                      member.membership_end_date
                    ).toLocaleDateString()
                  : "N/A"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Expirememberships;