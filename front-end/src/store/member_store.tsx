import { create } from "zustand";
import { Api, DEFAULT_ERROR_MSG } from "@/lib/api";
import type {
  Expirememberships,
  Icreatemember,
  IexprringMemberships,
  IMember,
  Imemerdeleterespon,
  Member,
  MemberFilterParams,
} from "@/types/members";
import { AxiosError } from "axios";

interface MemberStore {
  members: Member[];
  detials: IMember | null;

  isLoading: boolean;
  isError: boolean;
  errorMsg: string;
  isSuccess: boolean;
  filters: MemberFilterParams;
  expiremembship: Expirememberships[];

  ListExpireMemberships: () => void;
  getMembers: () => void;
  getmemberdetail: (id: string) => void;
  createmember: (data: Icreatemember) => void;
  Deletemember: (id: string) => void;
  Filter: (searchParams: MemberFilterParams) => void;
}

export const useMemberStore = create<MemberStore>((set) => ({
  members: [],
  detials: null,

  isLoading: false,
  isError: false,
  errorMsg: "",
  isSuccess: false,
  filters: {},
  expiremembship:[],

  getMembers: async () => {
    set({
      isLoading: true,
      isError: false,
      errorMsg: "",
      isSuccess: false
    });
    try {
      const response = await Api.get("/member/list");
      const data = response.data;
      set({
        members: data.data,
        isLoading: false,
        isSuccess: data.is_success,
      });
    } catch (error) {
      if(error instanceof AxiosError )
      set({
        isLoading: false,
        isError: true,
        errorMsg:error.response?.data?.message || DEFAULT_ERROR_MSG,
      });
    }
  },

  getmemberdetail: async (id) => {
    set({
      isLoading: true,
      isError: false,
      errorMsg: "",
      isSuccess: false
    });
    try {
      const response = await Api.get(`/member/list/${id}`);
      const data = response.data;
      set({
        detials: data.data,
        isLoading: false,
        isSuccess: data.is_success,
      });
    } catch (error) {
      if( error instanceof AxiosError)
      set({
        isLoading: false,
        isError: true,
        errorMsg: error.response?.data?.message ||DEFAULT_ERROR_MSG,
      });
    }
  },

  createmember: async (data) => {
    set({
      isLoading: true,
      isError: false, 
      errorMsg: "", isSuccess: false
    });
    try {
      await Api.post("/member/create", data);
      set({ isLoading: false, isSuccess: true });
    } catch (error) {
      if (error instanceof AxiosError)
        set({
          isLoading: false,
          isError: true,
          errorMsg: error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
    }
  },

  Deletemember: async (id) => {
    set({ isLoading: true, isError: false, errorMsg: "", isSuccess: false });
    try {
      const response = await Api.delete(`/member/delete/${id}`);
      const data: Imemerdeleterespon = response.data;

      if (!data.is_success) {
        set({
          isLoading: false,
          isError: true,
          errorMsg: data.message || "Failed to delete member"
        });
        return;
      }
      set({ isLoading: false, isSuccess: true });
    } catch (error) {
      if (error instanceof AxiosError)
        set({
          isLoading: false,
          isError: true,
          errorMsg: error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
    }
  },

  Filter: async (searchParams) => {
    set({
      isLoading: true,
      isError: false, errorMsg: "",
      isSuccess: false
    });
    try {
      const response = await Api.get("/member/filter", { params: searchParams });
      const data = response.data;

      set({
        members: data.data,
        filters: searchParams,
        isLoading: false,
        isSuccess: data.is_success,
      });
    } catch (error) {
      set({
        isLoading: false,
        isError: true,
        errorMsg: error instanceof AxiosError ? error.response?.data?.message || DEFAULT_ERROR_MSG : DEFAULT_ERROR_MSG,
      });
    }
  },
  ListExpireMemberships:async()=> {
    try {
      set({
        isLoading: true,
        isError:false,
      })
      const response = await Api.get("/member/expiring")
      const data: IexprringMemberships = response.data
      if (!data.is_success) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,
          errorMsg:data.message,
        })
        return
      }
      set({
        isLoading: false,
        isSuccess: true,
        expiremembship:data.data,
})

    } catch (error) {
      if (error instanceof AxiosError) {
         set({
          isLoading: false,
          isError: true,
          errorMsg: error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
      }
      
    }
  },
}));
