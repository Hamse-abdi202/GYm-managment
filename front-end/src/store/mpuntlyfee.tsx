import { create } from "zustand";
import { Api } from "@/lib/api";
import type {
  MonthlyFee,
  GenerateMonthlyFeeRequest,
  MonthlyFeeFilterRequest,
} from "@/types/mountly fee";
import type { AcceptPaymentRequest } from "@/types/acceptpayment";

interface MonthlyFeeStore {
  monthlyFees: MonthlyFee[];
  isLoading: boolean;
  isError: boolean;
  errorMsg: string;
  isSuccess: boolean;
  mountlyfeefilrter: MonthlyFeeFilterRequest;

  getMonthlyFees: () => Promise<void>;
  generateMonthlyFee: (data: GenerateMonthlyFeeRequest) => Promise<void>;
  acceptPayment: (data: AcceptPaymentRequest) => Promise<void>;
  Filters: (searchParams: MonthlyFeeFilterRequest) => Promise<void>;
}

export const useMonthlyFeeStore = create<MonthlyFeeStore>((set) => ({
  monthlyFees: [],
  isLoading: false,
  isError: false,
  errorMsg: "",
  isSuccess: false,
  mountlyfeefilrter: {},

  getMonthlyFees: async () => {
    set({ isLoading: true, isError: false, errorMsg: "", isSuccess: false });
    try {
      const response = await Api.get("/monthly-fee/list");
      set({
        monthlyFees: response.data.data,
        isLoading: false,
        isSuccess: true,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,
        errorMsg: error?.response?.data?.message || "Failed to get monthly fees",
      });
    }
  },

  generateMonthlyFee: async (data) => {
    set({ isLoading: true, isError: false, errorMsg: "", isSuccess: false });
    try {
      await Api.post("/monthly-fee/generate", data);
      set({ isLoading: false, isSuccess: true });
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,
        errorMsg: error?.response?.data?.message || "Failed to generate monthly fees",
      });
    }
  },

  acceptPayment: async (data) => {
    set({ isLoading: true, isError: false, errorMsg: "", isSuccess: false });
    try {
      await Api.post("/monthly-fee/pay", data);
      set({ isLoading: false, isSuccess: true });
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,
        errorMsg: error?.response?.data?.message || "Failed to accept payment",
      });
    }
  },

  Filters: async (searchParams) => {
    set({ isLoading: true, isError: false, errorMsg: "", isSuccess: false });
    try {
      const response = await Api.get("/monthly-fee/filters", { params: searchParams });
      set({
        monthlyFees: response.data.data,
        mountlyfeefilrter: searchParams,
        isLoading: false,
        isSuccess: true,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,
        errorMsg: error?.response?.data?.message || "Failed to filter monthly fees",
      });
    }
  },
}));
