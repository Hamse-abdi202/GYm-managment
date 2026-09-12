import { useEffect } from "react";
import { Loader2, Plus } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useMemberClassStore } from "@/store/memberclass";

const ListMemberClasses = () => {
  const navigate = useNavigate();

  const {
    memberclasses,
    isLoading,
    isError,
    errorMessage,
    ListMemberClasses,
  } = useMemberClassStore();

  useEffect(() => {
    ListMemberClasses();
  }, [ListMemberClasses]);

  useEffect(() => {
    if (isError && errorMessage) {
      toast.error(errorMessage);
    }
  }, [isError, errorMessage]);

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">
              Member Classes
            </h1>

            <p className="mt-1 text-sm text-neutral-400">
              Manage members assigned to gym classes.
            </p>
          </div>

          {/* Create Button */}
          <button
            onClick={() =>
            //   navigate("/dashboard/memberclasses/create")
              navigate("/dashboard/CreateMemberClass")
            }
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:bg-neutral-200"
          >
            <Plus className="h-4 w-4" />
            Assign Member
          </button>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900">

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-neutral-400" />
            </div>
          ) : memberclasses.length === 0 ? (
            <div className="py-20 text-center">
              <h2 className="text-lg font-semibold">
                No Member Classes Found
              </h2>

              <p className="mt-2 text-sm text-neutral-500">
                No members have been assigned to classes yet.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>

                {/* Header */}
                <TableHeader>
                  <TableRow className="border-neutral-800 hover:bg-transparent">

                    <TableHead className="text-neutral-400">
                      #
                    </TableHead>

                    <TableHead className="text-neutral-400">
                      Member
                    </TableHead>

                    <TableHead className="text-neutral-400">
                      Phone
                    </TableHead>

                    <TableHead className="text-neutral-400">
                      Class
                    </TableHead>

                    <TableHead className="text-neutral-400">
                      Day
                    </TableHead>

                    <TableHead className="text-neutral-400">
                      Start Time
                    </TableHead>

                    <TableHead className="text-neutral-400">
                      End Time
                    </TableHead>

                    <TableHead className="text-neutral-400">
                      Trainer
                    </TableHead>

                    <TableHead className="text-neutral-400">
                      Status
                    </TableHead>

                  </TableRow>
                </TableHeader>

                {/* Body */}
                <TableBody>
                  {memberclasses.map((item, index) => (
                    <TableRow
                      key={item.id}
                      className="border-neutral-800 hover:bg-neutral-800/50"
                    >
                      <TableCell className="font-medium">
                        {index + 1}
                      </TableCell>

                      <TableCell className="font-medium">
                        {item.member?.full_name || "No member"}
                      </TableCell>

                      <TableCell>
                        {item.member?.phone_number || "-"}
                      </TableCell>

                      <TableCell className="font-medium">
                        {item.classshift?.name || "No class"}
                      </TableCell>

                      <TableCell>
                        {item.classshift?.day || "-"}
                      </TableCell>

                      <TableCell>
                        {item.classshift?.start_time || "-"}
                      </TableCell>

                      <TableCell>
                        {item.classshift?.end_time || "-"}
                      </TableCell>

                      <TableCell>
                        {item.classshift?.trainer?.fullname ||
                          "No trainer"}
                      </TableCell>

                      <TableCell>
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                            item.is_active
                              ? "bg-green-500/10 text-green-400"
                              : "bg-red-500/10 text-red-400"
                          }`}
                        >
                          {item.is_active
                            ? "Active"
                            : "Inactive"}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>

              </Table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ListMemberClasses;
