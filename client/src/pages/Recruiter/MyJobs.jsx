

import { useEffect, useState } from "react";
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

function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/jobs/my",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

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

  const navItems = [
    {
      name: "Dashboard",
      icon: "⌂",
      path: "/recruiter/dashboard",
    },
    {
      name: "My Jobs",
      icon: "▤",
      path: "/recruiter/my-jobs",
    },
    {
      name: "Post Jobs",
      icon: "＋",
      path: "/recruiter/createjob",
    },
    {
      name: "Interviews",
      icon: "◷",
      path: "/recruiter/interviews",
    },
    {
      name: "Profile",
      icon: "◉",
      path: "/recruiter/my",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading your jobs...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F6F8FF] text-[#17233D]">

      {/* Background accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-100/40 blur-[120px]" />
      </div>

      {/* Recruiter Sidebar */}
    
<aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-slate-200/70 bg-white/90 px-5 py-7 shadow-[4px_0_25px_rgba(30,41,59,0.03)] backdrop-blur-xl md:flex">
  <div className="mb-12 px-2">
    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-200">
        <BriefcaseBusiness size={21} />
      </div>
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
        Place<span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">Sync</span>
      </h1>
    </div>
    <div className="mt-3 flex items-center gap-2">
      <span className="rounded-md border border-purple-100 bg-purple-50 px-2.5 py-1 text-[9px] font-black tracking-[0.15em] text-purple-700">
        RECRUITER
      </span>
      <span className="text-[10px] font-medium text-slate-400">
        Hiring workspace
      </span>
    </div>
  </div>

  <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
    Recruiter workspace
  </p>

  <nav className="space-y-2">
    {navItems.map((item) => {
      const isActive = item.path === "/recruiter/my-jobs";

      return (
        <button
          key={item.name}
          onClick={() => navigate(item.path)}
          className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
            isActive
              ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm"
              : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
          }`}
        >
          <span className="text-xl">{item.icon}</span>
          {item.name}
          {isActive && (
            <span className="ml-auto h-2 w-2 rounded-full bg-purple-500" />
          )}
        </button>
      );
    })}
  </nav>

  <div className="mt-auto rounded-2xl border border-purple-100 bg-gradient-to-br from-blue-50 to-purple-50 p-4">
    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-purple-600 shadow-sm">
      ✦
    </div>

    <p className="text-sm font-semibold text-[#263858]">
      Build your dream team
    </p>

    <p className="mt-2 text-xs leading-5 text-slate-500">
      Discover talent, manage opportunities and connect with future professionals.
    </p>

    <div className="mt-4 border-t border-purple-100 pt-3">
      <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
        Your Institution
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-700">
        {user?.college || "Your Institution"}
      </p>
    </div>

    <button
      onClick={handleLogout}
      className="mt-5 w-full rounded-xl border border-white bg-white/80 px-3 py-2.5 text-left text-xs font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
    >
      ↗ Sign out
    </button>
  </div>
</aside>

      {/* Main Content */}
      <main className="relative z-10 p-5 md:ml-64 md:p-9 lg:p-12">

        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-medium text-slate-400">
                  RECRUITER PORTAL / JOB MANAGEMENT
                </p>

                <span className="rounded-full bg-purple-50 px-2.5 py-1 text-[9px] font-bold tracking-wider text-purple-600">
                  RECRUITER
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-black tracking-tight text-[#17233D] md:text-4xl">
                My{" "}
                <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                  Jobs
                </span>
              </h1>

              <p className="mt-2 text-sm text-slate-500 md:text-base">
                Manage the jobs and placement opportunities you have posted.
              </p>
            </div>

            <button
              onClick={() => navigate("/recruiter/createjob")}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02]"
            >
              + Post a New Job
            </button>

          </header>

          {/* Overview Card */}
          <section className="mb-8 grid gap-5 sm:grid-cols-2">

            <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-[0_8px_30px_rgba(31,54,100,0.04)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  Total Jobs Posted
                </p>

                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                  ▤
                </span>
              </div>

              <h2 className="mt-5 text-4xl font-black text-[#17233D]">
                {jobs.length}
              </h2>

              <p className="mt-2 text-xs text-slate-400">
                Opportunities created by you
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-[0_8px_30px_rgba(31,54,100,0.04)]">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  Open Positions
                </p>

                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600">
                  ✓
                </span>
              </div>

              <h2 className="mt-5 text-4xl font-black text-[#17233D]">
                {jobs.filter((job) => job.status === "Open").length}
              </h2>

              <p className="mt-2 text-xs text-slate-400">
                Currently accepting applications
              </p>
            </div>

          </section>

          {/* Error */}
          {error && (
            <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {/* No Jobs */}
          {jobs.length === 0 ? (
            <div className="rounded-3xl border border-[#E8EDF7] bg-white px-6 py-16 text-center shadow-[0_10px_40px_rgba(31,54,100,0.04)]">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 text-3xl text-blue-600">
                ▤
              </div>

              <h2 className="mt-5 text-xl font-bold text-[#17233D]">
                No jobs posted yet
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Your posted jobs will appear here. Start creating opportunities
                and connect with talented students.
              </p>

              <button
                onClick={() => navigate("/recruiter/createjob")}
                className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02]"
              >
                + Post Your First Job
              </button>

            </div>
          ) : (

            /* Jobs Grid */
            <div className="grid gap-6 md:grid-cols-2">

              {jobs.map((job) => (

                <div
                  key={job._id}
                  className="group rounded-3xl border border-[#E8EDF7] bg-white p-6 shadow-[0_10px_40px_rgba(31,54,100,0.04)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >

                  {/* Job Header */}
                  <div className="flex items-start justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-3">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 text-xl font-black text-blue-700">
                        {(job.title || "J").charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <h2 className="truncate text-lg font-bold text-[#17233D]">
                          {job.title}
                        </h2>

                        <p className="mt-1 text-sm font-medium text-blue-600">
                          {job.company}
                        </p>
                      </div>

                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${
                        job.status === "Open"
                          ? "border border-emerald-100 bg-emerald-50 text-emerald-700"
                          : "border border-red-100 bg-red-50 text-red-600"
                      }`}
                    >
                      {job.status || "Unknown"}
                    </span>

                  </div>

                  {/* Divider */}
                  <div className="my-6 border-t border-slate-100" />

                  {/* Job Details */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-6 text-sm">

                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        Location
                      </p>

                      <p className="mt-2 font-semibold text-[#263858]">
                        📍 {job.location || "Not specified"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        Job Type
                      </p>

                      <p className="mt-2 font-semibold text-[#263858]">
                        ◷ {job.jobType || "Not specified"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        Minimum CGPA
                      </p>

                      <p className="mt-2 font-semibold text-[#263858]">
                        {job.eligibility?.minCGPA ?? "Not specified"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        Application Deadline
                      </p>

                      <p className="mt-2 font-semibold text-[#263858]">
                        {job.deadline
                          ? new Date(job.deadline).toLocaleDateString()
                          : "Not specified"}
                      </p>
                    </div>

                  </div>

                  {/* Eligible Branches */}
                  <div className="mt-6">

                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Eligible Branches
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">

                      {job.eligibility?.branches?.length > 0 ? (
                        job.eligibility.branches.map((branch) => (
                          <span
                            key={branch}
                            className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700"
                          >
                            {branch}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-400">
                          No branches specified
                        </span>
                      )}

                    </div>

                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">

                    <button
                      onClick={() =>
                        navigate(`/recruiter/jobs/${job._id}/applicants`)
                      }
                      className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-blue-100 transition hover:scale-[1.02]"
                    >
                      View Applicants →
                    </button>

                    <button
                      onClick={() =>
                        navigate(`/recruiter/jobs/${job._id}/edit`)
                      }
                      className="rounded-xl border border-slate-200 bg-[#FAFBFF] px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700"
                    >
                      Edit Job
                    </button>

                  </div>

                </div>

              ))}

            </div>
          )}

          {/* Footer */}
          <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© PlaceSync · Recruiter Workspace</p>
            <p>Connecting talent with opportunity ✦</p>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default MyJobs;

