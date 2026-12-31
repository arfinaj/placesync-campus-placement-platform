
import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  Sparkles,
  CalendarDays,
  Video,
  MapPin,
  UserRound,
  Building2,
  ArrowLeft,
  Clock3,
  Link2,
} from "lucide-react";
import API_URL from "../../config/api";
function ScheduleInterview() {
  const { jobId, studentId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [job, setJob] = useState(null);
  const [student, setStudent] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    mode: "Online",
    meetingLink: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const navItems = [
    { name: "Dashboard", icon: "⌂", path: "/recruiter/dashboard" },
    { name: "My Jobs", icon: "▤", path: "/recruiter/my-jobs" },
    { name: "Post Jobs", icon: "＋", path: "/recruiter/createjob" },
    { name: "Interviews", icon: "◷", path: "/recruiter/interviews" },
    { name: "Profile", icon: "◉", path: "/recruiter/my" },
  ];

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const token = localStorage.getItem("token");

        const jobResponse = await fetch(
          `${API_URL}/api/jobs/${jobId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const jobData = await jobResponse.json();

        if (!jobResponse.ok) {
          throw new Error(jobData.message || "Failed to fetch job");
        }

        setJob(jobData.job);

        const applicantsResponse = await fetch(
        `${API_URL}/api/applications/job/${jobId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const applicantsData = await applicantsResponse.json();

        if (!applicantsResponse.ok) {
          throw new Error(
            applicantsData.message || "Failed to fetch applicants"
          );
        }

        const selectedApplication = applicantsData.applications.find(
          (application) => application.student?._id === studentId
        );

        if (!selectedApplication) {
          throw new Error("Student application not found");
        }

        setStudent(selectedApplication);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [jobId, studentId]);

  const handleNavigation = (path) => {
    setIsSidebarOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/api/interviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          jobId,
          studentId,
          title: formData.title,
          date: formData.date,
          mode: formData.mode,
          meetingLink: formData.meetingLink,
          notes: formData.notes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to schedule interview");
        return;
      }

      alert("Interview scheduled successfully!");
      navigate("/recruiter/interviews");
    } catch (error) {
      console.error("Schedule interview error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 hover:border-indigo-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50";

  const labelClass =
    "mb-2 block text-[13px] font-semibold text-slate-700";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F7F8FF] text-[#17233D]">

      {/* Subtle Gradient Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/30 blur-[120px]" />
        <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-purple-200/30 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-indigo-100/40 blur-[120px]" />
      </div>

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-[54px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-3 shadow-sm backdrop-blur-lg md:hidden">
        <button
          onClick={() => navigate("/recruiter/dashboard")}
          className="flex items-center gap-2"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-sm">
            <BriefcaseBusiness size={17} />
          </div>

          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            Place
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </span>
        </button>

        <button
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
          aria-label="Toggle navigation"
          aria-expanded={isSidebarOpen}
        >
          {isSidebarOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </header>

      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Recruiter Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[190px] flex-col overflow-hidden border-r border-[#E9EDF7] bg-white px-2.5 py-2 shadow-[4px_0_25px_rgba(31,54,100,0.08)] transition-transform duration-300 ease-in-out min-[380px]:w-[205px] sm:w-64 sm:px-5 sm:py-4 md:z-30 md:translate-x-0 md:shadow-[4px_0_25px_rgba(31,54,100,0.03)] ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Branding */}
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

        {/* Navigation */}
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

        {/* Sidebar Bottom */}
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

      {/* Main Content */}
      <main className="relative z-10 min-h-screen px-3 py-5 sm:px-6 sm:py-8 md:ml-64 md:px-9 md:py-9 lg:px-12">
        <div className="mx-auto max-w-6xl">

          {loading ? (
            <div className="flex min-h-[65vh] items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
                <p className="text-sm font-medium text-slate-500">
                  Loading interview details...
                </p>
              </div>
            </div>
          ) : error && !job ? (
            <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm">
              <p className="font-semibold text-red-600">
                Unable to load interview details
              </p>
              <p className="mt-2 text-sm text-slate-500">{error}</p>

              <button
                onClick={() => navigate("/recruiter/interviews")}
                className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-100 hover:opacity-95"
              >
                Back to Interviews
              </button>
            </div>
          ) : (
            <>
              {/* Page Heading */}
              <div className="mb-6 sm:mb-8">
                <button
                  onClick={() => navigate("/recruiter/interviews")}
                  className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-indigo-600 sm:text-sm"
                >
                  <ArrowLeft size={16} />
                  Back to Interviews
                </button>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-gradient-to-r from-blue-50 to-purple-50 px-3 py-1.5 text-[11px] font-bold tracking-wide text-indigo-700">
                      <CalendarDays size={13} />
                      INTERVIEW MANAGEMENT
                    </div>

                    <h2 className="text-2xl font-extrabold tracking-tight text-[#17233D] sm:text-3xl lg:text-[34px]">
                      Schedule an{" "}
                      <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                        Interview
                      </span>
                    </h2>

                    <p className="mt-2 max-w-lg text-xs leading-5 text-slate-500 sm:text-sm">
                      Set up an interview and share the details with your
                      selected candidate.
                    </p>
                  </div>

                  <div className="hidden items-center gap-2 rounded-xl border border-indigo-100 bg-white px-4 py-3 text-xs font-medium text-slate-500 shadow-sm sm:flex">
                    <Clock3 size={15} className="text-indigo-500" />
                    Takes just a few minutes
                  </div>
                </div>
              </div>

              {/* Overview */}
              <div className="mb-6 overflow-hidden rounded-2xl border border-[#E8EDF7] bg-white shadow-[0_4px_24px_rgba(31,54,100,0.035)] sm:mb-7 sm:rounded-3xl">
                <div className="border-b border-slate-100 px-4 py-3.5 sm:px-6">
                  <p className="text-xs font-bold text-slate-700 sm:text-sm">
                    Interview Overview
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">
                    Confirm the candidate and position before scheduling.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2">
                  {/* Candidate */}
                  <div className="flex min-w-0 gap-3 border-b border-slate-100 p-4 sm:border-b-0 sm:border-r sm:p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-700">
                      <UserRound size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                        Selected Candidate
                      </p>

                      <h3 className="mt-1.5 truncate text-sm font-bold text-[#17233D] sm:text-base">
                        {student?.applicantDetails?.name}
                      </h3>

                      <p className="mt-1 truncate text-xs text-slate-500">
                        {student?.applicantDetails?.email}
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <span className="rounded-md bg-gradient-to-r from-blue-50 to-indigo-50 px-2 py-1 text-[10px] font-semibold text-blue-700">
                          {student?.applicantDetails?.branch ||
                            "Branch not specified"}
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">
                          {student?.applicantDetails?.cgpa ?? "N/A"} CGPA
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Job */}
                  <div className="flex min-w-0 gap-3 p-4 sm:p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-purple-100 text-purple-700">
                      <Building2 size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                        Job Position
                      </p>

                      <h3 className="mt-1.5 truncate text-sm font-bold text-[#17233D] sm:text-base">
                        {job?.title}
                      </h3>

                      <p className="mt-1 truncate text-xs text-slate-500">
                        {job?.company}
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-indigo-50 to-purple-50 px-2 py-1 text-[10px] font-semibold text-indigo-700">
                          <MapPin size={11} />
                          {job?.location}
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">
                          {job?.jobType}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interview Form */}
              <form
                onSubmit={handleSubmit}
                className="overflow-hidden rounded-2xl border border-[#E8EDF7] bg-white shadow-[0_6px_30px_rgba(31,54,100,0.04)] sm:rounded-3xl"
              >
                {/* Form Header */}
                <div className="border-b border-slate-100 px-4 py-4 sm:px-7 sm:py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-100">
                      <CalendarDays size={19} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[#17233D] sm:text-base">
                        Interview Details
                      </h3>
                      <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">
                        Fill in the details for the upcoming interview.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-5 px-4 py-5 sm:space-y-6 sm:px-7 sm:py-7">

                  {/* Title */}
                  <div>
                    <label className={labelClass}>
                      Interview Title
                    </label>

                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="e.g. Technical Interview"
                      required
                      className={inputClass}
                    />
                  </div>

                  {/* Date and Mode */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        Date & Time
                      </label>

                      <div className="relative">
                        <CalendarDays
                          size={16}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-400"
                        />

                        <input
                          type="datetime-local"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          className={`${inputClass} pl-10`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>
                        Interview Mode
                      </label>

                      <select
                        name="mode"
                        value={formData.mode}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="Online">Online</option>
                        <option value="Offline">Offline</option>
                      </select>
                    </div>
                  </div>

                  {/* Meeting Link */}
                  {formData.mode === "Online" && (
                    <div>
                      <label className={labelClass}>
                        Meeting Link
                      </label>

                      <div className="relative">
                        <Video
                          size={16}
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-400"
                        />

                        <input
                          type="url"
                          name="meetingLink"
                          value={formData.meetingLink}
                          onChange={handleChange}
                          placeholder="https://meet.google.com/..."
                          className={`${inputClass} pl-10`}
                        />
                      </div>

                      <p className="mt-2 text-[11px] text-slate-400">
                        Add the video conferencing link that the candidate
                        will use to join.
                      </p>
                    </div>
                  )}

                  {/* Notes */}
                  <div>
                    <label className={labelClass}>
                      Additional Notes
                      <span className="ml-1.5 font-normal text-slate-400">
                        (Optional)
                      </span>
                    </label>

                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Share interview instructions, topics to prepare, or any additional information..."
                      className={`${inputClass} min-h-[110px] resize-y leading-6`}
                    />
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                      {error}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-gradient-to-r from-blue-50/50 via-white to-purple-50/50 px-4 py-4 sm:flex-row sm:justify-end sm:px-7 sm:py-5">
                  <button
                    type="button"
                    onClick={() => navigate("/recruiter/interviews")}
                    className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200/60 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-200/60 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Scheduling...
                      </>
                    ) : (
                      <>
                        <CalendarDays size={16} />
                        Schedule Interview
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}

          {/* Footer */}
          <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-5 text-[10px] text-slate-400 sm:mt-10 sm:flex-row sm:gap-3 sm:pt-6 sm:text-xs">
            <p>© PlaceSync · Recruiter Workspace</p>
            <p className="font-medium">
              Connecting talent with opportunity
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default ScheduleInterview;
