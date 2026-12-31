
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  Sparkles,
} from "lucide-react";
import API_URL from "../../config/api";
function RecruiterDashboard() {
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", icon: "⌂", path: "/recruiter/dashboard" },
    { name: "My Jobs", icon: "▤", path: "/recruiter/my-jobs" },
    { name: "Post Jobs", icon: "＋", path: "/recruiter/createjob" },
    { name: "Interviews", icon: "◷", path: "/recruiter/interviews" },
    { name: "Profile", icon: "◉", path: "/recruiter/my" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }

        const response = await fetch(`${API_URL}/api/jobs/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Failed to load dashboard");
          return;
        }

        setJobs(Array.isArray(data.jobs) ? data.jobs : []);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const activeJobs = jobs.filter(
    (job) => String(job.status || "").toLowerCase() === "open"
  ).length;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F6F8FF] text-[#17233D]">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-100/40 blur-[120px]" />
      </div>

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-[54px] items-center justify-between border-b border-[#E9EDF7] bg-white/95 px-3 shadow-sm backdrop-blur-md md:hidden">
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
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600"
          aria-label="Toggle navigation"
        >
          {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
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
        {/* Branding */}
        <div className="mb-4 shrink-0 px-1 sm:mb-8 sm:px-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white sm:h-10 sm:w-10 sm:rounded-xl">
              <BriefcaseBusiness size={18} />
            </div>

            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Place
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Sync
              </span>
            </h1>
          </div>

          <div className="mt-2 flex items-center gap-1.5">
            <span className="rounded-md border border-purple-100 bg-purple-50 px-2 py-0.5 text-[8px] font-black tracking-wider text-purple-700">
              RECRUITER
            </span>
            <span className="text-[9px] font-medium text-slate-400">
              Hiring workspace
            </span>
          </div>
        </div>

        {/* Navigation */}
        <p className="mb-2 shrink-0 px-2 text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400 sm:mb-4 sm:text-[10px]">
          Recruiter workspace
        </p>

        <nav className="shrink-0 space-y-1">
          {navItems.map((item) => {
            const isActive = item.path === location.pathname;

            return (
              <button
                key={item.name}
                onClick={() => {
                  navigate(item.path);
                  setIsSidebarOpen(false);
                }}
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

        {/* Bottom Section */}
        <div className="mt-auto shrink-0 pt-2">
          <div className="rounded-xl border border-purple-100 bg-gradient-to-br from-blue-50 to-purple-50 p-2.5 sm:rounded-2xl sm:p-4">
            <div className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-white text-purple-600 shadow-sm sm:mb-3 sm:h-9 sm:w-9 sm:rounded-xl">
              <Sparkles size={15} />
            </div>

            <p className="text-[11px] font-semibold text-[#263858] sm:text-sm">
              Build your dream team
            </p>

            <p className="mt-1 text-[9px] leading-3.5 text-slate-500 sm:mt-2 sm:text-xs sm:leading-5">
              Discover talent, manage opportunities and connect with future professionals.
            </p>

            <div className="mt-2 border-t border-purple-100 pt-2 sm:mt-4 sm:pt-3">
              <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400 sm:text-[9px]">
                Your Institution
              </p>

              <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-700 sm:text-sm">
                {user?.college || "Your Institution"}
              </p>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="mt-2 flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-500 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 sm:mt-3 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <LogOut size={14} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="relative z-10 p-4 sm:p-5 md:ml-64 md:p-9 lg:p-12">
        <div className="mx-auto max-w-7xl">

          {/* Dashboard Header - No Profile Icon */}
          <header className="mb-7 sm:mb-10">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
                RECRUITER PORTAL / OVERVIEW
              </p>

              <span className="rounded-full bg-purple-50 px-2.5 py-1 text-[8px] font-bold tracking-wider text-purple-600 sm:text-[9px]">
                RECRUITER
              </span>
            </div>

            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#17233D] sm:mt-3 sm:text-3xl md:text-4xl">
              Good morning{user ? `, ${user.name}` : ""} 
            </h2>

            <p className="mt-2 text-xs text-slate-500 sm:text-sm md:text-base">
              Here's what's happening with your recruitment.
            </p>
          </header>

          {/* Error */}
          {error && (
            <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 p-4 text-xs font-medium text-red-600 sm:p-5 sm:text-sm">
              {error}
            </div>
          )}

          {/* Hero */}
          <section className="relative mb-6 overflow-hidden rounded-2xl border border-purple-100 bg-gradient-to-br from-[#EFF5FF] via-[#F5F3FF] to-[#F8F4FF] p-5 shadow-[0_15px_45px_rgba(74,105,170,0.07)] sm:mb-8 sm:rounded-3xl sm:p-7 md:p-9">
            <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-blue-200/60" />
            <div className="absolute -right-2 -top-12 h-48 w-48 rounded-full border border-purple-200/60" />

            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-2.5 py-1.5 text-[9px] font-semibold tracking-wide text-purple-700 shadow-sm sm:px-3 sm:text-xs">
                ✦ RECRUITER WORKSPACE
              </span>

              <h3 className="mt-4 text-2xl font-black leading-tight text-[#17233D] sm:mt-5 sm:text-3xl md:text-4xl">
                Find the right talent.
                <br />
                <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                  Build something exceptional.
                </span>
              </h3>

              <p className="mt-3 max-w-xl text-xs leading-6 text-slate-600 sm:mt-4 sm:text-sm sm:leading-7">
                Manage your job postings, discover talented students and streamline your recruitment journey with PlaceSync.
              </p>

              <button
                onClick={() => navigate("/recruiter/createjob")}
                className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02] sm:mt-6 sm:px-6 sm:py-3 sm:text-sm"
              >
                + Post a New Job
              </button>
            </div>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
            <div className="group rounded-xl border border-blue-100 bg-white p-4 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-6">
              <div className="flex items-center justify-between gap-1">
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  Active Jobs
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-base text-blue-600 sm:h-10 sm:w-10 sm:rounded-xl sm:text-xl">
                  ▤
                </span>
              </div>

              <h3 className="mt-4 text-3xl font-black text-[#17233D] sm:mt-5 sm:text-4xl">
                {activeJobs}
              </h3>

              <p className="mt-2 text-[10px] text-slate-400 sm:text-xs">
                Currently accepting applications
              </p>
            </div>

            <div className="group rounded-xl border border-purple-100 bg-white p-4 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-6">
              <div className="flex items-center justify-between gap-1">
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  Total Jobs
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-base text-purple-600 sm:h-10 sm:w-10 sm:rounded-xl sm:text-xl">
                  ◈
                </span>
              </div>

              <h3 className="mt-4 text-3xl font-black text-[#17233D] sm:mt-5 sm:text-4xl">
                {jobs.length}
              </h3>

              <p className="mt-2 text-[10px] text-slate-400 sm:text-xs">
                Total opportunities posted
              </p>
            </div>

            <div className="group rounded-xl border border-emerald-100 bg-white p-4 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-6">
              <div className="flex items-center justify-between gap-1">
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  Total Applicants
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-base text-emerald-600 sm:h-10 sm:w-10 sm:rounded-xl sm:text-xl">
                  👥
                </span>
              </div>

              <h3 className="mt-4 text-3xl font-black text-[#17233D] sm:mt-5 sm:text-4xl">
                —
              </h3>

              <p className="mt-2 text-[10px] text-slate-400 sm:text-xs">
                Applicant data not loaded
              </p>
            </div>

            <div className="group rounded-xl border border-amber-100 bg-white p-4 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-6">
              <div className="flex items-center justify-between gap-1">
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  Interviews
                </p>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-base text-amber-600 sm:h-10 sm:w-10 sm:rounded-xl sm:text-xl">
                  ◷
                </span>
              </div>

              <h3 className="mt-4 text-3xl font-black text-[#17233D] sm:mt-5 sm:text-4xl">
                —
              </h3>

              <p className="mt-2 text-[10px] text-slate-400 sm:text-xs">
                Interview data not loaded
              </p>
            </div>
          </section>

          {/* Recruitment Activity */}
          <section className="mt-6 sm:mt-8">
            <div className="rounded-2xl border border-[#E8EDF7] bg-white p-4 shadow-[0_10px_40px_rgba(31,54,100,0.05)] sm:rounded-3xl sm:p-6 md:p-8">
              <div>
                <h3 className="text-lg font-bold text-[#17233D] sm:text-xl">
                  Recruitment Activity
                </h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Manage applicants, interviews and hiring.
                </p>
              </div>

              <div className="mt-5 grid gap-4 md:mt-6 md:grid-cols-3 md:gap-5">

                {/* Applicants */}
                <div className="rounded-xl border border-blue-100 bg-[#FAFBFF] p-4 transition hover:border-blue-200 hover:shadow-sm sm:rounded-2xl sm:p-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-600 sm:h-11 sm:w-11 sm:rounded-xl sm:text-xl">
                    👥
                  </div>

                  <h4 className="mt-3 text-base font-bold text-[#17233D] sm:mt-4 sm:text-lg">
                    Applicants
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
                    Review students who have applied to your job postings.
                  </p>

                  {jobs.length > 0 ? (
                    <div className="mt-4 space-y-2 sm:mt-5 sm:space-y-3">
                      {jobs.slice(0, 2).map((job) => (
                        <button
                          key={job._id}
                          onClick={() =>
                            navigate(`/recruiter/jobs/${job._id}/applicants`)
                          }
                          className="block w-full rounded-xl border border-slate-100 bg-white px-3 py-3 text-left transition hover:border-blue-200 hover:bg-blue-50/50"
                        >
                          <p className="text-xs font-semibold text-[#263858] sm:text-sm">
                            {job.title}
                          </p>

                          <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                            {job.company}
                          </p>

                          <p className="mt-2 text-xs font-semibold text-blue-600">
                            View applicants →
                          </p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-4 text-xs text-slate-400 sm:mt-5 sm:text-sm">
                      No jobs posted yet.
                    </p>
                  )}
                </div>

                {/* Interviews */}
                <div className="rounded-xl border border-purple-100 bg-[#FAFBFF] p-4 transition hover:border-purple-200 hover:shadow-sm sm:rounded-2xl sm:p-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-lg text-purple-600 sm:h-11 sm:w-11 sm:rounded-xl sm:text-xl">
                    📅
                  </div>

                  <h4 className="mt-3 text-base font-bold text-[#17233D] sm:mt-4 sm:text-lg">
                    Interviews
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
                    Schedule and manage interviews with shortlisted candidates.
                  </p>

                  <button
                    onClick={() => navigate("/recruiter/interviews")}
                    className="mt-4 text-xs font-semibold text-blue-600 transition hover:text-purple-600 sm:mt-5 sm:text-sm"
                  >
                    View interviews →
                  </button>
                </div>

                {/* Hiring */}
                <div className="rounded-xl border border-emerald-100 bg-[#FAFBFF] p-4 transition hover:border-emerald-200 hover:shadow-sm sm:rounded-2xl sm:p-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-lg text-emerald-600 sm:h-11 sm:w-11 sm:rounded-xl sm:text-xl">
                    ✓
                  </div>

                  <h4 className="mt-3 text-base font-bold text-[#17233D] sm:mt-4 sm:text-lg">
                    Hiring
                  </h4>

                  <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
                    Track candidates and manage your recruitment progress.
                  </p>

                  <button
                    onClick={() => navigate("/recruiter/my-jobs")}
                    className="mt-4 text-xs font-semibold text-blue-600 transition hover:text-purple-600 sm:mt-5 sm:text-sm"
                  >
                    Manage your jobs →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Recent Job Postings */}
          <section className="mt-6 rounded-2xl border border-[#E8EDF7] bg-white p-4 shadow-[0_10px_40px_rgba(31,54,100,0.05)] sm:mt-8 sm:rounded-3xl sm:p-6 md:p-8">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#17233D] sm:text-xl">
                  Recent Job Postings
                </h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  A quick look at your latest opportunities.
                </p>
              </div>

              <button
                onClick={() => navigate("/recruiter/my-jobs")}
                className="shrink-0 text-xs font-semibold text-blue-600 hover:text-purple-600 sm:text-sm"
              >
                View all →
              </button>
            </div>

            <div className="mt-5 space-y-3 sm:mt-6">
              {jobs.length > 0 ? (
                jobs.slice(0, 4).map((job) => (
                  <div
                    key={job._id}
                    className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-[#FAFBFF] p-3 transition hover:border-blue-200 sm:flex-row sm:items-center sm:justify-between sm:rounded-2xl sm:p-4"
                  >
                    <div className="min-w-0">
                      <h4 className="break-words text-sm font-bold text-[#263858] sm:text-base">
                        {job.title}
                      </h4>

                      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                        {job.company} ·{" "}
                        {job.location || "Location not specified"}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:justify-start">
                      <span
                        className={`rounded-full px-3 py-1.5 text-[10px] font-semibold sm:text-xs ${
                          String(job.status || "").toLowerCase() === "open"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {job.status || "Unknown"}
                      </span>

                      <button
                        onClick={() =>
                          navigate(`/recruiter/jobs/${job._id}/applicants`)
                        }
                        className="text-xs font-semibold text-blue-600 hover:text-purple-600 sm:text-sm"
                      >
                        Applicants →
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 bg-[#FAFBFF] px-4 py-8 text-center sm:rounded-2xl sm:px-5 sm:py-10">
                  <div className="text-3xl text-blue-400">▤</div>

                  <p className="mt-3 text-sm font-semibold text-slate-700">
                    No job postings yet
                  </p>

                  <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                    Create your first job posting to get started.
                  </p>

                  <button
                    onClick={() => navigate("/recruiter/createjob")}
                    className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-100 sm:py-3 sm:text-sm"
                  >
                    + Post a Job
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-5 text-[10px] text-slate-400 sm:mt-10 sm:flex-row sm:gap-3 sm:pt-6 sm:text-xs">
            <p>© PlaceSync · Recruiter Workspace</p>
            <p>Connecting talent with opportunity ✦</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default RecruiterDashboard;
