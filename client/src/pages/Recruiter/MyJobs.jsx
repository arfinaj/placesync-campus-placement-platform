
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  Sparkles,
  PlusCircle,
  MapPin,
  Clock,
  GraduationCap,
  CalendarDays,
  Users,
  FileText,
  ArrowRight,
} from "lucide-react";
import API_URL from "../../config/api";
function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const navItems = [
    { name: "Dashboard", icon: "⌂", path: "/recruiter/dashboard" },
    { name: "My Jobs", icon: "▤", path: "/recruiter/my-jobs" },
    { name: "Post Jobs", icon: "＋", path: "/recruiter/createjob" },
    { name: "Interviews", icon: "◷", path: "/recruiter/interviews" },
    { name: "Profile", icon: "◉", path: "/recruiter/my" },
  ];

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");

       const response = await fetch(`${API_URL}/api/jobs/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Failed to fetch jobs");
          return;
        }

        setJobs(Array.isArray(data.jobs) ? data.jobs : []);
      } catch (error) {
        console.error("Fetch jobs error:", error);
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNavigation = (path) => {
    setIsSidebarOpen(false);
    navigate(path);
  };

  const openJobs = jobs.filter((job) => job.status === "Open").length;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF] px-4">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600 sm:h-12 sm:w-12" />
          <p className="mt-4 text-xs font-medium text-slate-500 sm:text-sm">
            Loading your jobs...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F6F8FF] text-[#17233D]">
      {/* Background accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-100/40 blur-[120px]" />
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
            Place
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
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

      {/* Recruiter sidebar */}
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

        {/* Bottom section */}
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

      {/* Main content */}
      <main className="relative z-10 min-h-screen px-3 py-5 sm:px-6 sm:py-8 md:ml-64 md:px-9 md:py-9 lg:px-12">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <header className="mb-6 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
                  RECRUITER PORTAL / JOB MANAGEMENT
                </p>

                <span className="rounded-full bg-purple-50 px-2 py-1 text-[8px] font-bold tracking-wider text-purple-600 sm:px-2.5 sm:text-[9px]">
                  RECRUITER
                </span>
              </div>

              <h1 className="mt-2 text-2xl font-black tracking-tight text-[#17233D] sm:mt-3 sm:text-3xl md:text-4xl">
                My{" "}
                <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                  Jobs
                </span>
              </h1>

              <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-slate-500 sm:mt-2 sm:text-sm md:text-base">
                Manage the jobs and placement opportunities you have posted.
              </p>
            </div>

            <button
              onClick={() => navigate("/recruiter/createjob")}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-xs font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02] sm:w-auto sm:px-6 sm:py-3 sm:text-sm"
            >
              <PlusCircle size={17} />
              Post a New Job
            </button>
          </header>

          {/* Overview cards */}
          <section className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-5">
            <div className="rounded-xl border border-blue-100 bg-white p-3.5 shadow-[0_8px_30px_rgba(31,54,100,0.04)] sm:rounded-2xl sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-medium text-slate-500 sm:text-sm">
                  Total Jobs Posted
                </p>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 sm:h-11 sm:w-11 sm:rounded-xl">
                  <FileText size={17} />
                </span>
              </div>

              <h2 className="mt-3 text-3xl font-black text-[#17233D] sm:mt-5 sm:text-4xl">
                {jobs.length}
              </h2>

              <p className="mt-1 text-[9px] text-slate-400 sm:mt-2 sm:text-xs">
                Opportunities created by you
              </p>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-white p-3.5 shadow-[0_8px_30px_rgba(31,54,100,0.04)] sm:rounded-2xl sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-medium text-slate-500 sm:text-sm">
                  Open Positions
                </p>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 sm:h-11 sm:w-11 sm:rounded-xl">
                  <Users size={17} />
                </span>
              </div>

              <h2 className="mt-3 text-3xl font-black text-[#17233D] sm:mt-5 sm:text-4xl">
                {openJobs}
              </h2>

              <p className="mt-1 text-[9px] text-slate-400 sm:mt-2 sm:text-xs">
                Currently accepting applications
              </p>
            </div>
          </section>

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-xs font-medium text-red-600 sm:mb-6 sm:rounded-2xl sm:p-5 sm:text-sm">
              {error}
            </div>
          )}

          {/* No jobs */}
          {jobs.length === 0 ? (
            <div className="rounded-2xl border border-[#E8EDF7] bg-white px-5 py-12 text-center shadow-[0_10px_40px_rgba(31,54,100,0.04)] sm:rounded-3xl sm:px-6 sm:py-16">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600 sm:h-16 sm:w-16 sm:rounded-2xl">
                <BriefcaseBusiness size={25} />
              </div>

              <h2 className="mt-4 text-lg font-bold text-[#17233D] sm:mt-5 sm:text-xl">
                No jobs posted yet
              </h2>

              <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
                Your posted jobs will appear here. Start creating opportunities
                and connect with talented students.
              </p>

              <button
                onClick={() => navigate("/recruiter/createjob")}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02] sm:mt-6 sm:px-6 sm:text-sm"
              >
                <PlusCircle size={16} />
                Post Your First Job
              </button>
            </div>
          ) : (
            /* Jobs grid */
            <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="rounded-2xl border border-[#E8EDF7] bg-white p-4 shadow-[0_10px_40px_rgba(31,54,100,0.04)] transition duration-300 hover:border-blue-200 hover:shadow-xl sm:rounded-3xl sm:p-6"
                >
                  {/* Job header */}
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 text-lg font-black text-blue-700 sm:h-12 sm:w-12 sm:text-xl">
                        {(job.title || "J").charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <h2 className="truncate text-sm font-bold text-[#17233D] sm:text-lg">
                          {job.title}
                        </h2>

                        <p className="mt-0.5 truncate text-xs font-medium text-blue-600 sm:mt-1 sm:text-sm">
                          {job.company}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${
                        job.status === "Open"
                          ? "border border-emerald-100 bg-emerald-50 text-emerald-700"
                          : "border border-red-100 bg-red-50 text-red-600"
                      }`}
                    >
                      {job.status || "Unknown"}
                    </span>
                  </div>

                  <div className="my-4 border-t border-slate-100 sm:my-6" />

                  {/* Job details */}
                  <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-4 sm:gap-y-6">
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
                        Location
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 break-words text-xs font-semibold text-[#263858] sm:mt-2 sm:text-sm">
                        <MapPin size={13} className="shrink-0 text-blue-500" />
                        {job.location || "Not specified"}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
                        Job Type
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 break-words text-xs font-semibold text-[#263858] sm:mt-2 sm:text-sm">
                        <Clock size={13} className="shrink-0 text-purple-500" />
                        {job.jobType || "Not specified"}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
                        Minimum CGPA
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#263858] sm:mt-2 sm:text-sm">
                        <GraduationCap size={14} className="shrink-0 text-blue-500" />
                        {job.eligibility?.minCGPA ?? "Not specified"}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
                        Application Deadline
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 break-words text-xs font-semibold text-[#263858] sm:mt-2 sm:text-sm">
                        <CalendarDays size={13} className="shrink-0 text-purple-500" />
                        {job.deadline
                          ? new Date(job.deadline).toLocaleDateString()
                          : "Not specified"}
                      </p>
                    </div>
                  </div>

                  {/* Eligible branches */}
                  <div className="mt-5 sm:mt-6">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
                      Eligible Branches
                    </p>

                    <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                      {job.eligibility?.branches?.length > 0 ? (
                        job.eligibility.branches.map((branch) => (
                          <span
                            key={branch}
                            className="rounded-md border border-blue-100 bg-blue-50 px-2 py-1 text-[10px] font-medium text-blue-700 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-xs"
                          >
                            {branch}
                          </span>
                        ))
                      ) : (
                        <span className="text-[10px] text-slate-400 sm:text-xs">
                          No branches specified
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4 sm:mt-7 sm:flex-row sm:gap-3 sm:pt-5">
                    <button
                      onClick={() =>
                        navigate(`/recruiter/jobs/${job._id}/applicants`)
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-100 transition hover:scale-[1.02] sm:px-4 sm:py-3 sm:text-sm"
                    >
                      View Applicants
                      <ArrowRight size={15} />
                    </button>

                    <button
                      onClick={() =>
                        navigate(`/recruiter/jobs/${job._id}/edit`)
                      }
                      className="rounded-xl border border-slate-200 bg-[#FAFBFF] px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700 sm:px-5 sm:py-3 sm:text-sm"
                    >
                      Edit Job
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer */}
          <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-5 text-[10px] text-slate-400 sm:mt-12 sm:flex-row sm:gap-3 sm:pt-6 sm:text-xs">
            <p>© PlaceSync · Recruiter Workspace</p>
            <p className="font-medium">Connecting talent with opportunity</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default MyJobs;
