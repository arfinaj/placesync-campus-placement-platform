
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import API_URL from "../../config/api";
function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigate = useNavigate();

  const navigationItems = [
    { name: "Dashboard", icon: "⌂", path: "/student/dashboard" },
    { name: "Explore Jobs", icon: "⌕", path: "/student/jobs" },
    { name: "Applications", icon: "▤", path: "/student/my-applications" },
    { name: "My Profile", icon: "◉", path: "/student/me" },
    { name: "Resume Intelligence", icon: "✦", path: "/student/analyze-resume" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsSidebarOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Fetch applications
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/applications/my-applications`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          console.error(data.message);
          return;
        }

        setApplications(
          Array.isArray(data.applications) ? data.applications : []
        );
      } catch (error) {
        console.error("Applications fetch error:", error);
      }
    };

    fetchApplications();
  }, []);

  // Fetch jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/jobs`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          console.error(data.message);
          return;
        }

        setJobs(Array.isArray(data.jobs) ? data.jobs : []);
      } catch (error) {
        console.error("Jobs fetch error:", error);
      }
    };

    fetchJobs();
  }, []);

  // Fetch student profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/users/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          console.error(data.message);
          return;
        }

        setUser(data.user);
      } catch (error) {
        console.error("Profile fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Application status counts
  const getApplicationStatus = (application) =>
    String(
      application.status ||
        application.applicationStatus ||
        application.stage ||
        ""
    ).toLowerCase();

  const shortlistedCount = applications.filter((application) =>
    getApplicationStatus(application).includes("shortlist")
  ).length;

  const interviewCount = applications.filter((application) =>
    getApplicationStatus(application).includes("interview")
  ).length;

  const recentJobs = jobs.slice(0, 3);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F6F8FF] text-[#17233D]">

      {/* Background accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-100/40 blur-[120px]" />
      </div>

      {/* Mobile top navigation */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E9EDF7] bg-white/95 px-4 py-3.5 shadow-sm backdrop-blur-xl sm:px-6 md:hidden">

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-md">
            <BriefcaseBusiness size={19} />
          </div>

          <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
            Place
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </h1>
        </div>

        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
          aria-label={isSidebarOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isSidebarOpen}
        >
          {isSidebarOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      {/* Mobile sidebar backdrop */}
     
{/* Mobile sidebar backdrop */}
{isSidebarOpen && (
  <button
    type="button"
    aria-label="Close navigation menu"
    onClick={() => setIsSidebarOpen(false)}
    className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] md:hidden"
  />
)}

{/* Compact responsive sidebar */}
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
        const isActive = item.path === "/student/dashboard";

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

  {/* Bottom section */}
  <div className="mt-auto shrink-0 pt-2 sm:pt-4">
    <div className="rounded-lg border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50 p-2 min-[380px]:p-2.5 sm:rounded-xl sm:p-3">
      <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-md bg-white text-blue-600 shadow-sm sm:mb-2 sm:h-8 sm:w-8 sm:rounded-lg">
        <span className="text-sm sm:text-base">✦</span>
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


      {/* Main content */}
      <main className="relative z-10 px-4 py-5 sm:px-6 sm:py-7 md:ml-64 md:p-9 lg:p-12">

        {/* Header - simplified, no profile icon */}
        <header className="mb-7 flex flex-col gap-2 sm:mb-9">

          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 sm:text-xs">
            Student Portal / Overview
          </p>

          <h2 className="mt-1 break-words text-2xl font-extrabold tracking-tight text-[#17233D] sm:text-3xl md:text-4xl">
            Good morning{user ? `, ${user.name}` : ""}
          </h2>

          <p className="text-sm leading-6 text-slate-500 sm:text-base">
            Here's what's happening with your placement journey.
          </p>
        </header>

        {/* Welcome banner */}
        <section className="relative mb-6 overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-[#EFF5FF] via-[#F5F3FF] to-[#F0F8FF] p-5 shadow-[0_15px_45px_rgba(74,105,170,0.07)] sm:mb-8 sm:rounded-3xl sm:p-7 md:p-9">

          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-blue-200/60" />
          <div className="absolute -right-2 -top-12 h-48 w-48 rounded-full border border-purple-200/60" />

          <div className="relative z-10 max-w-2xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-blue-700 shadow-sm sm:text-xs">
              ✦ YOUR CAREER JOURNEY
            </span>

            <h3 className="mt-4 text-2xl font-black leading-tight text-[#17233D] sm:mt-5 sm:text-3xl md:text-4xl">
              Build your future.
              <br />
              <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                One opportunity at a time.
              </span>
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:mt-4 sm:leading-7">
              Discover exciting job opportunities, keep track of your applications
              and take the next step towards your dream career.
            </p>

            <button
              onClick={() => navigate("/student/jobs")}
              className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02] hover:from-blue-500 hover:to-indigo-500 sm:mt-6 sm:px-6"
            >
              Explore Opportunities →
            </button>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">

          {/* Eligible jobs */}
          <div className="group rounded-2xl border border-blue-100 bg-white p-4 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                Eligible Jobs
              </p>

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-600 sm:h-10 sm:w-10 sm:rounded-xl">
                ◈
              </span>
            </div>

            <h3 className="mt-4 text-3xl font-black text-[#17233D] sm:mt-5 sm:text-4xl">
              {jobs.length}
            </h3>

            <p className="mt-1 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
              Available opportunities
            </p>
          </div>

          {/* Applications */}
          <div className="group rounded-2xl border border-purple-100 bg-white p-4 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                Applications
              </p>

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-lg text-purple-600 sm:h-10 sm:w-10 sm:rounded-xl">
                ▤
              </span>
            </div>

            <h3 className="mt-4 text-3xl font-black text-[#17233D] sm:mt-5 sm:text-4xl">
              {applications.length}
            </h3>

            <p className="mt-1 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
              Total applications submitted
            </p>
          </div>

          {/* Shortlisted */}
          <div className="group rounded-2xl border border-emerald-100 bg-white p-4 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                Shortlisted
              </p>

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-lg text-emerald-600 sm:h-10 sm:w-10 sm:rounded-xl">
                ✓
              </span>
            </div>

            <h3 className="mt-4 text-3xl font-black text-[#17233D] sm:mt-5 sm:text-4xl">
              {shortlistedCount}
            </h3>

            <p className="mt-1 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
              Shortlisted applications
            </p>
          </div>

          {/* Interviews */}
          <div className="group rounded-2xl border border-amber-100 bg-white p-4 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                Interviews
              </p>

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-lg text-amber-600 sm:h-10 sm:w-10 sm:rounded-xl">
                ◷
              </span>
            </div>

            <h3 className="mt-4 text-3xl font-black text-[#17233D] sm:mt-5 sm:text-4xl">
              {interviewCount}
            </h3>

            <p className="mt-1 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
              Interview-stage applications
            </p>
          </div>
        </section>

        {/* Dashboard content */}
        <section className="mt-6 grid min-w-0 gap-4 sm:gap-6 lg:mt-8 lg:grid-cols-3">

          {/* Recommended jobs */}
          <div className="min-w-0 rounded-2xl border border-[#E8EDF7] bg-white p-5 shadow-[0_10px_40px_rgba(31,54,100,0.05)] sm:rounded-3xl sm:p-6 lg:col-span-2">

            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-[#17233D] sm:text-xl">
                  Recommended Jobs
                </h3>

                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Explore available opportunities
                </p>
              </div>

              <button
                onClick={() => navigate("/student/jobs")}
                className="shrink-0 text-xs font-semibold text-blue-600 transition hover:text-purple-600 sm:text-sm"
              >
                View all →
              </button>
            </div>

            <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">

              {loading && (
                <p className="py-8 text-center text-sm text-slate-400">
                  Loading opportunities...
                </p>
              )}

              {!loading && recentJobs.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-[#FAFBFF] px-5 py-10 text-center">
                  <div className="text-3xl text-blue-400">◈</div>

                  <p className="mt-3 font-semibold text-slate-700">
                    No opportunities available
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    New job opportunities will appear here.
                  </p>
                </div>
              )}

              {!loading && recentJobs.map((job) => (
                <div
                  key={job._id}
                  className="rounded-2xl border border-slate-100 bg-[#FAFBFF] p-4 transition hover:border-blue-200 hover:bg-blue-50/40 hover:shadow-sm sm:p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 text-lg font-bold text-blue-700 sm:h-11 sm:w-11">
                          {(
                            job.title ||
                            job.jobTitle ||
                            job.role ||
                            "J"
                          ).charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                          <h4 className="break-words text-sm font-bold text-[#17233D] sm:text-base">
                            {job.title ||
                              job.jobTitle ||
                              job.role ||
                              "Untitled job"}
                          </h4>

                          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                            {job.company || "Company details unavailable"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {job.location && (
                          <span className="max-w-full break-words rounded-lg bg-white px-3 py-1.5 text-xs text-slate-500 shadow-sm">
                            📍 {job.location}
                          </span>
                        )}

                        {job.jobType && (
                          <span className="rounded-lg bg-white px-3 py-1.5 text-xs text-slate-500 shadow-sm">
                            ◷ {job.jobType}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => navigate("/student/jobs")}
                      className="w-full shrink-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:scale-[1.02] sm:w-auto"
                    >
                      View Job →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent applications */}
          <div className="min-w-0 rounded-2xl border border-[#E8EDF7] bg-white p-5 shadow-[0_10px_40px_rgba(31,54,100,0.05)] sm:rounded-3xl sm:p-6">

            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#17233D] sm:text-xl">
                  Recent Applications
                </h3>

                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Your application activity
                </p>
              </div>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-lg text-purple-600 sm:h-10 sm:w-10">
                ▤
              </span>
            </div>

            <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">

              {applications.length > 0 ? (
                applications.slice(0, 4).map((application, index) => {
                  const status = getApplicationStatus(application);

                  const statusStyle = status.includes("shortlist")
                    ? "bg-emerald-50 text-emerald-700"
                    : status.includes("interview")
                    ? "bg-purple-50 text-purple-700"
                    : status.includes("reject")
                    ? "bg-red-50 text-red-700"
                    : "bg-amber-50 text-amber-700";

                  return (
                    <div
                      key={application._id || index}
                      className="border-b border-slate-100 pb-4 last:border-0 last:pb-0 sm:pb-5"
                    >
                      <p className="break-words text-sm font-semibold text-[#263858]">
                        {application.job?.title ||
                          application.job?.jobTitle ||
                          application.jobTitle ||
                          application.job?.role ||
                          "Job Application"}
                      </p>

                      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                        {application.job?.company ||
                          application.company ||
                          "Company"}
                      </p>

                      <span
                        className={`mt-3 inline-block max-w-full break-words rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle}`}
                      >
                        {status || "Application submitted"}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div className="py-8 text-center sm:py-10">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-500 sm:h-14 sm:w-14">
                    ▤
                  </div>

                  <p className="mt-4 text-sm font-semibold text-slate-700">
                    No applications yet
                  </p>

                  <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                    Start exploring jobs and submit your first application.
                  </p>

                  <button
                    onClick={() => navigate("/student/jobs")}
                    className="mt-5 text-sm font-semibold text-blue-600 hover:text-purple-600"
                  >
                    Find opportunities →
                  </button>
                </div>
              )}
            </div>

            {applications.length > 0 && (
              <button
                onClick={() => navigate("/student/my-applications")}
                className="mt-5 w-full rounded-xl border border-slate-200 bg-[#FAFBFF] py-3 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                View all applications →
              </button>
            )}
          </div>
        </section>

        {/* Resume AI promotional card */}
        <section className="mt-6 overflow-hidden rounded-2xl border border-purple-100 bg-gradient-to-r from-[#EFF5FF] via-[#F5F3FF] to-[#F8F4FF] p-5 sm:mt-8 sm:rounded-3xl sm:p-6 md:p-8">

          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">

            <div className="flex min-w-0 items-start gap-3 sm:gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl text-purple-600 shadow-sm sm:h-14 sm:w-14 sm:rounded-2xl sm:text-2xl">
                ✦
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-widest text-purple-600 sm:text-xs">
                  POWERED BY GEMINI AI
                </p>

                <h3 className="mt-2 text-lg font-black leading-snug text-[#17233D] sm:text-xl">
                  Is your resume ready for your dream job?
                </h3>

                <p className="mt-2 max-w-xl text-xs leading-6 text-slate-600 sm:text-sm">
                  Get an AI-powered resume analysis, check your ATS compatibility
                  and discover ways to improve your profile.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate("/student/analyze-resume")}
              className="w-full shrink-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02] sm:w-auto"
            >
              Analyse My Resume →
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-5 text-center text-[10px] text-slate-400 sm:mt-10 sm:flex-row sm:gap-3 sm:pt-6 sm:text-xs sm:text-left">
          <p>© PlaceSync · Student Career Workspace</p>
          <p>Building your next opportunity ✦</p>
        </footer>
      </main>
    </div>
  );
}

export default StudentDashboard;
