import { Api } from "@/lib/api";
import type { Iclass, Iclasscreate } from "@/types/class";
import { create } from "zustand";


interface ClassStore {
  classes: Iclass[];

  isLoading:boolean;
  isError:boolean;
  isSuccess:boolean;

  errorMessage: string;
  successMessage: string;

  Listclasses: () => void;
  createClass: (data: Iclasscreate) => void;
  deleteClass: (id: number) => void;
  deactivateClass: (id: number) =>void ;

  clearMessages: () => void;
}

export const useClassStore = create<ClassStore>((set) => ({
  classes: [],

  isLoading: false,
  isError: false,
  isSuccess: false,

  errorMessage: "",
  successMessage: "",

  
  Listclasses: async () => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await Api.get("/class-shift/list");

      set({
        classes: response.data.data || [],
        isLoading: false,
        isSuccess: true,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,
        errorMessage:
          error?.response?.data?.message ||
          "Failed to fetch classes",
      });
    }
  },

  
  createClass: async (data) => {
    set({
      isLoading: true,
      isError: false,
      isSuccess: false,
      errorMessage: "",
      successMessage: "",
    });

    try {
      const response =await Api.post("/class-shift/create",data);

      const newClass = response.data.data;

      set((state) => ({
        classes: [...state.classes, newClass],

        isLoading: false,
        isSuccess: true,

        successMessage:
          response.data.message ||
          "Class created successfully",
      }));

      return true;
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,
        isSuccess: false,

        errorMessage:
          error?.response?.data?.message ||
          "Failed to create class",
      });

      return false;
    }
  },

  // =========================
  // DELETE CLASS
  // =========================
  deleteClass: async (id: number) => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
    });

    try {
      const response = await Api.delete(
        `/class/delete/${id}`
      );

      set((state) => ({
        classes: state.classes.filter(
          (item) => item.id !== id
        ),

        isLoading: false,
        isSuccess: true,

        successMessage:
          response.data?.message ||
          "Class deleted successfully",
      }));

      return true;
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,

        errorMessage:
          error?.response?.data?.message ||
          "Failed to delete class",
      });

      return false;
    }
  },

  // =========================
  // DEACTIVATE CLASS
  // =========================
  deactivateClass: async (id: number) => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
      successMessage: "",
    });

    try {
      const response = await Api.patch(
        `/class/deactivate/${id}`
      );

      set((state) => ({
        classes: state.classes.map((item) =>
          item.id === id
            ? {
                ...item,
                Isactive: false,
              }
            : item
        ),

        isLoading: false,
        isSuccess: true,

        successMessage:
          response.data?.message ||
          "Class deactivated successfully",
      }));

      return true;
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,

        errorMessage:
          error?.response?.data?.message ||
          "Failed to deactivate class",
      });

      return false;
    }
  },
  clearMessages: () => {
    set({
      isError: false,
      isSuccess: false,
      errorMessage: "",
      successMessage: "",
    });
  },
}));