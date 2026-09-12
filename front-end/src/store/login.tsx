import { Api, DEFAULT_ERROR_MSG } from "@/lib/api";
import type { Iloginresponse, ILoginresponse } from "@/types/login";
import type { IUser, Otprequist } from "@/types/otp";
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

      logout: () =>
        set({
          Accesstoken: "",
          Refeshtoken: "",
          user: null,
          issuccess: false,
        }),

      // LOGIN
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
            Errormsg:
              data.message || "Login successful. OTP has been sent.",
          });
        } catch (error) {
          if (error instanceof AxiosError) {
            set({
              isloading: false,
              isError: true,
              issuccess: false,
              Errormsg:
                error.response?.data?.message || DEFAULT_ERROR_MSG,
            });
          } else {
            set({
              isloading: false,
              isError: true,
              issuccess: false,
              Errormsg: DEFAULT_ERROR_MSG,
            });
          }
        }
      },

      // VERIFY OTP
      verifyOtp: async (reqdata) => {
        set({
          isloading: true,
          isError: false,
          Errormsg: "",
          issuccess: false,
        });

        try {
          const response = await Api.post("/user/verify-otp", reqdata);

          const data = response.data;

          console.log("XOGTA KA SOO BAXDAY VERIFY-OTP:", data);

          const token =
            data?.access_token ||
            data?.data?.access_token ||
            data?.data?.Accesstoken ||
            data?.Accesstoken ||
            data?.token ||
            "";

          const rToken =
            data?.refresh_token ||
            data?.data?.refresh_token ||
            data?.data?.Refeshtoken ||
            data?.Refeshtoken ||
            data?.refreshToken ||
            "";

          const userData =
            data?.user ||
            data?.data?.user ||
            null;

          set({
            isloading: false,
            isError: false,
            Errormsg: "",
            issuccess: true,
            Accesstoken: token,
            Refeshtoken: rToken,
            user: userData,
          });
        } catch (error) {
          if (error instanceof AxiosError) {
            set({
              isloading: false,
              isError: true,
              issuccess: false,
              Errormsg:
                error.response?.data?.message || DEFAULT_ERROR_MSG,
            });
          } else {
            set({
              isloading: false,
              isError: true,
              issuccess: false,
              Errormsg: DEFAULT_ERROR_MSG,
            });
          }
        }
      },

      // WHO AM I
      WhoAMI: async () => {
        set({
          isloading: true,
          isError: false,
          Errormsg: "",
          issuccess: false,
        });

        try {
          const response = await Api.get("/user/whoami");

          const data = response.data?.data || response.data;

          set({
            isloading: false,
            isError: false,
            Errormsg: "",
            issuccess: true,
            user: data,
          });
        } catch (error) {
          if (error instanceof AxiosError) {
            if (error.response?.status === 401) {
              set({
                Accesstoken: "",
                Refeshtoken: "",
                user: null,
              });
            }

            set({
              isloading: false,
              isError: true,
              issuccess: false,
              Errormsg:
                error.response?.data?.message || DEFAULT_ERROR_MSG,
            });
          } else {
            set({
              isloading: false,
              isError: true,
              issuccess: false,
              Errormsg: DEFAULT_ERROR_MSG,
            });
          }
        }
      },
    }),
    {
      name: "login-storage",
    }
  )
);
