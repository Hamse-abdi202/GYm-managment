import { useEffect, useState } from "react";
import { Eye, EyeOff, Lock, Mail, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import { useLoginStore } from "@/store/login";
import { AlertDestructive } from "@/component/utils/Errorcomponents";

const Login = () => {
  const navigate = useNavigate();

  const { loging, isloading, isError, Errormsg, issuccess } =
    useLoginStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter email and password");
      return;
    }

    await loging({
      email: email.trim(),
      password,
    });
  };

  useEffect(() => {
    if (isError) {
      toast.error(Errormsg || "Failed to login");
    }
    if (issuccess) {
      toast.success("successfuly logged")
      navigate("/auth/OTP")
    }
  }, [isError, Errormsg]);



  return (
    <div className="min-h-screen bg-black px-3 py-3 sm:px-5 sm:py-5 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-24px)] w-full max-w-7xl items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-black shadow-2xl sm:min-h-[calc(100vh-40px)]">
        <div className="grid min-h-[620px] w-full lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative hidden overflow-hidden lg:block">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('/gym-login.jpg')" }}
            />

            <div className="absolute inset-0 bg-black/70" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="px-8 pt-7 xl:px-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white">
                    <span className="text-sm font-black text-blue-950">
                      SF
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-bold leading-none text-white">
                      STAMINA
                    </p>

                    <p className="mt-1 text-[9px] font-semibold tracking-[2px] text-white/70">
                      FITNESS GYM
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 items-center justify-center px-8 text-center xl:px-10">
                <div className="max-w-lg">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-[3px] text-blue-400">
                    STAMINA FITNESS GYM
                  </p>

                  <h1 className="text-4xl font-black uppercase leading-tight tracking-wide text-white xl:text-5xl">
                    Welcome to
                    <br />
                    Stamina Fitness
                  </h1>

                  <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-white/70">
                    Manage your membership, classes, trainers and fitness
                    activities from one secure platform.
                  </p>

                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    {[
                      "Membership",
                      "Classes",
                      "Trainers",
                      "Attendance",
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-8 pb-7 xl:px-10">
                <p className="text-xs text-white/50">
                  © {new Date().getFullYear()} Stamina Fitness Gym
                </p>
              </div>
            </div>
          </div>

          <div className="flex min-h-[620px] items-center justify-center bg-black px-5 py-10 sm:px-8 md:px-12 lg:px-10 xl:px-14">
            <div className="w-full max-w-md">
              <div className="mb-8">
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex items-center gap-2 lg:hidden">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white">
                      <span className="text-xs font-black text-blue-950">
                        SF
                      </span>
                    </div>

                    <div>
                      <p className="text-sm font-bold leading-none text-white">
                        STAMINA
                      </p>

                      <p className="mt-1 text-[9px] font-semibold tracking-[2px] text-slate-500">
                        FITNESS GYM
                      </p>
                    </div>
                  </div>

                  <span className="ml-auto rounded-md border border-blue-900/50 bg-blue-950/40 px-4 py-2 text-[10px] font-bold uppercase tracking-wide text-blue-400">
                    Sign-in
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Welcome back
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Sign in to your Stamina Fitness Gym account.
                </p>
              </div>

              {isError && (
                <div className="mb-5">
                  <AlertDestructive
                    ErrorTitle="Login Failed"
                    ErrorDescription={
                      Errormsg || "Invalid email or password"
                    }
                  />
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Email
                  </label>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      disabled={isloading}
                      required
                      className="h-12 w-full rounded-md border border-slate-800 bg-neutral-950 pl-10 pr-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Password
                    </label>

                    <button
                      type="button"
                      onClick={() => navigate("/auth/Forgetpass")}
                      disabled={isloading}
                      className="text-[10px] font-semibold text-blue-500 transition hover:text-blue-400 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />

                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      disabled={isloading}
                      required
                      className="h-12 w-full rounded-md border border-slate-800 bg-neutral-950 pl-10 pr-11 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-700 focus:ring-1 focus:ring-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      disabled={isloading}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 transition hover:text-slate-300 disabled:opacity-50"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isloading}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-blue-950 text-sm font-semibold text-white transition hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isloading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    "Sign in"
                  )}
                </button>
              </form>

              <div className="my-7 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-900" />

                <span className="text-[10px] uppercase tracking-wider text-slate-600">
                  Secure Login
                </span>

                <div className="h-px flex-1 bg-slate-900" />
              </div>

              <p className="text-center text-xs leading-5 text-slate-600">
                Your account is protected with OTP verification.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;