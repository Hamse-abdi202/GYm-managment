import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useLoginStore } from "@/store/login";
import { AlertDestructive } from "@/component/utils/Errorcomponents";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const OTP = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyOtp, isloading, isError, Errormsg, issuccess } = useLoginStore();

  const [email] = useState(location.state?.email || "");
  const [code, setCode] = useState("");

  // Wuxuu hubinayaa haddii email-ku jirin inuu dib u celiyo user-ka
  useEffect(() => {
    if (!email) {
      toast.error("Fadlan marka hore geli email-kaaga");
      // navigate("/login");
    }
  }, [email, navigate]);

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!code) {
      return toast.error("Fadlan geli code-ka OTP-ga");
    }

    if (code.length < 6) {
      return toast.error("Code-ku waa inuu ahaadaa 6 rasiid");
    }

    await verifyOtp({ 
      email, 
      code // Haddii backend-ku Number rabo, u beddel: Number(code)
    });
  };

  useEffect(() => {
    if (isError) {
      toast.error(Errormsg || "Xaqiijintii OTP-ga way fashilantay");
    }
    if (issuccess) {
      toast.success("OTP-ga waa la xaqiijiyay!");
      navigate("/dashboard/Reports");
    }
  }, [isError, issuccess, Errormsg, navigate]);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900">
            <ShieldCheck className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Verify OTP</h1>
          <p className="mt-2 text-sm text-neutral-400">
            Geli code-ka xaqiijinta ee laguugu soo diray email-kaaga
          </p>
        </div>

        {isError && (
          <div className="mb-4">
            <AlertDestructive 
              ErrorTitle="Xaqiijintu Waa Fashilantay" 
              ErrorDescription={Errormsg || "Code-ka aad gelisay ma saxna"} 
            />
          </div>
        )}

        <form onSubmit={handleVerifyOtp} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 shadow-2xl">
          <div className="space-y-3">
            <Label htmlFor="otp" className="text-sm font-medium text-neutral-300">
              OTP Code
            </Label>
            <Input
              id="otp"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="0 0 0 0 0 0"
              maxLength={6}
              inputMode="numeric"
              disabled={isloading}
              className="h-12 border-neutral-700 bg-black text-center text-lg tracking-[0.5em] text-white placeholder:text-neutral-600 focus-visible:ring-white"
            />
          </div>

          <button
            type="submit"
            disabled={isloading}
            className="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-white text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isloading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Daaqdayaa...
              </>
            ) : (
              "Verify OTP"
            )}
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-neutral-600">Gym Management System</p>
      </div>
    </div>
  );
};

export default OTP;
