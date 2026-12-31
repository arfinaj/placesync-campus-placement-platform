
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  Sparkles,
  PlusCircle,
  CalendarDays,
  Building2,
  MapPin,
  FileText,
  IndianRupee,
  GraduationCap,
  Clock,
  ArrowLeft,
  CheckCircle2,
  Users,
} from "lucide-react";
import API_URL from "../../config/api";

function CreateJob() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    company: "",
    title: "",
    description: "",
    location: "",
    jobType: "Full-time",
    salary: "",
    minCGPA: "",
    branches: "",
    deadline: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user") || "{}")
  );

  const navItems = [
    { name: "Dashboard", icon: "⌂", path: "/recruiter/dashboard" },
    { name: "My Jobs", icon: "▤", path: "/recruiter/my-jobs" },
    { name: "Post Jobs", icon: "＋", path: "/recruiter/createjob" },
    { name: "Interviews", icon: "◷", path: "/recruiter/interviews" },
    { name: "Profile", icon: "◉", path: "/recruiter/my" },
  ];

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNavigation = (path) => {
    setIsSidebarOpen(false);
    navigate(path);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

   const response = await fetch(`${API_URL}/api/jobs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          company: formData.company,
          title: formData.title,
          description: formData.description,
          location: formData.location,
          jobType: formData.jobType,
          salary: formData.salary,
          minCGPA: Number(formData.minCGPA),
          branches: formData.branches
            .split(",")
            .map((branch) => branch.trim())
            .filter(Boolean),
          deadline: formData.deadline,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to create job");
        return;
      }

      navigate("/recruiter/my-jobs");
    } catch (error) {
      console.error("Create job error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 sm:px-4 sm:py-3.5";

  const labelClass = "mb-2 block text-xs font-semibold text-slate-700 sm:text-sm";

  return (
    <div className="min-h-screen bg-[#F6F8FF] text-slate-800">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />
        <div className="absolute bottom-0 left-64 h-80 w-80 rounded-full bg-blue-200/20 blur-3xl" />
      </div>

      {/* Mobile header */}
      <header className="sticky top-0 z-40 flex h-[54px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-3 shadow-sm backdrop-blur-lg md:hidden">
        <button
          onClick={() => navigate("/recruiter/dashboard")}
          className="flex items-center gap-2"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white">
            <BriefcaseBusiness size={17} />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            Place<span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Sync</span>
          </span>
        </button>

        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700"
          aria-label="Toggle navigation"
        >
          {isSidebarOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </header>

      {/* Mobile backdrop */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[190px] flex-col overflow-hidden border-r border-[#E9EDF7] bg-white px-2.5 py-2 shadow-[4px_0_25px_rgba(31,54,100,0.08)] transition-transform duration-300 ease-in-out min-[380px]:w-[205px] sm:w-64 sm:px-5 sm:py-4 md:z-30 md:translate-x-0 md:shadow-[4px_0_25px_rgba(31,54,100,0.03)] ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-5 shrink-0 px-1 sm:mb-9 sm:px-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-md sm:h-10 sm:w-10 sm:rounded-xl">
              <BriefcaseBusiness size={19} />
            </div>

            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Place
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Sync
              </span>
            </h1>
          </div>

          <div className="mt-2 flex items-center gap-1.5 sm:mt-3 sm:gap-2">
            <span className="rounded-md border border-purple-100 bg-purple-50 px-2 py-1 text-[8px] font-black tracking-[0.12em] text-purple-700 sm:px-2.5 sm:text-[9px]">
              RECRUITER
            </span>
            <span className="text-[9px] font-medium text-slate-400 sm:text-[10px]">
              Hiring workspace
            </span>
          </div>
        </div>

        <p className="mb-2 shrink-0 px-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:mb-4 sm:text-[10px] sm:tracking-[0.2em]">
          Recruiter workspace
        </p>

        <nav className="shrink-0 space-y-1 sm:space-y-2">
          {navItems.map((item) => {
            const isActive = item.path === location.pathname;

            return (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.path)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs transition sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm ${
                  isActive
                    ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm"
                    : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <span className="w-4 text-center text-sm sm:w-5 sm:text-lg">
                  {item.icon}
                </span>
                {item.name}
                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-purple-500" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom section - always visible */}
        <div className="mt-auto shrink-0 pt-2">
          <div className="rounded-xl border border-purple-100 bg-gradient-to-br from-blue-50 to-purple-50 p-2.5 sm:rounded-2xl sm:p-4">
            <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-white text-purple-600 shadow-sm sm:mb-3 sm:h-9 sm:w-9 sm:rounded-xl">
              <Sparkles size={16} />
            </div>

            <p className="text-[11px] font-semibold leading-tight text-[#263858] sm:text-sm">
              Build your dream team
            </p>

            <p className="mt-1 text-[9px] leading-4 text-slate-500 sm:mt-2 sm:text-xs sm:leading-5">
              Discover talent and connect with future professionals.
            </p>

            <div className="mt-2 border-t border-purple-100 pt-2 sm:mt-4 sm:pt-3">
              <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-slate-400 sm:text-[9px] sm:tracking-[0.15em]">
                Your Institution
              </p>
              <p className="mt-1 truncate text-[10px] font-semibold text-slate-700 sm:text-sm">
                {user?.college || "Your Institution"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-2 flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 sm:mt-3 sm:rounded-xl sm:py-2.5 sm:text-sm"
          >
            <LogOut size={15} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="relative min-h-screen md:ml-64">
        <div className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-8 lg:px-10">
          {/* Page heading */}
          <div className="mb-6 sm:mb-9">
            <div className="mb-4 flex items-center justify-between sm:mb-5">
              <div className="flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
                <span>Recruiter Portal</span>
                <span>/</span>
                <span className="font-semibold text-purple-600">
                  Post a Job
                </span>
              </div>

              <span className="hidden items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700 sm:flex">
                <Sparkles size={13} />
                RECRUITER WORKSPACE
              </span>
            </div>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-[10px] font-semibold text-blue-600 shadow-sm sm:mb-3 sm:text-xs">
                  <PlusCircle size={13} />
                  Create an opportunity
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                  Post a New{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                    Job Opening
                  </span>
                </h2>

                <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-500 sm:mt-3 sm:text-base">
                  Share an opportunity, define eligibility, and connect with talented students.
                </p>
              </div>

              <button
                onClick={() => navigate("/recruiter/my-jobs")}
                className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-600 sm:self-auto sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
              >
                <ArrowLeft size={15} />
                Back to My Jobs
              </button>
            </div>
          </div>

          {/* Steps */}
          <div className="mb-5 grid grid-cols-3 gap-2 sm:mb-7 sm:gap-4">
            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-blue-100 bg-white p-2.5 shadow-sm sm:gap-3 sm:rounded-2xl sm:p-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 sm:h-11 sm:w-11 sm:rounded-xl">
                <Building2 size={17} />
              </div>
              <div className="min-w-0">
                <p className="text-[9px] font-medium text-slate-400 sm:text-xs">Step 01</p>
                <p className="truncate text-[10px] font-bold text-slate-800 sm:text-sm">Job Details</p>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-purple-100 bg-white p-2.5 shadow-sm sm:gap-3 sm:rounded-2xl sm:p-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600 sm:h-11 sm:w-11 sm:rounded-xl">
                <GraduationCap size={17} />
              </div>
              <div className="min-w-0">
                <p className="text-[9px] font-medium text-slate-400 sm:text-xs">Step 02</p>
                <p className="truncate text-[10px] font-bold text-slate-800 sm:text-sm">Eligibility</p>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-cyan-100 bg-white p-2.5 shadow-sm sm:gap-3 sm:rounded-2xl sm:p-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 sm:h-11 sm:w-11 sm:rounded-xl">
                <CalendarDays size={17} />
              </div>
              <div className="min-w-0">
                <p className="text-[9px] font-medium text-slate-400 sm:text-xs">Step 03</p>
                <p className="truncate text-[10px] font-bold text-slate-800 sm:text-sm">Deadline</p>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-600 sm:px-5 sm:py-4 sm:text-sm">
              <span className="mt-0.5">⚠️</span>
              <p>{error}</p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_12px_45px_rgba(30,41,59,0.05)] sm:rounded-3xl"
          >
            <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50/80 via-white to-purple-50/70 px-4 py-4 sm:px-9 sm:py-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-indigo-200 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                    Job Information
                  </h3>
                  <p className="mt-0.5 text-[10px] text-slate-500 sm:mt-1 sm:text-xs">
                    Fill in the details to create your job posting.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 p-4 sm:space-y-9 sm:p-9">
              {/* Basic details */}
              <section>
                <div className="mb-4 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 sm:h-9 sm:w-9 sm:rounded-xl">
                    <BriefcaseBusiness size={17} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                      Basic Job Details
                    </h3>
                    <p className="text-[10px] text-slate-400 sm:text-xs">
                      Tell students about the opportunity.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Company Name <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-4" size={17} />
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Amazon"
                        required
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Job Title <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <BriefcaseBusiness className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-4" size={17} />
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g. Software Engineer"
                        required
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Location <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-4" size={17} />
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Hyderabad"
                        required
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Job Type <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="jobType"
                      value={formData.jobType}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>Salary / Compensation</label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-4" size={17} />
                      <input
                        type="text"
                        name="salary"
                        value={formData.salary}
                        onChange={handleChange}
                        placeholder="e.g. ₹8–12 LPA"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>
                      Job Description <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe the role, responsibilities, required skills and qualifications..."
                      rows={5}
                      required
                      className={`${inputClass} resize-y`}
                    />
                    <p className="mt-1.5 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
                      Provide enough detail to help students understand the role.
                    </p>
                  </div>
                </div>
              </section>

              <div className="border-t border-slate-100" />

              {/* Eligibility */}
              <section>
                <div className="mb-4 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-600 sm:h-9 sm:w-9 sm:rounded-xl">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                      Candidate Eligibility
                    </h3>
                    <p className="text-[10px] text-slate-400 sm:text-xs">
                      Specify the academic requirements for applicants.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Minimum CGPA <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-4" size={17} />
                      <input
                        type="number"
                        name="minCGPA"
                        value={formData.minCGPA}
                        onChange={handleChange}
                        placeholder="e.g. 7.5"
                        min="0"
                        max="10"
                        step="0.1"
                        required
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                    <p className="mt-1.5 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
                      Enter a CGPA between 0 and 10.
                    </p>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Eligible Branches <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-4" size={17} />
                      <input
                        type="text"
                        name="branches"
                        value={formData.branches}
                        onChange={handleChange}
                        placeholder="CSE, IT, ECE"
                        required
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                    <p className="mt-1.5 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
                      Separate branches with commas.
                    </p>
                  </div>
                </div>
              </section>

              <div className="border-t border-slate-100" />

              {/* Deadline */}
              <section>
                <div className="mb-4 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 sm:h-9 sm:w-9 sm:rounded-xl">
                    <CalendarDays size={17} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                      Application Timeline
                    </h3>
                    <p className="text-[10px] text-slate-400 sm:text-xs">
                      Set the final date for receiving applications.
                    </p>
                  </div>
                </div>

                <div className="max-w-md">
                  <label className={labelClass}>
                    Application Deadline <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-4" size={17} />
                    <input
                      type="datetime-local"
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleChange}
                      required
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>
              </section>
            </div>

            {/* Form actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/70 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-6">
              <p className="flex items-center gap-2 text-[10px] text-slate-400 sm:text-xs">
                <CheckCircle2 size={14} className="shrink-0 text-emerald-500" />
                Review your details before publishing.
              </p>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/recruiter/my-jobs")}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-200 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Publishing...
                    </>
                  ) : (
                    <>
                      <PlusCircle size={17} />
                      Publish Job
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 py-4 text-[10px] text-slate-400 sm:mt-8 sm:flex-row sm:py-5 sm:text-xs">
            <p>© 2026 PlaceSync. All rights reserved.</p>
            <p className="font-medium text-slate-500">
              Recruiter Workspace
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CreateJob;
