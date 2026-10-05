import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Trash2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ComponentHeader } from "@/component/utils/componentheader";
import { useMemberStore } from "@/store/member_store";
import Spiner from "@/component/utils/spineer";

const Deletmember = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    Deletemember,
    getmemberdetail,
    detials,
    isLoading,
    isError,
    errorMsg,
  } = useMemberStore();

  useEffect(() => {
    if (id) getmemberdetail(id);
  }, [id, getmemberdetail]);

  const handleDelete = async () => {
    if (!id) {
      toast.error("Member ID not found");
      return;
    }

    await Deletemember(id);

    const state = useMemberStore.getState();

    if (state.isSuccess) {
      toast.success("Member deleted successfully");
      navigate("/dashboard/members");
    } else {
      toast.error(state.errorMsg || "Failed to delete member");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-white">
      <ComponentHeader
        title="Delete Member"
        description="Remove this member from the gym management system."
        btntext="Back"
        to="/dashboard/members"
      />

      <div className="mx-auto mt-10 max-w-xl rounded-xl border border-neutral-800 bg-neutral-900 p-8 text-center">
        <Trash2 className="mx-auto mb-5 h-12 w-12 text-red-500" />

        <h2 className="text-2xl font-semibold">
          Delete Member
        </h2>

        <p className="mt-3 text-gray-400">
          Are you sure you want to delete
        </p>

        <p className="mt-2 text-lg font-semibold text-white">
          {detials?.full_name || <Spiner/>}
        </p>

        {isError && (
          <p className="mt-4 text-sm text-red-400">
            {errorMsg}
          </p>
        )}

        <div className="mt-8 flex justify-center gap-3">
          <Button
            variant="outline"
            onClick={() => navigate("/dashboard/members")}
            disabled={isLoading}
            className="border-neutral-700 bg-transparent text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Cancel
          </Button>

          <Button
            onClick={handleDelete}
            disabled={isLoading}
            className="bg-red-600 hover:bg-red-700"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Deletmember;