
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  GraduationCap,
  BriefcaseBusiness,
  Users,
  CheckCircle2,
  Building2,
  User,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  Puzzle
} from "lucide-react";
import Navbar from "../../layouts/Navbar";
import API_URL from "../../config/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Student",
    college: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const colleges = [
    "Lords Institute of Engineering & Technology",
    "Malla Reddy Engineering College",
    "CMR College of Engineering & Technology",
    "Vardhaman College of Engineering",
    "Gokaraju Rangaraju Institute of Engineering and Technology",
    "Muffakham Jah College of Engineering and Technology",
    "Vasavi College of Engineering",
    "Chaitanya Bharathi Institute of Technology",
    "JNTU Hyderabad",
    "Other"
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRoleChange = (role) => {
    setFormData({
      ...formData,
      role
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (!formData.college) {
      setError("Please select your college.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
  `${API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: formData.fullName,
            email: formData.email,
            password: formData.password,
            role: formData.role,
            college: formData.college
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      if (!data.token || !data.user) {
        throw new Error("Registration response is missing account details.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (formData.role === "Student") {
        navigate("/student/dashboard");
      } else if (formData.role === "Recruiter") {
        navigate("/recruiter/dashboard");
      } else if (formData.role === "TPO") {
        navigate("/tpo/dashboard");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    {
      value: "Student",
      title: "Student",
      description: "Explore opportunities",
      icon: GraduationCap
    },
    {
      value: "Recruiter",
      title: "Recruiter",
      description: "Discover talent",
      icon: BriefcaseBusiness
    },
    {
      value: "TPO",
      title: "Placement Coordinator",
      description: "Oversee placements",
      icon: Users
    }
  ];

  const inputClass =
    "w-full rounded-xl border border-[#E7EAF5] bg-[#F8F9FF] py-3 pl-11 pr-4 text-sm sm:py-3.5 sm:text-base text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-50";

  return (
    <>
      <Navbar />

      <div className="relative min-h-screen overflow-hidden bg-[#F6F8FF] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">

        {/* Background Effects */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[350px] w-[350px] rounded-full bg-blue-200/25 blur-[110px] sm:h-[450px] sm:w-[450px]" />

        <div className="pointer-events-none absolute -bottom-40 -right-32 h-[400px] w-[400px] rounded-full bg-purple-200/25 blur-[120px] sm:h-[500px] sm:w-[500px]" />

        <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-100/30 blur-[110px]" />

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Left Section - Desktop */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden flex-col justify-center lg:flex"
          >
            <div className="mb-10">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-200">
                  <BriefcaseBusiness size={24} />
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                  Place
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Sync
                  </span>
                </h1>
              </div>
            </div>

            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 shadow-sm">
              <Sparkles size={15} className="text-indigo-500" />
              <span className="text-xs font-bold tracking-wide text-indigo-600">
                CAMPUS RECRUITMENT, CONNECTED
              </span>
            </div>

            <h2 className="max-w-xl text-5xl font-extrabold leading-[1.15] tracking-tight text-slate-900 xl:text-6xl">
              Your next chapter starts{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                here.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-500">
              A shared space for students, recruiters and placement coordinators
              to stay connected throughout the campus recruitment journey.
            </p>

            <div className="mt-9 space-y-5">
              {[
                "Find opportunities that fit your profile",
                "Bring recruitment activities into one workspace",
                "Stay connected at every stage of placement"
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.12 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-white text-indigo-600 shadow-sm">
                    <CheckCircle2 size={18} />
                  </div>

                  <span className="text-sm font-medium text-slate-600">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 max-w-md rounded-3xl border border-indigo-100/80 bg-gradient-to-br from-white via-white to-indigo-50/80 p-6 shadow-[0_15px_45px_rgba(79,70,229,0.07)]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-100 text-indigo-600">
                <Puzzle size={21} />
              </div>

              <p className="text-lg font-bold tracking-tight text-slate-800">
                One campus. One connected experience.
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Bringing the people and processes behind campus placements
                together.
              </p>
            </div>
          </motion.div>

          {/* Registration Form */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto w-full max-w-[620px]"
          >
            <div className="rounded-[1.5rem] border border-white/90 bg-white/95 p-5 shadow-[0_25px_80px_rgba(51,65,125,0.10)] backdrop-blur-xl sm:rounded-[2rem] sm:p-8 lg:p-10">

              {/* Mobile Logo */}
              <div className="mb-7 flex items-center gap-3 lg:hidden">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-200 sm:h-11 sm:w-11">
                  <BriefcaseBusiness size={21} />
                </div>

                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Place
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Sync
                  </span>
                </h1>
              </div>

              {/* Heading */}
              <div className="mb-7 sm:mb-8">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600 sm:mb-3 sm:text-xs">
                  Create your account
                </p>

                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Get started.
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500 sm:mt-3 sm:text-base">
                  Set up your profile and find your place in the PlaceSync
                  ecosystem.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

                {/* Full Name */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-700 sm:text-sm">
                    Full Name
                  </label>

                  <div className="relative">
                    <User
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      size={17}
                    />

                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-700 sm:text-sm">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      size={17}
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* College */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-700 sm:text-sm">
                    Your College
                  </label>

                  <div className="relative">
                    <Building2
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      size={17}
                    />

                    <select
                      name="college"
                      value={formData.college}
                      onChange={handleChange}
                      required
                      className={`${inputClass} cursor-pointer appearance-none pr-10 ${
                        formData.college ? "text-slate-700" : "text-slate-400"
                      }`}
                    >
                      <option value="">Select your college</option>

                      {colleges.map((college) => (
                        <option key={college} value={college}>
                          {college}
                        </option>
                      ))}
                    </select>

                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* Role Selection */}
                <div>
                  <label className="mb-3 block text-xs font-semibold text-slate-700 sm:text-sm">
                    Registering as
                  </label>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                    {roles.map((role) => {
                      const Icon = role.icon;
                      const selected = formData.role === role.value;

                      return (
                        <button
                          type="button"
                          key={role.value}
                          onClick={() => handleRoleChange(role.value)}
                          aria-pressed={selected}
                          className={`relative rounded-xl border p-3 text-left transition-all duration-200 sm:rounded-2xl sm:p-4 ${
                            selected
                              ? "border-indigo-300 bg-gradient-to-br from-indigo-50 to-purple-50 shadow-[0_5px_20px_rgba(99,102,241,0.10)]"
                              : "border-slate-200 bg-[#FAFBFF] hover:border-indigo-200 hover:bg-indigo-50/40"
                          }`}
                        >
                          {selected && (
                            <CheckCircle2
                              size={16}
                              className="absolute right-3 top-3 text-indigo-600"
                            />
                          )}

                          <div
                            className={`mb-2 flex h-9 w-9 items-center justify-center rounded-xl sm:mb-3 sm:h-10 sm:w-10 ${
                              selected
                                ? "bg-white text-indigo-600 shadow-sm"
                                : "bg-slate-100 text-slate-400"
                            }`}
                          >
                            <Icon size={20} />
                          </div>

                          <p
                            className={`text-sm font-bold ${
                              selected ? "text-indigo-700" : "text-slate-700"
                            }`}
                          >
                            {role.title}
                          </p>

                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {role.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Password Fields */}
                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-700 sm:text-sm">
                      Password
                    </label>

                    <div className="relative">
                      <Lock
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={17}
                      />

                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Create password"
                        autoComplete="new-password"
                        required
                        minLength={6}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-700 sm:text-sm">
                      Confirm Password
                    </label>

                    <div className="relative">
                      <Lock
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={17}
                      />

                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Re-enter password"
                        autoComplete="new-password"
                        required
                        minLength={6}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs font-medium text-red-600 sm:text-sm"
                  >
                    {error}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-200 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:py-4 sm:text-base"
                >
                  {loading ? "Creating Account..." : "Create Account"}

                  {!loading && (
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}
                </button>
              </form>

              {/* Login Link */}
              <div className="mt-6 border-t border-slate-100 pt-5 text-center sm:mt-8 sm:pt-6">
                <p className="text-xs text-slate-500 sm:text-sm">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-bold text-indigo-600 transition hover:text-purple-600"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>

            {/* Footer */}
            <p className="mt-5 text-center text-[11px] font-medium text-slate-400 sm:mt-6 sm:text-xs">
              © 2026 PlaceSync. All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default Register;
