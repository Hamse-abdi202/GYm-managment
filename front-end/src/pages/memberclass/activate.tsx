import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UserRoundCheck, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ComponentHeader } from "@/component/utils/componentheader";
import { useMemberClassStore } from "@/store/memberclass";
import Spiner from "@/component/utils/spineer";

const Activate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    activateMemberClass,
    ListMemberClasses,
    memberclasses,
    isLoading,
    isError,
    errorMessage,
  } = useMemberClassStore();

  useEffect(() => {
    ListMemberClasses();
  }, [ListMemberClasses]);

  const memberClass = memberclasses.find(
    (item) => item.id.toString() === id
  );

  const handleActivate = async () => {
    if (!id) {
      toast.error("Member class ID not found");
      return;
    }

    await activateMemberClass(id);

    const state = useMemberClassStore.getState();

    if (state.isSuccess) {
      toast.success("Member class activated successfully");
      navigate("/dashboard/ListMemberClasses");
    } else {
      toast.error(
        state.errorMessage || "Failed to activate member class"
      );
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-white">
      <ComponentHeader
        title="Activate Member Class"
        description="Activate this member's class assignment."
        btntext="Back"
        to="/dashboard/ListMemberClasses"
      />

      <div className="mx-auto mt-10 max-w-xl rounded-xl border border-neutral-800 bg-neutral-900 p-8 text-center">
        <UserRoundCheck className="mx-auto mb-5 h-12 w-12 text-green-500" />

        <h2 className="text-2xl font-semibold">
          Activate Member Class
        </h2>

        <p className="mt-3 text-gray-400">
          Are you sure you want to activate
        </p>

        <p className="mt-2 text-lg font-semibold text-white">
          {memberClass?.member?.full_name || <Spiner />}
        </p>

        {memberClass?.classshift?.name && (
          <p className="mt-1 text-sm text-neutral-400">
            {memberClass.classshift.name}
          </p>
        )}

        {isError && (
          <p className="mt-4 text-sm text-red-400">
            {errorMessage}
          </p>
        )}

        <div className="mt-8 flex justify-center gap-3">
          <Button
            variant="outline"
            onClick={() =>
              navigate("/dashboard/ListMemberClasses")
            }
            disabled={isLoading}
            className="border-neutral-700 bg-transparent text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Cancel
          </Button>

          <Button
            onClick={handleActivate}
            disabled={isLoading}
            className="bg-green-600 hover:bg-green-700"
          >
            <UserRoundCheck className="mr-2 h-4 w-4" />
            {isLoading ? "Activating..." : "Activate"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Activate;