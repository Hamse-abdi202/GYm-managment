import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import MemberPopover from "@/component/utils/popover/member";
import { useMemberStore } from "@/store/member_store";

const Members = () => {
  const { getMembers, members, isLoading } = useMemberStore();
  const [search, setSearch] = useState("");

  const columns = [
    "Member",
    "Phone",
    "Gender",
    "Plan",
    "Price",
    "Status",
    "Action",
  ];

  useEffect(() => {
    getMembers();
  }, [getMembers]);

  const filteredMembers = members.filter((member) =>
    `${member.full_name} ${member.email} ${member.phone_number}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-neutral-950 p-3 text-white sm:p-4 md:p-6">
      <ComponentHeader
        title="Members console"
        description="view and manage your members here"
        btntext="create"
        to="/dashbourd/createmember"
      />

      <Table>
        <TableCaption>A list of your members.</TableCaption>

        <TableHeader>
          <TableRow>
            {columns.map((colm) => (
              <TableHead key={colm}>{colm}</TableHead>
            ))}
          </TableRow>
        </TableHeader>

       <TableBody>
  {filteredMembers.map((member) => (
    <TableRow className="border-0" key={member.id}>
      <TableCell>{member.full_name}</TableCell>
      <TableCell>{member.phone_number}</TableCell>
      <TableCell>{member.gender}</TableCell>
      <TableCell>{member.member_plan?.name || "-"}</TableCell>
      <TableCell>{member.member_plan?.price || "-"}</TableCell>
      <TableCell>
        <Badge>{member.status}</Badge>
      </TableCell>
      <TableCell>
        <MemberPopover member={member} />
      </TableCell>
    </TableRow>
  ))}
</TableBody>
      </Table>
    </div>
  );
};

export default Members;