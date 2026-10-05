import { create } from "zustand";
import { Api } from "@/lib/api";
import type {
  memclass,
  Imemberclassrequist,
} from "@/types/memberclass";
import { AxiosError } from "axios";

interface MemberClassStore {
  memberclasses: memclass[];
  report: memclass[];

  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;

  errorMessage: string;
  successMessage: string;

  ListMemberClasses: () => void;

  createMemberClass: (data: Imemberclassrequist) => void;

  deleteMemberClass: (id: string) => void;

  deactivateMemberClass: (id: string) => void;

  activateMemberClass: (id: string) => void;
}

export const useMemberClassStore = create<MemberClassStore>(
  (set) => ({
    memberclasses: [],
    report: [],

    isLoading: false,
    isError: false,
    isSuccess: false,

    errorMessage: "",
    successMessage: "",

    ListMemberClasses: async () => {
      set({
        isLoading: true,
        isError: false,
        isSuccess: false,
        errorMessage: "",
      });

      try {
        const response = await Api.get( "/member-class/list");
        set({
          memberclasses: response.data.data || [],
          isLoading: false,
          isSuccess: true,
        });
      } catch (error: any) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,
          errorMessage:
            error?.response?.data?.message ||
            "Failed to fetch member classes",
        });
      }
    },

    createMemberClass: async (data) => {
      set({
        isLoading: true,
        isError: false,
        isSuccess: false,
        errorMessage: "",
        successMessage: "",
      });

      try {
        const response = await Api.post("/member-class/create", data);

        const newMemberClass = response.data.data;

        set((state) => ({
          memberclasses: [
            ...state.memberclasses,
            newMemberClass,
          ],
          isLoading: false,
          isSuccess: true,
          successMessage:
            response.data.message ||
            "Member assigned to class successfully",
        }));
      } catch (error: any) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,
          errorMessage:
            error?.response?.data?.message ||
            "Failed to assign member to class",
        });
      }
    },

    deleteMemberClass: async (id) => {
      set({
        isLoading: true,
        isError: false,
        isSuccess: false,
        errorMessage: "",
      });

      try {
        const response = await Api.delete(
          `/member-class/delete/${id}`
        );

        set((state) => ({
          memberclasses: state.memberclasses.filter(
            (item) => item.id.toString() !== id
          ),
          report: state.report.filter(
            (item) => item.id.toString() !== id
          ),
          isLoading: false,
          isSuccess: true,
          successMessage:
            response.data.message ||
            "Member class deleted successfully",
        }));
      } catch (error) {
        if (error instanceof AxiosError) {
          set({
            isLoading: false,
            isError: true,
            isSuccess: false,
            errorMessage:
              error.response?.data?.message ||
              "Failed to delete member class",
          });
        }
      }
    },

    deactivateMemberClass: async (id) => {
      set({
        isLoading: true,
        isError: false,
        isSuccess: false,
        errorMessage: "",
      });

      try {
        const response = await Api.put(
          `/member-class/deactivate/${id}`
        );

        set((state) => ({
          memberclasses: state.memberclasses.map(
            (item) =>
              item.id.toString() === id
                ? { ...item, is_active: false }
                : item
          ),
          report: state.report.map(
            (item) =>
              item.id.toString() === id
                ? { ...item, is_active: false }
                : item
          ),
          isLoading: false,
          isSuccess: true,
          successMessage:
            response.data.message ||
            "Member class deactivated successfully",
        }));
      } catch (error: any) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,
          errorMessage:
            error?.response?.data?.message ||
            "Failed to deactivate member class",
        });
      }
    },

    activateMemberClass: async (id) => {
      set({
        isLoading: true,
        isError: false,
        isSuccess: false,
        errorMessage: "",
        successMessage: "",
      });

      try {
        const response = await Api.put(
          `/member-class/activate/${id}`
        );

        set((state) => ({
          memberclasses: state.memberclasses.map(
            (item) =>
              item.id.toString() === id
                ? { ...item, is_active: true }
                : item
          ),
          report: state.report.map(
            (item) =>
              item.id.toString() === id
                ? { ...item, is_active: true }
                : item
          ),
          isLoading: false,
          isSuccess: true,
          successMessage:
            response.data.message ||
            "Member class activated successfully",
        }));
      } catch (error) {
        if(error instanceof AxiosError)
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,
          errorMessage:
            error?.response?.data?.message ||
            "Failed to activate member class",
        });
      }
    },
  })
);