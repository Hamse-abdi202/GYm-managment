import { useEffect } from "react";
// Hubi haddii galkaaga uu yahay 'component' ama 'components' (waxaan ku darnay 's')
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useMemberPlanStore } from "@/store/memberplanstore";
import Memberplanpopover from "@/component/utils/popover/memberplanpop";
import { ComponentHeader } from "@/component/utils/componentheader";

const ListMemberPlan = () => {
  const Columns = ["ID", "Name", "Price", "Duration", "Description", "Status", "Created At", "Updated At", "options"];
  const {
    ListMemberPlans,
    isLoading,
    isError,
    errorMessage,
    memberplans,
  } = useMemberPlanStore();

  useEffect(() => {
    ListMemberPlans();
  }, [ListMemberPlans]);

  return (
    <div className="min-h-screen space-y-6 bg-neutral-950 p-4 text-white sm:p-6">
      <ComponentHeader
        title="Member Plans"
        description="View and manage gym member plans"
        btntext="Create"
        to="/dashboard/CreateMemberPlan"
      />

      <div className="overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-900">
        {isLoading ? (
          <div className="flex h-60 items-center justify-center">
            Loading...
          </div>
        ) : isError ? (
          <div className="flex h-60 items-center justify-center text-red-400">
            {errorMessage || "Failed to load member plans"}
          </div>
        ) : (
          <Table>
            <TableCaption className="text-neutral-500">
              A list of your gym member plans.
            </TableCaption>

            <TableHeader>
              <TableRow className="border-neutral-800">
                {Columns.map((Memplan) => (
                  <TableHead key={Memplan}>{Memplan}</TableHead>
                ))}
              </TableRow>
            </TableHeader>

            <TableBody>
              {memberplans.map((plan) => (
                <TableRow
                  key={plan.id}
                  className="border-neutral-800"
                >
                  <TableCell>{plan.id}</TableCell>
                  <TableCell>{plan.name}</TableCell>
                  <TableCell>
                    ${Number(plan.price).toFixed(2)}
                  </TableCell>
                  <TableCell>{plan.duration}</TableCell>
                  <TableCell>
                    {plan.description || "—"}
                  </TableCell>
                  <TableCell>
                    <span
                      className={
                        plan.status
                          ? "rounded-full bg-green-500/10 px-2.5 py-1 text-xs text-green-400"
                          : "rounded-full bg-red-500/10 px-2.5 py-1 text-xs text-red-400"
                      }
                    >
                      {plan.status ? "Active" : "Inactive"}
                    </span>
                  </TableCell>
                  <TableCell>
                    {new Date(plan.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {new Date(plan.updated_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Memberplanpopover memberplan={plan} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default ListMemberPlan;
