import React, { useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useMemberClassStore } from "@/store/memberclass";
import Classselect from "../class/classselect";
import Membersselect from "../members/membersselext";

const CreateMemberClass = () => {
  const navigate = useNavigate();

  const {
    createMemberClass,
    isLoading,
    isError,
    errorMessage,
  } = useMemberClassStore();

  const [memberId, setMemberId] = useState("");
  const [classShiftId, setClassShiftId] = useState("");
  const [isActive, setIsActive] = useState("true");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!memberId || !classShiftId) {
      toast.error("Please fill in all fields");
      return;
    }

    const success = await createMemberClass({
      member_id: Number(memberId),
      class_shift_id: Number(classShiftId),
      is_active: isActive === "true",
    });

    if (success) {
      toast.success(
        "Member assigned to class successfully"
      );

      setMemberId("");
      setClassShiftId("");
      setIsActive("true");

      navigate("/dashboard/memberclasses");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-white">
      <div className="mx-auto max-w-3xl rounded-xl border border-neutral-800 bg-neutral-950 p-6">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            Assign Member
          </h2>

          <Button
            type="button"
            variant="ghost"
            onClick={() =>
              navigate("/dashboard/memberclasses")
            }
            className="text-white hover:bg-neutral-800 hover:text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-5"
        >
          {/* Member ID */}
          <div className="space-y-2">
            <Label className="text-white">
              Member ID
            </Label>
            {/* <Classselect setClassShiftId={memberId}/> */}
            <Membersselect setMemberId={setMemberId} />
            
           </div>

          {/* Class Shift ID */}
          <div className="space-y-2">
            <Label className="text-white">
              Class Shift ID
            </Label>

<Classselect setClassShiftId={setClassShiftId} />
            
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label className="text-white">
              Status
            </Label>

            <Select
              value={isActive}
              onValueChange={setIsActive}
            >
              <SelectTrigger className="w-full border-neutral-800 bg-neutral-900 text-white">
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>

              <SelectContent className="z-50 border-neutral-800 bg-neutral-900 text-white">
                <SelectItem
                  value="true"
                  className="text-white focus:bg-blue-600 focus:text-white"
                >
                  Active
                </SelectItem>

                <SelectItem
                  value="false"
                  className="text-white focus:bg-blue-600 focus:text-white"
                >
                  Inactive
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {isError && errorMessage && (
            <div className="col-span-2 rounded-lg border border-red-900/50 bg-red-950/30 px-4 py-3 text-sm text-red-400">
              {errorMessage}
            </div>
          )}

          {/* Buttons */}
          <div className="col-span-2 flex justify-end gap-3 border-t border-neutral-800 pt-5">
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                navigate("/dashboard/memberclasses")
              }
              className="border-neutral-700 bg-neutral-900 text-white hover:bg-neutral-800 hover:text-white"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMemberClass;