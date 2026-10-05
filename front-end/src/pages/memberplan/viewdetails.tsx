import { useParams } from "react-router-dom";
import { useEffect } from "react";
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
import { ComponentHeader } from "@/component/utils/componentheader";

const Viewmemberplandetials = () => {
  const { id } = useParams<{ id: string }>();
    const Colums = ["ID", "Name", "Price", "Duration", "Description", "Status",
        "Created At", "Updated At",];
  const { Details, Getmemberplandetails} = useMemberPlanStore();

  // 1. Marka bogga la furo, soo qaad xogta adoo isticmaalaya ID-ga
    useEffect(() => {
        if (id) {
            Getmemberplandetails(id);
      }
  }, [Getmemberplandetails]);

  return (
      <div className="min-h-screen space-y-6 bg-neutral-950 p-4 text-white sm:p-6">
      <ComponentHeader
        title={`View Member Plan  `}
        description="Detailed information about this specific gym member plan"
        btntext="Back"
        to="/dashboard/ListMemberPlan"
      />
      <Table>
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            {Colums.map((details) => (
              <TableHead key={details}>{details}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* 2. Maadaama Details uu yahay Object, si toos ah ayaan u soo bandhigaynaa haddii uu jiro */}
          {Details && (
            <TableRow>
              <TableCell>{Details.id}</TableCell>
              <TableCell>{Details.name}</TableCell>
              <TableCell>${Number(Details.price).toFixed(2)}</TableCell>
              <TableCell>{Details.duration}</TableCell>
              <TableCell>{Details.description || "—"}</TableCell>
              <TableCell>
                <span
                  className={
                    Details.status
                      ? "rounded-full bg-green-500/10 px-2.5 py-1 text-xs text-green-400"
                      : "rounded-full bg-red-500/10 px-2.5 py-1 text-xs text-red-400"
                  }
                >
                  {Details.status ? "Active" : "Inactive"}
                </span>
              </TableCell>
              <TableCell>
                {new Date(Details.created_at).toLocaleDateString()}
              </TableCell>
              <TableCell>
                {new Date(Details.updated_at).toLocaleDateString()}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default Viewmemberplandetials;
