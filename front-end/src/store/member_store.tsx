import { create } from "zustand";
import { Api, DEFAULT_ERROR_MSG } from "@/lib/api";
import type { Icreatemember, Icreatememberresponse, IMember, Member } from "@/types/members";
import { AxiosError } from "axios";

interface MemberStore {
  members: Member[];
  detials: IMember[];

  isLoading: boolean;
  isError: boolean;
  errorMsg: string;
  isSuccess: boolean;

  getMembers: () => void;
  getmemberdetail: (id: string) => void;
  createmember: (data: Icreatemember) => void;
}

export const useMemberStore = create<MemberStore>((set) => ({
  members: [],
  detials: [],

  isLoading: false,
  isError: false,
  errorMsg: "",
  isSuccess: false,

  getMembers: async () => {
    set({
      isLoading: true,
      isError: false,
      errorMsg: "",
      isSuccess: false,
    });

    try {
      const response = await Api.get("/member/list");

      const data = response.data;

      set({
        members: data.data,
        isLoading: false,
        isSuccess: data.is_success,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,
        isSuccess: false,
        errorMsg:
          error.response?.data?.message ||
          "Failed to retrieve members",
      });
    }
  },

  getmemberdetail: async (id) => {
    set({
      isLoading: true,
      isError: false,
      errorMsg: "",
      isSuccess: false,
    });

    try {
      const response = await Api.get(`/member/list/${id}`);

      const data = response.data;

      set({
        detials: data.data,
        isLoading: false,
        isSuccess: data.is_success,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,
        isSuccess: false,
        errorMsg:
          error.response?.data?.message ||
          "Failed to retrieve member details",
      });
    }
  },

  createmember: async (data) => {
    set({
      isLoading: true,
      isError: false,
      errorMsg: "",
      isSuccess: false,
    });

    try {
      set({
        isLoading:true,
        isError:false
      })
      const response = await Api.post("/member/create",data);

      // const result:Icreatememberresponse=response.data 

      set({
        isLoading: false,
        isError: false,
        isSuccess: false,
        errorMsg:"",
      });

      

    
    } catch (error) {
      if(error instanceof AxiosError)
      set({
        isLoading: false,
        isError: true,
        isSuccess: false,
        errorMsg:error.response?.data?.message ||DEFAULT_ERROR_MSG,
      });
    }
  },
}));