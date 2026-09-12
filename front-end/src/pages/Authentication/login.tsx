 import { useEffect, useState } from "react";
import { Loader2, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import { useLoginStore } from "@/store/login";
import { AlertDestructive } from "@/component/utils/Errorcomponents";

const Login = () => {
  const navigate = useNavigate();

  const {
    loging,
    isloading,
    isError,
    Errormsg,
    issuccess,
  } = useLoginStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    await loging({
      email,
      password,
    });
  };

  useEffect(() => {
    if (isError) {
      toast.error(Errormsg || "Failed to login");
    }

    if (issuccess) {
      toast.success("Login successful. OTP has been sent.");

      navigate("/dashboard");
    }
  }, [isError, issuccess, Errormsg, navigate]);

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Login to your gym management account
          </p>
        </div>

        {/* Error */}
        {isError && (
          <div className="mb-4">
            <AlertDestructive
              ErrorTitle="Login Failed"
              ErrorDescription={
                Errormsg || "Invalid email or password"
              }
            />
          </div>
        )}

        {/* Card */}
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-neutral-300">
                Email
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hamse@example.com"
                  disabled={isloading}
                  className="w-full rounded-lg border border-neutral-700 bg-neutral-950 py-3 pl-10 pr-3 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-white disabled:cursor-not-allowed disabled:opacity-50"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-neutral-300">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password1234"
                  disabled={isloading}
                  className="w-full rounded-lg border border-neutral-700 bg-neutral-950 py-3 pl-10 pr-11 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-white disabled:cursor-not-allowed disabled:opacity-50"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isloading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white disabled:cursor-not-allowed"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isloading}
              className="flex w-full items-center justify-center rounded-lg bg-white py-3 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isloading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </button>

          </form>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-neutral-600">
          Gym Management System
        </p>

      </div>
    </div>
  );
};

export default Login;
