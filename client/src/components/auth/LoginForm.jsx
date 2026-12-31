
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Mail,
  LockKeyhole,
  Sparkles,
  GraduationCap,
  Building2,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { motion } from "framer-motion";

function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      console.log("Login successful:", data);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "Student") {
        navigate("/student/dashboard");
      } else if (data.user.role === "Recruiter") {
        navigate("/recruiter/dashboard");
      } else if (data.user.role === "TPO") {
        navigate("/tpo/dashboard");
      } else {
        setError("Your account role is not recognised.");
      }

    } catch (error) {
      console.error("Login error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F7F8FF] px-5 py-8 sm:px-8 sm:py-12 lg:px-12">

      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-blue-200/40 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-purple-200/40 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center sm:min-h-[calc(100vh-6rem)]">

        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-20">

          {/* LEFT BRAND SECTION */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto w-full max-w-xl"
          >

            {/* Logo */}

            <Link
              to="/"
              className="mb-9 inline-flex items-center gap-3 sm:mb-14"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-200 sm:h-12 sm:w-12 sm:rounded-2xl">
                <Briefcase size={22} />
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
                Place
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Sync
                </span>
              </h1>
            </Link>

            {/* Heading */}

            <div className="mb-7 sm:mb-8">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-2 text-xs font-semibold text-blue-600 shadow-sm sm:mb-6 sm:px-4 sm:text-sm">
                <Sparkles size={15} />
                Your placement journey starts here
              </div>

              <h2 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-800 sm:text-5xl lg:text-6xl">
                Welcome Back.

                <span className="mt-2 block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                  Your Future Awaits.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-base leading-7 text-slate-500 sm:mt-7 sm:text-lg sm:leading-8">
                Sign in to your PlaceSync account and continue your
                journey towards smarter campus placements and better
                career opportunities.
              </p>
            </div>

            {/* Feature Highlights */}

            <div className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">

              <div className="flex items-center gap-3 sm:gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 sm:h-12 sm:w-12">
                  <GraduationCap size={22} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                    Student Opportunities
                  </h3>

                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    Explore jobs and track your applications.
                  </p>
                </div>

                <CheckCircle2
                  className="ml-auto shrink-0 text-green-500"
                  size={19}
                />
              </div>

              <div className="flex items-center gap-3 sm:gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600 sm:h-12 sm:w-12">
                  <Building2 size={22} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                    Connected Recruitment
                  </h3>

                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    Connect recruiters and placement teams.
                  </p>
                </div>

                <CheckCircle2
                  className="ml-auto shrink-0 text-green-500"
                  size={19}
                />
              </div>

              <div className="flex items-center gap-3 sm:gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600 sm:h-12 sm:w-12">
                  <ShieldCheck size={22} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                    Intelligent Platform
                  </h3>

                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    AI-powered resume insights and smarter tracking.
                  </p>
                </div>

                <CheckCircle2
                  className="ml-auto shrink-0 text-green-500"
                  size={19}
                />
              </div>

            </div>

            {/* Bottom Tagline */}

            <div className="mt-9 border-t border-slate-200 pt-6 sm:mt-12 sm:pt-7">
              <p className="text-xs font-medium text-slate-400 sm:text-sm">
                Connecting talent with opportunity.
              </p>
            </div>

          </motion.div>

          {/* RIGHT LOGIN CARD */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-lg"
          >

            {/* Card Glow */}

            <div className="absolute -inset-3 rounded-[35px] bg-gradient-to-r from-blue-200/50 via-purple-200/50 to-cyan-200/50 blur-2xl" />

            <div className="relative rounded-[25px] border border-white bg-white p-6 shadow-[0_25px_80px_rgba(79,70,229,0.12)] sm:rounded-[30px] sm:p-9 lg:p-11">

              {/* Form Heading */}

              <div className="mb-7 sm:mb-9">

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-200 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                  <LockKeyhole size={23} />
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
                  Sign In
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500 sm:mt-3 sm:text-base sm:leading-7">
                  Welcome back! Enter your credentials to access
                  your PlaceSync account.
                </p>
              </div>

              {/* Error Message */}

              {error && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-3 text-xs text-red-600 sm:p-4 sm:text-sm"
                >
                  <span className="font-bold">!</span>
                  <p>{error}</p>
                </div>
              )}

              {/* Login Form */}

              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

                {/* Email */}

                <div>

                  <label className="mb-2 block text-xs font-semibold text-slate-700 sm:text-sm">
                    Email Address
                  </label>

                  <div className="relative">

                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50 sm:py-4 sm:pl-12 sm:text-base"
                      required
                    />

                  </div>
                </div>

                {/* Password */}

                <div>

                  <div className="mb-2 flex items-center justify-between">

                    <label className="block text-xs font-semibold text-slate-700 sm:text-sm">
                      Password
                    </label>

                  </div>

                  <div className="relative">

                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          password: e.target.value,
                        })
                      }
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50 sm:py-4 sm:pl-12 sm:text-base"
                      required
                    />

                  </div>
                </div>

                {/* Submit Button */}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 sm:py-4 sm:text-base"
                >
                  {loading ? "Signing in..." : "Sign In"}

                  {!loading && (
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}
                </button>

              </form>

              {/* Register Link */}

              <div className="mt-7 border-t border-slate-100 pt-6 text-center sm:mt-8 sm:pt-7">

                <p className="text-xs text-slate-500 sm:text-sm">
                  Don't have an account?{" "}

                  <Link
                    to="/register"
                    className="font-bold text-blue-600 transition hover:text-purple-600"
                  >
                    Create an account
                  </Link>
                </p>

              </div>

            </div>

            {/* Security Note */}

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400 sm:mt-6 sm:text-sm">
              <ShieldCheck size={15} />
              Secure access to your PlaceSync account
            </div>

          </motion.div>

        </div>
      </div>
    </div>
  );
}

export default LoginForm;
