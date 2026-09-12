import { Api } from "@/lib/api";
import type {
  Itrainer,
  ITrainerres,
  Itrainerrequist,
} from "@/types/trianer";
import { AxiosError } from "axios";
import { create } from "zustand";

interface TrainerStore {
  trainers: Itrainer[];

  isLoading: boolean;
  isError: boolean;
  errorMessage: string;
  isSuccess: boolean;

  ListTrainers: () => Promise<void>;
  CreateTrainer: (data: Itrainerrequist) => Promise<void>;
  ClearError: () => void;
}

export const useTrainerStore = create<TrainerStore>((set) => ({
  trainers: [],

  isLoading: false,
  isError: false,
  errorMessage: "",
  isSuccess: false,

  // LIST TRAINERS
  ListTrainers: async () => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
      isSuccess: false,
    });

    try {
      const response = await Api.get("/trainer/list");

      const data: ITrainerres = response.data;

      if (!data.is_success) {
        set({
          isLoading: false,
          isError: true,
          errorMessage: data.message || "Failed to list trainers",
          isSuccess: false,
        });
        return;
      }

      set({
        trainers: data.data,
        isLoading: false,
        isSuccess: true,
      });
    } catch (error) {
      const err = error as AxiosError<any>;

      set({
        trainers: [],
        isLoading: false,
        isError: true,
        isSuccess: false,
        errorMessage:
          err.response?.data?.message ||
          "Failed to retrieve trainers",
      });
    }
  },

  // CREATE TRAINER
  CreateTrainer: async (data) => {
    set({
      isLoading: true,
      isError: false,
      errorMessage: "",
      isSuccess: false,
    });

    try {
      const response = await Api.post("/trainer/create",data);

      if (!response.data.is_success) {
        set({
          isLoading: false,
          isError: true,
          isSuccess: false,
          errorMessage:
            response.data.message || "Failed to create trainer",
        });
        return;
      }

      set({
        isLoading: false,
        isSuccess: true,
        isError: false,
        errorMessage: "",
      });

      // Refresh trainer list
      await useTrainerStore.getState().ListTrainers();
    } catch (error) {
      const err = error as AxiosError<any>;

      set({
        isLoading: false,
        isError: true,
        isSuccess: false,
        errorMessage:
          err.response?.data?.message ||
          "Failed to create trainer",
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
