import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { useMemberStore } from "@/store/member_store";
import type { Icreatemember } from "@/types/members";
import { toast } from "sonner";
import { ComponentHeader } from "@/component/utils/componentheader";
import { useParams } from "react-router-dom";

const Updatemember = () => {
  const [full_name, setfullname] = useState("");
  const [phone_number, setphonenumber] = useState("");
  const [email, setemail] = useState("");
  const [address, setaddress] = useState("");
  const [gender, setgender] = useState("");
  const [member_plan_id, setmemberplanid] = useState("");
  const [status, setstatus] = useState("");

  const { memberid } = useParams();

  const {
    createmember,
    isSuccess,
    isLoading,
    isError,
    getmemberdetail,
    detials,
  } = useMemberStore();

  const Handlermember = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const data: Icreatemember = {
      full_name,
      phone_number,
      email,
      address,
      gender,
      member_plan_id: member_plan_id
        ? Number(member_plan_id)
        : undefined,
      status,
    };

    await createmember(data);
  };

  useEffect(() => {
    if (memberid) {
      getmemberdetail(memberid);
    }
  }, [memberid]);

  useEffect(() => {
    if (detials?.id) {
      setfullname(detials.full_name || "");
      setphonenumber(detials.phone_number || "");
      setemail(detials.email || "");
      setaddress(detials.address || "");
      setgender(detials.gender || "");
      setmemberplanid(String(detials.member_plan || ""));
      setstatus(detials.status || "");
    }
  }, [detials]);

  useEffect(() => {
    if (isError) {
      toast.error("Failed to update this member");
    }

    if (isSuccess) {
      toast.success("Member updated successfully");
    }
  }, [isError, isSuccess]);

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-white">
      <ComponentHeader
        title="Update Member"
        description="Update the member's personal information, membership plan, and status."
        btntext="Back"
        to="/dashboard/members"
      />

      <div className="mx-auto max-w-3xl rounded-xl border border-neutral-800 bg-neutral-950 p-6">
        <form
          className="grid grid-cols-2 gap-5"
          onSubmit={Handlermember}
        >
          {/* Full Name */}
          <div className="space-y-2">
            <Label className="text-white">
              Full Name
            </Label>

            <Input
              value={full_name}
              onChange={(e) =>
                setfullname(e.target.value)
              }
              placeholder="Ali Osman Mohamed"
              className="border-neutral-800 bg-neutral-900 text-white"
            />
          </div>

          {/* Phone Number */}
          <div className="space-y-2">
            <Label className="text-white">
              Phone Number
            </Label>

            <Input
              value={phone_number}
              onChange={(e) =>
                setphonenumber(e.target.value)
              }
              placeholder="0637890"
              className="border-neutral-800 bg-neutral-900 text-white"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label className="text-white">
              Email
            </Label>

            <Input
              type="email"
              value={email}
              onChange={(e) =>
                setemail(e.target.value)
              }
              placeholder="aliosman@gmail.com"
              className="border-neutral-800 bg-neutral-900 text-white"
            />
          </div>

          {/* Address */}
          <div className="space-y-2">
            <Label className="text-white">
              Address
            </Label>

            <Input
              value={address}
              onChange={(e) =>
                setaddress(e.target.value)
              }
              placeholder="Hargeisa"
              className="border-neutral-800 bg-neutral-900 text-white"
            />
          </div>

          {/* Gender */}
          <div className="space-y-2">
            <Label className="text-white">
              Gender
            </Label>

            <select
              value={gender}
              onChange={(e) =>
                setgender(e.target.value)
              }
              className="h-10 w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 text-sm text-white outline-none focus:border-blue-600"
            >
              <option
                value=""
                disabled
                className="bg-neutral-900"
              >
                Select Gender
              </option>

              <option
                value="male"
                className="bg-neutral-900 text-white"
              >
                Male
              </option>

              <option
                value="female"
                className="bg-neutral-900 text-white"
              >
                Female
              </option>
            </select>
          </div>

          {/* Member Plan */}
          <div className="space-y-2">
            <Label className="text-white">
              Member Plan
            </Label>
{/* 
            <Memberplansselect
              setMemberId={setmemberplanid}
            /> */}
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label className="text-white">
              Status
            </Label>

            <select
              value={status}
              onChange={(e) =>
                setstatus(e.target.value)
              }
              className="h-10 w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 text-sm text-white outline-none focus:border-blue-600"
            >
              <option
                value=""
                disabled
                className="bg-neutral-900"
              >
                Select Status
              </option>

              <option
                value="active"
                className="bg-neutral-900 text-white"
              >
                Active
              </option>

              <option
                value="inactive"
                className="bg-neutral-900 text-white"
              >
                Inactive
              </option>
            </select>
          </div>

          {/* Submit */}
          <div className="col-span-2 flex justify-end border-t border-neutral-800 pt-5">
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isLoading
                ? "Updating..."
                : "Update Member"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Updatemember;