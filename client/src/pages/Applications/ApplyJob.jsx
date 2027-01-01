
import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  UserRound,
  Mail,
  Phone,
  Building2,
  Hash,
  BookOpen,
  Award,
  CalendarDays,
  FileText,
  Code2,
  Globe,
  Sparkles,
  Send,
  CheckCircle2,
  LoaderCircle,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import API_URL from "../../config/api";

// Reusable form field - declared outside ApplyJob to prevent remounting
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-blue-400 focus:ring-4 focus:ring-blue-100 sm:py-3.5 sm:pl-11 sm:pr-4";

const Field = ({ label, icon: Icon, children }) => (
  <div>
    <label className="mb-1.5 block text-xs font-semibold text-slate-700 sm:mb-2 sm:text-sm">
      {label}
    </label>

    <div className="relative">
      <Icon
        size={17}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue-400 sm:left-4 sm:h-[18px] sm:w-[18px]"
      />
      {children}
    </div>
  </div>
);

const SectionHeading = ({ number, title, description }) => (
  <div className="mb-5 flex items-start gap-3 sm:mb-7 sm:gap-4">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 text-xs font-bold text-white shadow-md shadow-blue-100 sm:h-11 sm:w-11 sm:rounded-xl sm:text-sm">
      {number}
    </div>

    <div>
      <h2 className="text-base font-bold text-slate-800 sm:text-xl">
        {title}
      </h2>
      <p className="mt-0.5 text-xs leading-5 text-slate-500 sm:mt-1 sm:text-sm">
        {description}
      </p>
    </div>
  </div>
);

function ApplyJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    rollNumber: "",
    branch: "",
    cgpa: "",
    graduationYear: "",
    resume: "",
    skills: "",
    github: "",
    linkedin: "",
  });

  const navigationItems = [
    { name: "Dashboard", icon: "⌂", path: "/student/dashboard" },
    { name: "Explore Jobs", icon: "⌕", path: "/student/jobs" },
    { name: "Applications", icon: "▤", path: "/student/my-applications" },
    { name: "My Profile", icon: "◉", path: "/student/me" },
    {
      name: "Resume Intelligence",
      icon: "✦",
      path: "/student/analyze-resume",
    },
  ];

  // Fetch job details
 

useEffect(() => {
  if (!jobId) {
    setError("Job ID is missing. Please return to the jobs page.");
    setLoading(false);
    return;
  }

  const controller = new AbortController();

  const fetchJob = async () => {
    setLoading(true);
    setError("");
    setJob(null);

    const baseURL = (API_URL || "").replace(/\/+$/, "");

    if (!baseURL) {
      setError("Backend URL is not configured.");
      setLoading(false);
      return;
    }

    const url = `${baseURL}/api/jobs/${encodeURIComponent(jobId)}`;

    try {
      console.log("Fetching job:", url);

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        signal: controller.signal,
        cache: "no-store",
      });

      // Read response as text first to avoid JSON parsing crashes.
      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          `Server returned an invalid response (${response.status}). Please try again.`
        );
      }

      console.log("Job API response:", data);

      if (!response.ok) {
        throw new Error(
          data.message || `Unable to fetch job (${response.status}).`
        );
      }

      if (data.success !== true || !data.job) {
        throw new Error(
          data.message || "The requested job could not be found."
        );
      }

      // Validate the important job properties.
      if (!data.job._id || !data.job.title) {
        throw new Error("The job information returned by the server is incomplete.");
      }

      setJob(data.job);
      setError("");
    } catch (err) {
      if (err.name === "AbortError") {
        return;
      }

      console.error("Job fetching failed:", err);

      setError(
        err instanceof TypeError
          ? "Unable to connect to the server. Please check your internet connection and try again."
          : err.message || "Unable to load job details."
      );
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  fetchJob();

  return () => {
    controller.abort();
  };
}, [jobId]);



  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNavigation = (path) => {
    setIsSidebarOpen(false);
    navigate(path);
  };

  // Fixed: Functional update prevents stale state
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit application
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
      `${API_URL}/api/applications`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            jobId,
            applicantDetails: {
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              college: formData.college,
              rollNumber: formData.rollNumber,
              branch: formData.branch,
              cgpa: Number(formData.cgpa),
              graduationYear: Number(formData.graduationYear),
              resume: formData.resume,
              skills: formData.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean),
              github: formData.github,
              linkedin: formData.linkedin,
            },
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Application failed");
        return;
      }

      alert("Application submitted successfully!");
      navigate("/jobs");
    } catch (error) {
      console.error("Application error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FF] text-slate-800">

      {/* Mobile Sidebar Backdrop */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[210px] flex-col overflow-hidden border-r border-[#E9EDF7] bg-white px-3 py-2 shadow-[4px_0_25px_rgba(31,54,100,0.08)] transition-transform duration-300 ease-in-out min-[380px]:w-[230px] sm:w-64 sm:px-5 sm:py-4 md:z-30 md:translate-x-0 md:shadow-[4px_0_25px_rgba(31,54,100,0.03)] ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Branding */}
        <div className="mb-3 flex shrink-0 items-center justify-between min-[380px]:mb-4 sm:mb-7">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-sm min-[380px]:h-8 min-[380px]:w-8 sm:h-9 sm:w-9 sm:rounded-xl">
                <BriefcaseBusiness size={15} />
              </div>

              <h1 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                Place
                <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                  Sync
                </span>
              </h1>
            </div>

            <p className="mt-1 pl-1 text-[8px] uppercase tracking-[0.13em] text-slate-400 sm:text-[10px] sm:tracking-[0.16em]">
              Student workspace
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={17} />
          </button>
        </div>

        {/* Navigation */}
        <div className="shrink-0">
          <p className="mb-1.5 px-2 text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400 sm:mb-3 sm:text-[10px]">
            Workspace
          </p>

          <nav className="space-y-1 sm:space-y-1.5">
            {navigationItems.map((item) => {
              const isActive = item.path === location.pathname;

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleNavigation(item.path)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[11px] transition min-[380px]:py-2.5 min-[380px]:text-xs sm:gap-3 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-[13px] ${
                    isActive
                      ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm"
                      : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  <span className="w-4 text-center text-sm sm:w-5 sm:text-lg">
                    {item.icon}
                  </span>

                  <span className="flex-1">{item.name}</span>

                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="mt-auto shrink-0 pt-2 sm:pt-4">
          <div className="rounded-lg border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50 p-2 min-[380px]:p-2.5 sm:rounded-xl sm:p-3">
            <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-md bg-white text-blue-600 shadow-sm sm:mb-2 sm:h-8 sm:w-8 sm:rounded-lg">
              <Sparkles size={14} />
            </div>

            <p className="text-[10px] font-bold text-[#263858] min-[380px]:text-[11px] sm:text-xs">
              Career growth starts here
            </p>

            <p className="mt-0.5 text-[9px] leading-3 text-slate-500 sm:mt-1 sm:text-[11px] sm:leading-4">
              Understand your strengths and improve your job readiness.
            </p>
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="mt-2 flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-600 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 min-[380px]:text-xs sm:mt-3 sm:gap-3 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-[13px]"
          >
            <LogOut size={15} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen md:ml-64">

        {/* Mobile Header */}
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E9EDF7] bg-white/95 px-4 py-3 backdrop-blur-xl md:hidden">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white">
              <BriefcaseBusiness size={16} />
            </div>

            <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
              Place
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Sync
              </span>
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-blue-50 hover:text-blue-600"
          >
            <Menu size={19} />
          </button>
        </div>

        <div className="mx-auto max-w-5xl px-4 py-5 sm:px-8 sm:py-8 lg:px-10">

          {/* Back Button */}
          <button
            onClick={() => navigate("/jobs")}
            className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-blue-600 sm:mb-7 sm:text-sm"
          >
            <ArrowLeft size={17} />
            Back to Opportunities
          </button>

          {/* Loading */}
          {loading && (
            <div className="flex min-h-[60vh] items-center justify-center">
              <div className="text-center">
                <LoaderCircle
                  className="mx-auto animate-spin text-blue-500"
                  size={36}
                />
                <p className="mt-4 text-sm font-medium text-slate-600">
                  Loading job details...
                </p>
              </div>
            </div>
          )}

          {/* Error State */}
          {!loading && error && !job && (
            <div className="flex min-h-[60vh] items-center justify-center">
              <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-7 text-center shadow-sm sm:rounded-3xl sm:p-10">
                <p className="text-sm font-semibold text-red-500">
                  {error}
                </p>

                <button
                  onClick={() => navigate("/jobs")}
                  className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white"
                >
                  Back to Jobs
                </button>
              </div>
            </div>
          )}

          {/* Application Page */}
          {!loading && job && (
            <>
              {/* Page Heading */}
              <div className="mb-6 sm:mb-9">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-600 shadow-sm sm:mb-4 sm:px-4 sm:py-2 sm:text-xs">
                  <Sparkles size={13} />
                  Career Opportunity
                </div>

                <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
                    Let's get you
                  </span>
                  <br />
                  <span className="text-slate-800">
                    one step closer.
                  </span>
                </h1>

                <p className="mt-3 max-w-2xl text-xs leading-6 text-slate-500 sm:mt-4 sm:text-base sm:leading-7">
                  Complete your application details carefully and take the
                  next step towards your dream career.
                </p>
              </div>

              {/* Selected Job Card */}
              <div className="mb-6 overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_8px_30px_rgba(79,70,229,0.06)] sm:mb-8 sm:rounded-3xl">
                <div className="h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 sm:h-2" />

                <div className="flex flex-col gap-4 p-4 sm:gap-5 sm:p-7 md:flex-row md:items-center md:justify-between md:p-8">
                  <div className="flex min-w-0 items-start gap-3 sm:gap-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 text-blue-600 sm:h-16 sm:w-16 sm:rounded-2xl">
                      <BriefcaseBusiness size={22} className="sm:hidden" />
                      <BriefcaseBusiness size={30} className="hidden sm:block" />
                    </div>

                    <div className="min-w-0">
                      <p className="mb-1 text-xs font-bold text-blue-600 sm:mb-2 sm:text-sm">
                        {job.company}
                      </p>

                      <h2 className="break-words text-lg font-extrabold text-slate-800 sm:text-2xl md:text-3xl">
                        {job.title}
                      </h2>

                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-2 text-[11px] text-slate-500 sm:mt-3 sm:gap-3 sm:text-sm">
                        <span className="flex items-center gap-1.5">
                          <MapPin size={14} />
                          {job.location}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <BriefcaseBusiness size={14} />
                          {job.jobType}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full rounded-xl bg-blue-50 px-4 py-3 sm:w-auto sm:rounded-2xl sm:px-5 sm:py-4">
                    <p className="text-[10px] font-semibold text-blue-500 sm:text-xs">
                      Minimum CGPA
                    </p>

                    <p className="mt-0.5 text-xl font-extrabold text-blue-700 sm:mt-1 sm:text-2xl">
                      {job.eligibility?.minCGPA}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-4 sm:px-7 sm:py-5 md:px-8">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:text-xs">
                    Eligible Branches
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {job.eligibility?.branches?.map((branch, index) => (
                      <span
                        key={index}
                        className="rounded-lg border border-blue-100 bg-white px-2.5 py-1 text-[10px] font-semibold text-blue-600 sm:px-3 sm:py-1.5 sm:text-xs"
                      >
                        {branch}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Application Form */}
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-7">

                {/* Personal Information */}
                <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.03)] sm:rounded-3xl sm:p-7 md:p-9">
                  <SectionHeading
                    number="01"
                    title="Personal Information"
                    description="Let's start with your basic contact details."
                  />

                  <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
                    <Field label="Full Name" icon={UserRound}>
                      <input
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </Field>

                    <Field label="Email Address" icon={Mail}>
                      <input
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </Field>

                    <Field label="Phone Number" icon={Phone}>
                      <input
                        name="phone"
                        type="tel"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </Field>

                    <Field label="College Name" icon={Building2}>
                      <input
                        name="college"
                        placeholder="Your college name"
                        value={formData.college}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </Field>
                  </div>
                </div>

                {/* Academic Information */}
                <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.03)] sm:rounded-3xl sm:p-7 md:p-9">
                  <SectionHeading
                    number="02"
                    title="Academic Details"
                    description="Share your educational background and eligibility."
                  />

                  <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
                    <Field label="Roll Number" icon={Hash}>
                      <input
                        name="rollNumber"
                        placeholder="Enter roll number"
                        value={formData.rollNumber}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </Field>

                    <Field label="Branch / Department" icon={BookOpen}>
                      <input
                        name="branch"
                        placeholder="e.g. CSE, ECE, IT"
                        value={formData.branch}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </Field>

                    <Field label="Current CGPA" icon={Award}>
                      <input
                        name="cgpa"
                        type="number"
                        step="0.01"
                        min="0"
                        max="10"
                        placeholder="e.g. 8.5"
                        value={formData.cgpa}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </Field>

                    <Field label="Graduation Year" icon={CalendarDays}>
                      <input
                        name="graduationYear"
                        type="number"
                        placeholder="e.g. 2027"
                        value={formData.graduationYear}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </Field>
                  </div>
                </div>

                {/* Professional Profile */}
                <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.03)] sm:rounded-3xl sm:p-7 md:p-9">
                  <SectionHeading
                    number="03"
                    title="Professional Profile"
                    description="Highlight your skills, resume and online presence."
                  />

                  <div className="space-y-4 sm:space-y-5">
                    <Field label="Resume URL" icon={FileText}>
                      <input
                        name="resume"
                        type="url"
                        placeholder="https://your-resume-link.com"
                        value={formData.resume}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </Field>

                    <div>
                      <Field label="Technical Skills" icon={Code2}>
                        <input
                          name="skills"
                          placeholder="React, Node.js, MongoDB, Python..."
                          value={formData.skills}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </Field>

                      <p className="mt-1.5 text-[10px] text-slate-400 sm:text-xs">
                        Separate your skills using commas.
                      </p>
                    </div>

                    <Field label="GitHub Profile" icon={Globe}>
                      <input
                        name="github"
                        type="url"
                        placeholder="https://github.com/yourusername"
                        value={formData.github}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </Field>

                    <Field label="LinkedIn Profile" icon={Globe}>
                      <input
                        name="linkedin"
                        type="url"
                        placeholder="https://linkedin.com/in/yourusername"
                        value={formData.linkedin}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </Field>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-600 sm:px-5 sm:py-4 sm:text-sm">
                    {error}
                  </div>
                )}

                {/* Submit Section */}
                <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-purple-50 p-4 sm:rounded-3xl sm:p-7 md:p-9">
                  <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-center md:justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-800 sm:text-base">
                        <CheckCircle2
                          size={19}
                          className="shrink-0 text-emerald-500"
                        />
                        Ready to apply?
                      </div>

                      <p className="mt-1.5 max-w-md text-xs leading-5 text-slate-500 sm:mt-2 sm:text-sm sm:leading-6">
                        Review your information before submitting your application.
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-100 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8 sm:py-4"
                    >
                      {submitting ? (
                        <>
                          <LoaderCircle
                            size={18}
                            className="animate-spin"
                          />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Application
                          <Send size={17} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>

              {/* Footer */}
              <footer className="mt-8 border-t border-slate-200 py-5 text-center sm:mt-10 sm:py-6">
                <p className="text-[10px] text-slate-400 sm:text-xs">
                  © {new Date().getFullYear()} PlaceSync. All rights reserved.
                </p>
              </footer>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default ApplyJob;
