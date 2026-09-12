import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { useLoginStore } from "@/store/login";
import { AlertDestructive } from "@/component/utils/Errorcomponents";

const OTP = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    verifyOtp,
    isloading,
    isError,
    Errormsg,
    issuccess,
  } = useLoginStore();

  const [email] = useState(
    location.state?.email || ""
  );

  const [code, setCode] = useState("");

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!code) {
      toast.error("Please enter OTP code");
      return;
    }

    await verifyOtp({
      email,
      code,
    });
  };

  useEffect(() => {
    if (isError) {
      toast.error(Errormsg || "OTP verification failed");
    }

    if (issuccess) {
      toast.success("OTP verified successfully");
      navigate("");
    }
  }, [isError, issuccess, Errormsg, navigate]);

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Verify OTP
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Enter the verification code sent to your email
          </p>
        </div>

        {isError && (
          <div className="mb-4">
            <AlertDestructive
              ErrorTitle="Verification Failed"
              ErrorDescription={
                Errormsg || "Invalid OTP code"
              }
            />
          </div>
        )}

        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
          <form
            onSubmit={handleVerifyOtp}
            className="space-y-5"
          >

            {/* Email - hore ayaa loo soo geliyey */}
            <div>
              <label className="mb-2 block text-sm font-medium text-neutral-300">
                Email
              </label>

              <div className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-3 text-sm text-neutral-400">
                {email}
              </div>
            </div>

            {/* OTP */}
            <div>
              <label className="mb-2 block text-sm font-medium text-neutral-300">
                OTP Code
              </label>

              <input
                type="text"
                value={code}
                onChange={(e) => {
                  const value = e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 6);

                  setCode(value);
                }}
                placeholder="Enter OTP code"
                maxLength={6}
                inputMode="numeric"
                disabled={isloading}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 py-3 px-3 text-center text-lg tracking-[0.5em] text-white outline-none transition placeholder:text-neutral-600 focus:border-white disabled:cursor-not-allowed disabled:opacity-50"
                required
              />
            </div>

            {/* Verify */}
            <button
              type="submit"
              disabled={isloading}
              className="flex w-full items-center justify-center rounded-lg bg-white py-3 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isloading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Verify OTP"
              )}
            </button>

          </form>
        </div>

        <p className="mt-6 text-center text-xs text-neutral-600">
          Gym Management System
        </p>

      </div>
    </div>
  );
};

export default OTP;
