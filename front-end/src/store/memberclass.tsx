import { create } from "zustand";
import { Api } from "@/lib/api";
import type {
  Imemberclassres,
  memclass,
  Imemberclassrequist,
} from "@/types/memberclass";

interface MemberClassStore {
  memberclasses: memclass[];

  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;

  errorMessage: string;
  successMessage: string;

  ListMemberClasses: () => Promise<void>;

  createMemberClass: (data: Imemberclassrequist) => Promise<boolean>;

  deleteMemberClass: (id: number) => Promise<boolean>;
  deactivateMemberClass: (id: number) => Promise<boolean>;
  clearMessages: () => void;
}

export const useMemberClassStore =
  create<MemberClassStore>((set) => ({
    memberclasses: [],

    isLoading: false,
    isError: false,
    isSuccess: false,

    errorMessage: "",
    successMessage: "",
    ListMemberClasses: async () => {
      set({
        isLoading: true,
        isError: false,
        errorMessage: "",
      });

      try {
        const response =
          await Api.get<Imemberclassres>(
            "/member-class/list"
          );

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

    // =========================
    // CREATE
    // =========================
    createMemberClass: async (
      data: Imemberclassrequist
    ) => {
      set({
        isLoading: true,
        isError: false,
        isSuccess: false,
        errorMessage: "",
        successMessage: "",
      });

      try {
        const response = await Api.post(
          "/member-class/create",
          data
        );

        const newMemberClass =
          response.data.data;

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

        return true;
      } catch (error: any) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,

          errorMessage:
            error?.response?.data?.message ||
            "Failed to assign member to class",
        });

        return false;
      }
    },

    // =========================
    // DELETE
    // =========================
    deleteMemberClass: async (
      id: number
    ) => {
      set({
        isLoading: true,
        isError: false,
        errorMessage: "",
        successMessage: "",
      });

      try {
        const response = await Api.delete(
          `/member-class/delete/${id}`
        );

        set((state) => ({
          memberclasses:
            state.memberclasses.filter(
              (item) => item.id !== id
            ),

          isLoading: false,
          isSuccess: true,

          successMessage:
            response.data?.message ||
            "Member class deleted successfully",
        }));

        return true;
      } catch (error: any) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,

          errorMessage:
            error?.response?.data?.message ||
            "Failed to delete member class",
        });

        return false;
      }
    },

    // =========================
    // DEACTIVATE
    // =========================
    deactivateMemberClass: async (
      id: number
    ) => {
      set({
        isLoading: true,
        isError: false,
        errorMessage: "",
        successMessage: "",
      });

      try {
        const response = await Api.patch(
          `/member-class/deactivate/${id}`
        );

        set((state) => ({
          memberclasses:
            state.memberclasses.map((item) =>
              item.id === id
                ? {
                    ...item,
                    is_active: false,
                  }
                : item
            ),

          isLoading: false,
          isSuccess: true,

          successMessage:
            response.data?.message ||
            "Member class deactivated successfully",
        }));

        return true;
      } catch (error: any) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,

          errorMessage:
            error?.response?.data?.message ||
            "Failed to deactivate member class",
        });

        return false;
      }
    },

    // =========================
    // CLEAR MESSAGES
    // =========================
    clearMessages: () => {
      set({
        isError: false,
        isSuccess: false,
        errorMessage: "",
        successMessage: "",
      });
    },
  }));
