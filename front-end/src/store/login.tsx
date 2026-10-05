import { Api, DEFAULT_ERROR_MSG } from "@/lib/api";
import type { Iloginresponse, ILoginresponse, IwhoamiResponse } from "@/types/login";
import type { IotpResponse, IUser, Otprequist } from "@/types/otp";
import { AxiosError } from "axios";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Loginstore {
  isloading: boolean;
  isError: boolean;
  Errormsg: string;
  issuccess: boolean;
  Accesstoken: string;
  Refeshtoken: string;
  user: IUser | null;

  loging: (data: ILoginresponse) => Promise<void>;
  verifyOtp: (data: Otprequist) => Promise<void>;
  WhoAMI: () => Promise<void>;
  logout: () => void;
}

export const useLoginStore = create<Loginstore>()(
  persist(
    (set) => ({
      isloading: false,
      isError: false,
      Errormsg: "",
      issuccess: false,
      Accesstoken: "",
      Refeshtoken: "",
      user: null,

      logout: () => {
        set({
          isloading: false,
          isError: false,
          Errormsg: "",
          issuccess: false,
          Accesstoken: "",
          Refeshtoken: "",
          user: null,
        });
      },

      loging: async (reqdata) => {
        set({
          isloading: true,
          isError: false,
          Errormsg: "",
          issuccess: false,
        });

        try {
          const response = await Api.post("/user/login", reqdata);
          const data: Iloginresponse = response.data;

          set({
            isloading: false,
            isError: false,
            issuccess: true,
            Errormsg: data.message || "Login successful. OTP has been sent.",
          });
        } catch (error) {
          let message = DEFAULT_ERROR_MSG;

          if (error instanceof AxiosError) {
            message = error.response?.data?.message || DEFAULT_ERROR_MSG;
          }

          set({
            isloading: false,
            isError: true,
            issuccess: false,
            Errormsg: message,
          });
        }
      },

      verifyOtp: async (reqdata) => {
        set({
          isloading: true,
          isError: false,
          Errormsg: "",
          issuccess: false,
        });

        try {
          const response = await Api.post("/user/verify-otp", reqdata);
          const data: IotpResponse = response.data;

          set({
            isloading: false,
            isError: false,
            Errormsg: "",
            Accesstoken: data.access_token,
            Refeshtoken: data.refresh_token,
            user: data.user,
          });
        } catch (error) {
          let message = DEFAULT_ERROR_MSG;

          if (error instanceof AxiosError) {
            message = error.response?.data?.message || DEFAULT_ERROR_MSG;
          }

          set({
            isloading: false,
            isError: true,
            issuccess: false,
            Errormsg: message,
          });
        }
      },

      WhoAMI: async () => {
        set({
          isloading: true,
          isError: false,
          Errormsg: "",
          issuccess: false,
        });

        try {
          const response = await Api.get("/user/whoami");
          const data: IwhoamiResponse = response.data;

          if (!data.Is_success) {
            set({
              isloading: false,
              isError: true,
              Errormsg: data.message || "Failed to get user data",
              issuccess: false,
            });

            return;
          }

          set({
            isloading: false,
            isError: false,
            Errormsg: "",
            issuccess: true,
            user: data.data,
          });
        } catch (error) {
          let message = DEFAULT_ERROR_MSG;

          if (error instanceof AxiosError) {
            if (error.response?.status === 401) {
              set({
                Accesstoken: "",
                Refeshtoken: "",
                user: null,
              });
            }

            message = error.response?.data?.message || DEFAULT_ERROR_MSG;
          }

          set({
            isloading: false,
            isError: true,
            issuccess: false,
            Errormsg: message,
          });
        }
      },
    }),
    {
      name: "login-storage",
    }
  )
);
