import { Api, DEFAULT_ERROR_MSG } from "@/lib/api";
import { AxiosError } from "axios";
import { create } from "zustand";

import type {
  IAttendance,
  IAttendanceListResponse,
  ICreateAttendance,
  IUpdateAttendance,
} from "@/types/attendance";

interface AttendanceState {
  attendance: IAttendance | null;
  attendances: IAttendance[];

  isLoading: boolean;
  isListLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  errorMessage: string;

  createAttendance: (request: ICreateAttendance) => Promise<boolean>;
  listAttendance: () => Promise<boolean>;
  getAttendanceById: (id: number) => Promise<boolean>;
  getAttendanceByMember: (memberId: number) => Promise<boolean>;
  getAttendanceByDate: (date: string) => Promise<boolean>;
  getAttendanceByClass: (classShiftId: number) => Promise<boolean>;

  updateAttendance: (id: number,request: IUpdateAttendance) => Promise<boolean>;
  deleteAttendance: (id: number) => Promise<boolean>;
  checkoutAttendance: (id: number) => Promise<boolean>;

  reset: () => void;
}

export const useAttendanceStore = create<AttendanceState>((set) => ({
  attendance: null,
  attendances: [],

  isLoading: false,
  isListLoading: false,
  isSuccess: false,
  isError: false,
  errorMessage: "",

  createAttendance: async (request) => {
    set({
      isLoading: true,
      isSuccess: false,
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await Api.post("/attendance/create",request);

      set({
        attendance: response.data.data,
        isLoading: false,
        isSuccess: true,
        isError: false,
      });

      return true;
    } catch (error) {
      if (error instanceof AxiosError) {
        set({
          isLoading: false,
          isError: true,
          errorMessage:
            error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
      }

      return false;
    }
  },

  listAttendance: async () => {
    set({
      isListLoading: true,
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await Api.get("/attendance/list");

      set({
        attendances: response.data.data,
        isListLoading: false,
        isError: false,
      });

      return true;
    } catch (error) {
      if (error instanceof AxiosError) {
        set({
          isListLoading: false,
          isError: true,
          errorMessage:
            error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
      }

      return false;
    }
  },

  getAttendanceById: async (id) => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await Api.get(`/attendance/list/${id}`);

      set({
        attendance: response.data.data,
        isLoading: false,
        isError: false,
      });

      return true;
    } catch (error) {
      if (error instanceof AxiosError) {
        set({
          isLoading: false,
          isError: true,
          errorMessage:
            error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
      }

      return false;
    }
  },

  getAttendanceByMember: async (memberId) => {
    set({
      isListLoading: true,
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await Api.get<IAttendanceListResponse>(`/attendance/member/${memberId}`);

      set({
        attendances: response.data.data,
        isListLoading: false,
        isError: false,
      });

      return true;
    } catch (error) {
      if (error instanceof AxiosError) {
        set({
          isListLoading: false,
          isError: true,
          errorMessage:
            error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
      }

      return false;
    }
  },

  getAttendanceByDate: async (date) => {
    set({
      isListLoading: true,
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await Api.get(`/attendance/date/${date}`);

      set({
        attendances: response.data.data,
        isListLoading: false,
        isError: false,
      });

      return true;
    } catch (error) {
      if (error instanceof AxiosError) {
        set({
          isListLoading: false,
          isError: true,
          errorMessage:
            error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
      }

      return false;
    }
  },

  getAttendanceByClass: async (classShiftId) => {
    set({
      isListLoading: true,
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await Api.get(
        `/attendance/class/${classShiftId}`
      );

      set({
        attendances: response.data.data,
        isListLoading: false,
        isError: false,
      });

      return true;
    } catch (error) {
      if (error instanceof AxiosError) {
        set({
          isListLoading: false,
          isError: true,
          errorMessage:
            error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
      }

      return false;
    }
  },

  updateAttendance: async (id, request) => {
    set({
      isLoading: true,
      isSuccess: false,
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await Api.put(`/attendance/update/${id}`,request);

      set({
        attendance: response.data.data,
        isLoading: false,
        isSuccess: true,
        isError: false,
      });

      return true;
    } catch (error) {
      if (error instanceof AxiosError) {
        set({
          isLoading: false,
          isError: true,
          errorMessage:
            error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
      }

      return false;
    }
  },

  deleteAttendance: async (id) => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
    });

    try {
      await Api.delete(`/attendance/delete/${id}`);

      set({
        attendances: [],
        isLoading: false,
        isSuccess: true,
        isError: false,
      });

      return true;
    } catch (error) {
      if (error instanceof AxiosError) {
        set({
          isLoading: false,
          isError: true,
          errorMessage:
            error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
      }

      return false;
    }
  },

  checkoutAttendance: async (id) => {
    set({
      isLoading: true,
      isSuccess: false,
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await Api.put( `/attendance/checkout/${id}`);

      set({
        attendance: response.data.data,
        isLoading: false,
        isSuccess: true,
        isError: false,
      });

      return true;
    } catch (error) {
      if (error instanceof AxiosError) {
        set({
          isLoading: false,
          isError: true,
          errorMessage:
            error.response?.data?.message || DEFAULT_ERROR_MSG,
        });
      }

      return false;
    }
  },

  reset: () => {
    set({
      attendance: null,
      attendances: [],
      isLoading: false,
      isListLoading: false,
      isSuccess: false,
      isError: false,
      errorMessage: "",
    });
  },
}));
