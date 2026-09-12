import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import { useMemberStore } from "@/store/member_store";
import type { Icreatemember } from "@/types/members";
import { toast } from "sonner";
import Memplanselect from "../dashbourd/listmemberplan/memplanselect";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Createmember = () => {
  const navigate = useNavigate();

  const [full_name, setfullname] = useState("");
  const [phone_number, setphonenumber] = useState("");
  const [email, setemail] = useState("");
  const [address, setaddress] = useState("");
  const [gender, setgender] = useState("");
  const [member_plan_id, setmemberplanid] = useState("");
  const [status, setstatus] = useState("");

  const {
    createmember,
    isSuccess,
    isLoading,
    isError,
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
    if (isError) {
      toast.error("Failed to create member");
    }

    if (isSuccess) {
      // toast.success("Successfully created this member");
    }
  }, [isError, isSuccess]);

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-white">
      <div className="mx-auto max-w-3xl rounded-xl border border-neutral-800 bg-neutral-950 p-6">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            Create Member
          </h2>

          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-neutral-800 hover:text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>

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

            <Memplanselect
              setmemberplanid={setmemberplanid}
            />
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
                ? "Creating..."
                : "Create Member"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Createmember;