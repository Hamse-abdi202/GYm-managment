import { ComponentHeader } from "@/component/utils/componentheader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAttendanceStore } from "@/store/attendance";
import { toast } from "sonner";
import { useState } from "react";
import Membersselect from "../members/membersselext";
import Classselect from "../class/classselect";

const CreateAttedance = () => {
  const { createAttendance, isLoading } = useAttendanceStore();

  const [memberid, setMemberId] = useState("");
  const [classShiftId, setClassShiftId] = useState("");

  const Handlesubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!memberid || !classShiftId) {
      toast.error("Member and class shift are required");
      return;
    }

    const success = await createAttendance({
      member_id: Number(memberid),
      class_shift_id: Number(classShiftId),
      date: new Date().toISOString(),
      check_in: new Date().toISOString(),
    });

    if (success) {
      toast.success("Attendance created successfully");
      setMemberId("");
      setClassShiftId("");
    }
  };

  return (
    <div className="min-h-screen w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-6">
        <div className="w-full">
          <ComponentHeader
            title="Create New Attendance"
            btntext="Back"
            description="Create attendance for a member"
            to="/dashboard/ListAttendace"
          />
        </div>

        <form
          onSubmit={Handlesubmit}
          className="w-full space-y-5 rounded-xl border border-neutral-800 bg-neutral-900 p-4 shadow-lg sm:p-6"
        >
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">
              Member ID
            </label>

            <Membersselect setMemberId={setMemberId}/>
                      
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">
              Class Shift ID
            </label>

                      <Classselect setClassShiftId={classShiftId}/>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="h-11 w-full bg-blue-600 hover:bg-blue-700"
          >
            {isLoading ? "Creating..." : "Create Attendance"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CreateAttedance;