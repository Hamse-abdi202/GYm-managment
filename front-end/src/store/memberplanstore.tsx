import { create } from "zustand";
import { AxiosError } from "axios";
import { Api } from "@/lib/api";

import type {
  Imemberplanresponse,
  memberplan,
  Imemberplanreq,
} from "@/types/memberplan";

interface MemberPlanStore {
  memberplans: memberplan[];

  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
  isSuccess: boolean;

  ListMemberPlans: () =>void;
  CreateMemberPlan: (data: Imemberplanreq) => void;
  ClearError: () => void;
}

export const useMemberPlanStore = create<MemberPlanStore>((set) => ({
  memberplans: [],

  isLoading: false,
  isError: false,
  errorMessage: "",
  isSuccess: false,

  // LIST MEMBER PLANS
  ListMemberPlans: async () => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
      isSuccess: false,
    });

    try {
      const response = await Api.get("/memberplan/list");

      const data: Imemberplanresponse = response.data;

      if (!data.is_success) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,
          errorMessage:
            data.message || "Failed to retrieve member plans",
        });
        return;
      }

      set({
        memberplans: data.data,
        isLoading: false,
        isError: false,
        isSuccess: true,
        errorMessage: "",
      });
    } catch (error) {
      const err = error as AxiosError<any>;

      set({
        memberplans: [],
        isLoading: false,
        isError: true,
        isSuccess: false,
        errorMessage:
          err.response?.data?.message ||
          "Failed to retrieve member plans",
      });
    }
  },

  // CREATE MEMBER PLAN
  CreateMemberPlan: async (data) => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
      isSuccess: false,
    });

    try {
      const response = await Api.post("/member-plan/create",data);

      if (!response.data.is_success) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,
          errorMessage:
            response.data.message ||
            "Failed to create member plan",
        });
        return;
      }

      set({
        isLoading: false,
        isError: false,
        isSuccess: true,
        errorMessage: "",
      });

      await useMemberPlanStore
        .getState()
        .ListMemberPlans();
    } catch (error) {
      const err = error as AxiosError<any>;

      set({
        isLoading: false,
        isError: true,
        isSuccess: false,
        errorMessage:
          err.response?.data?.message ||
          "Failed to create member plan",
      });
    }
  },

  // CLEAR ERROR
  ClearError: () => {
    set({
      isError: false,
      errorMessage: "",
      isSuccess: false,
    });
  },
}));
