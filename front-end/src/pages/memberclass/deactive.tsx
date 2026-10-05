import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UserRoundX, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ComponentHeader } from "@/component/utils/componentheader";
import { useMemberClassStore } from "@/store/memberclass";
import Spiner from "@/component/utils/spineer";

const Deactive = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    deactivateMemberClass,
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

  const handleDeactivate = async () => {
    if (!id) {
      toast.error("Member class ID not found");
      return;
    }

    await deactivateMemberClass(id);

    const state = useMemberClassStore.getState();

    if (state.isSuccess) {
      toast.success("Member class deactivated successfully");
      navigate("/dashboard/ListMemberClasses");
    } else {
      toast.error(
        state.errorMessage || "Failed to deactivate member class"
      );
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-white">
      <ComponentHeader
        title="Deactivate Member Class"
        description="Deactivate this member's class assignment."
        btntext="Back"
        to="/dashboard/ListMemberClasses"
      />

      <div className="mx-auto mt-10 max-w-xl rounded-xl border border-neutral-800 bg-neutral-900 p-8 text-center">
        <UserRoundX className="mx-auto mb-5 h-12 w-12 text-red-500" />

        <h2 className="text-2xl font-semibold">
          Deactivate Member Class
        </h2>

        <p className="mt-3 text-gray-400">
          Are you sure you want to deactivate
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
            onClick={handleDeactivate}
            disabled={isLoading}
            className="bg-red-600 hover:bg-red-700"
          >
            <UserRoundX className="mr-2 h-4 w-4" />
            {isLoading ? "Deactivating..." : "Deactivate"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Deactive;