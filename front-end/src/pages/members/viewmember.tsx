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
import { useParams } from "react-router-dom";
import { useMemberStore } from "@/store/member_store";

const ViewMember = () => {
  const { id } = useParams();

  const {
    detials,
    getmemberdetail,
    errorMsg,
    isLoading,
  } = useMemberStore();

  const colums = [
    "full_name",
    "phone_number",
    "email",
    "address",
    "gender",
    "status",
    "member_plan",
    "created_at",
    "updated_at",
  ];

  useEffect(() => {
    // Waxaan u darnay shuruud ah inuu ID-gu san noqon qoraal "undefined" ah
    if (id && id !== "undefined") {
      getmemberdetail(id);
    }
  }, [id, getmemberdetail]);

  if (isLoading) {
    return <div className="p-6 text-white text-center">Loading...</div>;
  }

  if (errorMsg) {
    return <div className="p-6 text-red-500 text-center font-semibold">{errorMsg}</div>;
  }

  // XALKA .MAP: Haddii detials uu yahay hal Object, waxaan u beddeleynaa Array si uu .map u shaqeeyo
  const memberDataArray = Array.isArray(detials) 
    ? detials 
    : detials 
      ? [detials] 
      : [];

  return (
    <div className="p-6">
      <Table>
        <TableCaption>Member Details</TableCaption>

        <TableHeader>
          <TableRow>
            {colums.map((cls) => (
              <TableHead key={cls} className="capitalize">
                {cls.replaceAll("_", " ")}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {/* Halkan waxaan ku isticmaalaynaa array-gii aan kor ku hubinnay */}
          {memberDataArray.map((details) => (
            <TableRow key={details.id || (details as any)._id}>
              {colums.map((cls) => (
                <TableCell key={cls}>
                  {/* Dhammaan halkan waxaa loo beddelay details sidii aad u doonaysay */}
                  {cls === "full_name" && details.full_name}
                  {cls === "phone_number" && details.phone_number}
                  {cls === "email" && details.email}
                  {cls === "address" && details.address}
                  {cls === "gender" && details.gender}
                  {cls === "status" && details.status}
                  {cls === "member_plan" && details.member_plan?.name}
                  {cls === "created_at" && details.created_at}
                  {cls === "updated_at" && details.updated_at}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ViewMember;
