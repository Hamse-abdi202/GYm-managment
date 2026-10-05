import { create } from "zustand";
import { AxiosError } from "axios";
import { Api, DEFAULT_ERROR_MSG } from "@/lib/api";

import type {
  Imemberplanresponse,
  memberplan,
  Imemberplanreq,
  Idetails,
  Imemberplandetails,
} from "@/types/memberplan";

interface MemberPlanStore {
  memberplans: memberplan[];

  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
  isSuccess: boolean;
  Details:Idetails | null

  ListMemberPlans: () => void;
  CreateMemberPlan: (data: Imemberplanreq) => void;
  Getmemberplandetails: (id: string)=> void;
}

export const useMemberPlanStore = create<MemberPlanStore>((set) => ({
  memberplans: [],

  isLoading: false,
  isError: false,
  errorMessage: "",
  isSuccess: false,
  Details:null,

  ListMemberPlans: async () => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
      isSuccess: false,
    });

    try {
      const response = await Api.get("/member-plan/list");

      const data: Imemberplanresponse = response.data;

      if (!data.is_success) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,
          errorMessage: data.message || DEFAULT_ERROR_MSG,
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
if(error instanceof AxiosError)
      set({
        memberplans: [],
        isLoading: false,
        isError: true,
        isSuccess: false,
        errorMessage:error.response?.data?.message || DEFAULT_ERROR_MSG
      });
    }
  },

  CreateMemberPlan: async (data) => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
      isSuccess: false,
    });

    try {
      const response = await Api.post("/member-plan/create", data);

      set({
        isLoading: false,
        isError: false,
        isSuccess: false,
        errorMessage: "",
      });

    } catch (error) {
if(error instanceof AxiosError)
      set({
        isLoading: false,
        isError: true,
        isSuccess: false,
        errorMessage:error.response?.data?.message ||DEFAULT_ERROR_MSG
      });
    }
  },
  Getmemberplandetails:async(id)=> {
   try {
     set({
       isLoading: true,
       isSuccess: false,
       isError:false,
     })
     const response = await Api.get(`/member-plan/list/${id}`,);
     const data: Imemberplandetails = response.data
     if (!data.is_success) {
       set({
         isLoading: false,
         isError: true,
         errorMessage:data.message
       })
       return
     }
     set({
       isLoading: false,
       isSuccess: true,
       Details:data.data,
     })
     

    } catch (error) {
if(error instanceof AxiosError)
      set({
        isLoading: false,
        isError: true,
        isSuccess: false,
        errorMessage:error.response?.data?.message ||DEFAULT_ERROR_MSG
      });
    }
  },


}
));
