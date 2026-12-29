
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
    <div className="relative min-h-screen overflow-hidden bg-[#F7F8FF] px-5 py-12 sm:px-8 lg:px-12">

      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-blue-200/40 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-purple-200/40 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl items-center">

        <div className="grid w-full items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT BRAND SECTION */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto w-full max-w-xl"
          >

            {/* Logo */}

            <Link to="/" className="mb-14 inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-200">
                <Briefcase size={24} />
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-800">
                Place
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Sync
                </span>
              </h1>
            </Link>

            {/* Heading */}

            <div className="mb-8">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-600 shadow-sm">
                <Sparkles size={16} />
                Your placement journey starts here
              </div>

              <h2 className="text-5xl font-extrabold leading-[1.15] tracking-tight text-slate-800 sm:text-6xl">
                Welcome Back.

                <span className="mt-3 block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                  Your Future Awaits.
                </span>
              </h2>

              <p className="mt-7 max-w-lg text-lg leading-8 text-slate-500">
                Sign in to your PlaceSync account and continue your
                journey towards smarter campus placements and better
                career opportunities.
              </p>
            </div>

            {/* Feature Highlights */}

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <GraduationCap size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Student Opportunities
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Explore jobs and track your applications.
                  </p>
                </div>

                <CheckCircle2 className="ml-auto text-green-500" size={20} />
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <Building2 size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Connected Recruitment
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Connect recruiters and placement teams.
                  </p>
                </div>

                <CheckCircle2 className="ml-auto text-green-500" size={20} />
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600">
                  <ShieldCheck size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Intelligent Platform
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    AI-powered resume insights and smarter tracking.
                  </p>
                </div>

                <CheckCircle2 className="ml-auto text-green-500" size={20} />
              </div>

            </div>

            {/* Bottom Tagline */}

            <div className="mt-12 border-t border-slate-200 pt-7">
              <p className="text-sm font-medium text-slate-400">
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

            <div className="relative rounded-[30px] border border-white bg-white p-8 shadow-[0_25px_80px_rgba(79,70,229,0.12)] sm:p-11">

              {/* Form Heading */}

              <div className="mb-9">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-200">
                  <LockKeyhole size={25} />
                </div>

                <h2 className="text-3xl font-extrabold tracking-tight text-slate-800">
                  Sign In
                </h2>

                <p className="mt-3 leading-7 text-slate-500">
                  Welcome back! Enter your credentials to access
                  your PlaceSync account.
                </p>
              </div>

              {/* Error Message */}

              {error && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                  <span className="font-bold">!</span>
                  <p>{error}</p>
                </div>
              )}

              {/* Login Form */}

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Email */}

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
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
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                      required
                    />
                  </div>
                </div>

                {/* Password */}

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="block text-sm font-semibold text-slate-700">
                      Password
                    </label>
                  </div>

                  <div className="relative">
                    <LockKeyhole
                      size={19}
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
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-4 font-bold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Signing in..." : "Sign In"}

                  {!loading && (
                    <ArrowRight
                      size={19}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}
                </button>

              </form>

              {/* Register Link */}

              <div className="mt-8 border-t border-slate-100 pt-7 text-center">
                <p className="text-sm text-slate-500">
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

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400">
              <ShieldCheck size={16} />
              Secure access to your PlaceSync account
            </div>

          </motion.div>

        </div>
      </div>
    </div>
  );
}

export default LoginForm;
