import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { CiSearch } from "react-icons/ci"; // Waxaan dib u soo celiyay astaanta quruxda darteed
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
import Filters from "./Filters";
import Spiner from "@/component/utils/spineer";

const Members = () => {
  const { getMembers, members, filters, Filter,isLoading } = useMemberStore();
  const [search, setSearch] = useState("");

  const columns = ["Member", "Phone", "Gender", "Plan", "Price", "Status", "Action"];

  useEffect(() => {
    getMembers();
  }, [getMembers]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    
    Filter({
      ...filters,
      full_name: value,
      page: 1,
    });
  };

  return isLoading?<Spiner/>: (
    <div className="min-h-screen w-full bg-neutral-950 p-3 text-white sm:p-4 md:p-6">
      <ComponentHeader
        title="Members console"
        description="view and manage your members here"
        btntext="create"
        to="/dashboard/Createmember"
      />
    
      
      {/* Qaybtaan wuxuu u rarayaa dhinaca midig (justify-end), ballacana waa la yareeyay (max-w-xs) */}
      <div className="mb-6 flex justify-end gap-2">
        <div className="flex h-9 w-full max-w-xs items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/50 px-3 transition focus-within:border-neutral-700">
          <CiSearch className="h-4 w-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search members..."
            value={search}
            onChange={handleSearchChange}
            className="w-full bg-transparent text-xs text-white placeholder:text-neutral-500 focus:outline-none"
          />
        </div>
        <Filters />
      </div>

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
          {members?.map((member) => (
            <TableRow className="border-0" key={member.id}>
              <TableCell>{member.full_name}</TableCell>
              <TableCell>{member.phone_number}</TableCell>
              <TableCell>{member.gender}</TableCell>
              <TableCell>{member.member_plan?.name || "-"}</TableCell>
              <TableCell>{member.member_plan?.price || "-"}</TableCell>
              <TableCell>
                <Badge variant={member.status === "ACTIVE" ? "default" : "destructive"}>
                  {member.status}
                </Badge>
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
