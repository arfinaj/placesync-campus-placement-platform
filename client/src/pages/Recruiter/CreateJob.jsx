

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  PlusCircle,
  CalendarDays,
  UserRound,
  LogOut,
  Sparkles,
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

function CreateJob() {
  const navigate = useNavigate();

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

  const navItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/recruiter/dashboard",
    },
    {
      label: "My Jobs",
      icon: BriefcaseBusiness,
      path: "/recruiter/my-jobs",
    },
    {
      label: "Post Jobs",
      icon: PlusCircle,
      path: "/recruiter/createjob",
    },
    {
      label: "Interviews",
      icon: CalendarDays,
      path: "/recruiter/interviews",
    },
    {
      label: "Profile",
      icon: UserRound,
      path: "/recruiter/my",
    },
  ];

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/jobs",
        {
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
        }
      );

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
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100";

  const labelClass =
    "mb-2.5 block text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-[#F6F8FF] text-slate-800">

      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />
        <div className="absolute bottom-0 left-64 h-80 w-80 rounded-full bg-blue-200/20 blur-3xl" />
      </div>

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-slate-200/70 bg-white/90 px-5 py-7 shadow-[4px_0_25px_rgba(30,41,59,0.03)] backdrop-blur-xl md:flex">

        {/* Branding */}
        <div className="mb-10 px-2">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-200">
              <BriefcaseBusiness size={21} />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Place<span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">Sync</span>
            </h1>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <span className="rounded-md bg-purple-100 px-2.5 py-1 text-[10px] font-extrabold tracking-widest text-purple-700">
              RECRUITER
            </span>
            <span className="text-xs text-slate-400">
              Hiring workspace
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Workspace
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.label === "Post Jobs";

            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                  active
                    ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon
                  size={19}
                  className={
                    active
                      ? "text-blue-600"
                      : "text-slate-400 group-hover:text-blue-500"
                  }
                />

                {item.label}

                {active && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar bottom */}
        <div className="mt-auto">
          <div className="mb-4 rounded-2xl border border-purple-100 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-purple-600 shadow-sm">
              <Sparkles size={18} />
            </div>

            <h3 className="text-sm font-bold text-slate-800">
              Build your dream team
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Discover talented students and find your next great hire.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={19} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="relative min-h-screen md:ml-64">

        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10">

          {/* Header */}
          <div className="mb-9">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-400">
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

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-semibold text-blue-600 shadow-sm">
                  <PlusCircle size={14} />
                  Create an opportunity
                </div>

                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Post a New{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                    Job Opening
                  </span>
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
                  Find your next great candidate. Share the opportunity,
                  define eligibility, and connect with talented students.
                </p>
              </div>

              <button
                onClick={() => navigate("/recruiter/my-jobs")}
                className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-600 sm:self-auto"
              >
                <ArrowLeft size={17} />
                Back to My Jobs
              </button>
            </div>
          </div>

          {/* Form introduction cards */}
          <div className="mb-7 grid gap-4 sm:grid-cols-3">

            <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm shadow-blue-100/30">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Building2 size={21} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">
                  Step 01
                </p>
                <p className="text-sm font-bold text-slate-800">
                  Job Details
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm shadow-purple-100/30">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <GraduationCap size={21} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">
                  Step 02
                </p>
                <p className="text-sm font-bold text-slate-800">
                  Eligibility
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-cyan-100 bg-white p-4 shadow-sm shadow-cyan-100/30">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                <CalendarDays size={21} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">
                  Step 03
                </p>
                <p className="text-sm font-bold text-slate-800">
                  Application Deadline
                </p>
              </div>
            </div>

          </div>

          {/* Error message */}
          {error && (
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 px-5 py-4 text-sm text-red-600">
              <span className="mt-0.5">⚠️</span>
              <p>{error}</p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_12px_45px_rgba(30,41,59,0.05)]"
          >

            {/* Form header */}
            <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50/80 via-white to-purple-50/70 px-6 py-6 sm:px-9">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-indigo-200">
                  <FileText size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Job Information
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Fill in the details to create your job posting.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-9 p-6 sm:p-9">

              {/* Section 1 */}
              <section>
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <BriefcaseBusiness size={18} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800">
                      Basic Job Details
                    </h3>
                    <p className="text-xs text-slate-400">
                      Tell students about the opportunity.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Company Name <span className="text-red-400">*</span>
                    </label>

                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Amazon"
                        required
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Job Title <span className="text-red-400">*</span>
                    </label>

                    <div className="relative">
                      <BriefcaseBusiness className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g. Software Engineer"
                        required
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Location <span className="text-red-400">*</span>
                    </label>

                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Hyderabad"
                        required
                        className={`${inputClass} pl-11`}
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
                    <label className={labelClass}>
                      Salary / Compensation
                    </label>

                    <div className="relative">
                      <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        name="salary"
                        value={formData.salary}
                        onChange={handleChange}
                        placeholder="e.g. ₹8–12 LPA"
                        className={`${inputClass} pl-11`}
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
                      placeholder="Describe the role, responsibilities, required skills, qualifications and what the candidate will be working on..."
                      rows={6}
                      required
                      className={`${inputClass} resize-y`}
                    />

                    <p className="mt-2 text-xs text-slate-400">
                      Provide enough detail to help students understand the role.
                    </p>
                  </div>

                </div>
              </section>

              <div className="border-t border-slate-100" />

              {/* Section 2 */}
              <section>
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                    <GraduationCap size={19} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800">
                      Candidate Eligibility
                    </h3>
                    <p className="text-xs text-slate-400">
                      Specify the academic requirements for applicants.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Minimum CGPA <span className="text-red-400">*</span>
                    </label>

                    <div className="relative">
                      <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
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
                        className={`${inputClass} pl-11`}
                      />
                    </div>

                    <p className="mt-2 text-xs text-slate-400">
                      Enter a CGPA between 0 and 10.
                    </p>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Eligible Branches <span className="text-red-400">*</span>
                    </label>

                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        name="branches"
                        value={formData.branches}
                        onChange={handleChange}
                        placeholder="CSE, IT, ECE"
                        required
                        className={`${inputClass} pl-11`}
                      />
                    </div>

                    <p className="mt-2 text-xs text-slate-400">
                      Separate branches with commas.
                    </p>
                  </div>

                </div>
              </section>

              <div className="border-t border-slate-100" />

              {/* Section 3 */}
              <section>
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                    <CalendarDays size={18} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-800">
                      Application Timeline
                    </h3>
                    <p className="text-xs text-slate-400">
                      Set the final date for receiving applications.
                    </p>
                  </div>
                </div>

                <div className="max-w-md">
                  <label className={labelClass}>
                    Application Deadline <span className="text-red-400">*</span>
                  </label>

                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="datetime-local"
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleChange}
                      required
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>
              </section>

            </div>

            {/* Form footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-9">

              <p className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle2 size={15} className="text-emerald-500" />
                Review your details before publishing.
              </p>

              <div className="flex flex-col-reverse gap-3 sm:flex-row">

                <button
                  type="button"
                  onClick={() => navigate("/recruiter/my-jobs")}
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-200 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Publishing...
                    </>
                  ) : (
                    <>
                      <PlusCircle size={18} />
                      Publish Job
                    </>
                  )}
                </button>

              </div>
            </div>

          </form>

          {/* Footer */}
          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 py-5 text-xs text-slate-400 sm:flex-row">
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

