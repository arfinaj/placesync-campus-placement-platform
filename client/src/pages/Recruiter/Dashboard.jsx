

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function RecruiterDashboard() {
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Navigation items
  const navItems = [
    { name: "Dashboard", icon: "⌂", path: "/recruiter/dashboard" },
    { name: "My Jobs", icon: "▤", path: "/recruiter/my-jobs" },
    { name: "Post Jobs", icon: "＋", path: "/recruiter/createjob" },
    { name: "Interviews", icon: "◷", path: "/recruiter/interviews" },
    { name: "Profile", icon: "◉", path: "/recruiter/my" },
  ];

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }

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
    <div className="relative min-h-screen overflow-hidden bg-[#F6F8FF] text-[#17233D]">

      {/* Background accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-100/40 blur-[120px]" />
      </div>

      {/* Recruiter Sidebar */}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-[#E9EDF7] bg-white/95 p-6 shadow-[4px_0_25px_rgba(31,54,100,0.03)] backdrop-blur-xl md:flex">

        {/* Branding */}
        <div className="mb-10">
          <h1 className="text-2xl font-black tracking-tight text-[#17233D]">
            Place<span className="text-blue-600">Sync</span>
            <span className="ml-2 rounded bg-blue-50 px-2 py-1 align-top text-[9px] text-blue-600">
              AI
            </span>
          </h1>

          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-md border border-purple-100 bg-purple-50 px-2.5 py-1 text-[9px] font-black tracking-widest text-purple-700">
              RECRUITER
            </span>

            <span className="text-xs text-slate-400">
              Workspace
            </span>
          </div>
        </div>

        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
          Hiring workspace
        </p>

        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = item.path === "/recruiter/dashboard";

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

        {/* Bottom Section */}
        <div className="mt-auto rounded-2xl border border-purple-100 bg-gradient-to-br from-blue-50 to-purple-50 p-4">

          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-purple-600 shadow-sm">
            ✨
          </div>

          <p className="text-sm font-semibold text-[#263858]">
            Build your dream team
          </p>

          <p className="mt-2 text-xs leading-5 text-slate-500">
            Discover talent and connect with the right candidates.
          </p>

          <button
            onClick={handleLogout}
            className="mt-5 flex w-full items-center gap-3 rounded-xl border border-white bg-white/80 px-4 py-3 text-sm font-semibold text-slate-500 shadow-sm transition hover:border-red-100 hover:bg-red-50 hover:text-red-600"
          >
            <span className="text-lg">↗</span>
            Logout
          </button>

        </div>
      </aside>

      {/* Main Content */}
      <main className="relative z-10 p-5 md:ml-64 md:p-9 lg:p-12">

        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-medium text-slate-400">
                  RECRUITER PORTAL / OVERVIEW
                </p>

                <span className="rounded-full bg-purple-50 px-2.5 py-1 text-[9px] font-bold tracking-wider text-purple-600">
                  RECRUITER
                </span>
              </div>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#17233D] md:text-4xl">
                Good morning
                {user ? `, ${user.name}` : ""}{" "}
                <span className="inline-block">👋</span>
              </h2>

              <p className="mt-2 text-sm text-slate-500 md:text-base">
                Here's what's happening with your recruitment.
              </p>
            </div>

            <button
              onClick={() => navigate("/recruiter/my")}
              className="flex h-12 w-12 items-center justify-center self-start rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-lg font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-105 sm:self-auto"
              title="View profile"
            >
              {user?.name?.charAt(0).toUpperCase() || "?"}
            </button>

          </header>

          {/* Error */}
          {error && (
            <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {/* Welcome Banner */}
          <section className="relative mb-8 overflow-hidden rounded-3xl border border-purple-100 bg-gradient-to-br from-[#EFF5FF] via-[#F5F3FF] to-[#F8F4FF] p-7 shadow-[0_15px_45px_rgba(74,105,170,0.07)] md:p-9">

            <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-blue-200/60" />
            <div className="absolute -right-2 -top-12 h-48 w-48 rounded-full border border-purple-200/60" />

            <div className="relative z-10 max-w-2xl">

              <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-3 py-1.5 text-xs font-semibold tracking-wide text-purple-700 shadow-sm">
                ✦ RECRUITER WORKSPACE
              </span>

              <h3 className="mt-5 text-2xl font-black leading-tight text-[#17233D] md:text-4xl">
                Find the right talent.
                <br />
                <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                  Build something exceptional.
                </span>
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
                Manage your job postings, discover talented students and
                streamline your recruitment journey with PlaceSync.
              </p>

              <button
                onClick={() => navigate("/recruiter/createjob")}
                className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02]"
              >
                + Post a New Job
              </button>

            </div>
          </section>

          {/* Stats */}
          <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {/* Active Jobs */}
            <div className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  Active Jobs
                </p>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                  ▤
                </span>
              </div>

              <h3 className="mt-5 text-4xl font-black text-[#17233D]">
                {activeJobs}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                Currently accepting applications
              </p>
            </div>

            {/* Total Jobs */}
            <div className="group rounded-2xl border border-purple-100 bg-white p-6 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  Total Jobs
                </p>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-600">
                  ◈
                </span>
              </div>

              <h3 className="mt-5 text-4xl font-black text-[#17233D]">
                {jobs.length}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                Total opportunities posted
              </p>
            </div>

            {/* Total Applicants */}
            <div className="group rounded-2xl border border-emerald-100 bg-white p-6 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  Total Applicants
                </p>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600">
                  👥
                </span>
              </div>

              <h3 className="mt-5 text-4xl font-black text-[#17233D]">
                —
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                Applicant data not loaded
              </p>
            </div>

            {/* Interviews */}
            <div className="group rounded-2xl border border-amber-100 bg-white p-6 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  Interviews
                </p>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-xl text-amber-600">
                  ◷
                </span>
              </div>

              <h3 className="mt-5 text-4xl font-black text-[#17233D]">
                —
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                Interview data not loaded
              </p>
            </div>

          </section>

          {/* Recruitment Activity */}
          <section className="mt-8">

            <div className="rounded-3xl border border-[#E8EDF7] bg-white p-6 shadow-[0_10px_40px_rgba(31,54,100,0.05)] md:p-8">

              <div>
                <h3 className="text-xl font-bold text-[#17233D]">
                  Recruitment Activity
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Manage applicants, interviews and hiring.
                </p>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-3">

                {/* Applicants */}
                <div className="rounded-2xl border border-blue-100 bg-[#FAFBFF] p-5 transition hover:border-blue-200 hover:shadow-sm">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                    👥
                  </div>

                  <h4 className="mt-4 text-lg font-bold text-[#17233D]">
                    Applicants
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Review students who have applied to your job postings.
                  </p>

                  {jobs.length > 0 ? (
                    <div className="mt-5 space-y-3">

                      {jobs.slice(0, 2).map((job) => (
                        <button
                          key={job._id}
                          onClick={() =>
                            navigate(`/recruiter/jobs/${job._id}/applicants`)
                          }
                          className="block w-full rounded-xl border border-slate-100 bg-white px-3 py-3 text-left transition hover:border-blue-200 hover:bg-blue-50/50"
                        >
                          <p className="text-sm font-semibold text-[#263858]">
                            {job.title}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            {job.company}
                          </p>

                          <p className="mt-2 text-xs font-semibold text-blue-600">
                            View applicants →
                          </p>
                        </button>
                      ))}

                    </div>
                  ) : (
                    <p className="mt-5 text-sm text-slate-400">
                      No jobs posted yet.
                    </p>
                  )}

                </div>

                {/* Interviews */}
                <div className="rounded-2xl border border-purple-100 bg-[#FAFBFF] p-5 transition hover:border-purple-200 hover:shadow-sm">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-600">
                    📅
                  </div>

                  <h4 className="mt-4 text-lg font-bold text-[#17233D]">
                    Interviews
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Schedule and manage interviews with shortlisted candidates.
                  </p>

                  <button
                    onClick={() => navigate("/recruiter/interviews")}
                    className="mt-5 text-sm font-semibold text-blue-600 transition hover:text-purple-600"
                  >
                    View interviews →
                  </button>

                </div>

                {/* Hiring */}
                <div className="rounded-2xl border border-emerald-100 bg-[#FAFBFF] p-5 transition hover:border-emerald-200 hover:shadow-sm">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600">
                    ✓
                  </div>

                  <h4 className="mt-4 text-lg font-bold text-[#17233D]">
                    Hiring
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Track candidates and manage your recruitment progress.
                  </p>

                  <button
                    onClick={() => navigate("/recruiter/my-jobs")}
                    className="mt-5 text-sm font-semibold text-blue-600 transition hover:text-purple-600"
                  >
                    Manage your jobs →
                  </button>

                </div>

              </div>
            </div>
          </section>

          {/* Recent Jobs */}
          <section className="mt-8 rounded-3xl border border-[#E8EDF7] bg-white p-6 shadow-[0_10px_40px_rgba(31,54,100,0.05)] md:p-8">

            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-[#17233D]">
                  Recent Job Postings
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  A quick look at your latest opportunities.
                </p>
              </div>

              <button
                onClick={() => navigate("/recruiter/my-jobs")}
                className="shrink-0 text-sm font-semibold text-blue-600 hover:text-purple-600"
              >
                View all →
              </button>
            </div>

            <div className="mt-6 space-y-3">

              {jobs.length > 0 ? (
                jobs.slice(0, 4).map((job) => (
                  <div
                    key={job._id}
                    className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-[#FAFBFF] p-4 transition hover:border-blue-200 sm:flex-row sm:items-center sm:justify-between"
                  >

                    <div>
                      <h4 className="font-bold text-[#263858]">
                        {job.title}
                      </h4>

                      <p className="mt-1 text-sm text-slate-500">
                        {job.company} · {job.location || "Location not specified"}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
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
                        className="text-sm font-semibold text-blue-600 hover:text-purple-600"
                      >
                        Applicants →
                      </button>
                    </div>

                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-[#FAFBFF] px-5 py-10 text-center">
                  <div className="text-3xl text-blue-400">▤</div>

                  <p className="mt-3 font-semibold text-slate-700">
                    No job postings yet
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Create your first job posting to get started.
                  </p>

                  <button
                    onClick={() => navigate("/recruiter/createjob")}
                    className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-100"
                  >
                    + Post a Job
                  </button>
                </div>
              )}

            </div>
          </section>

          {/* Footer */}
          <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© PlaceSync · Recruiter Workspace</p>
            <p>Connecting talent with opportunity ✦</p>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default RecruiterDashboard;

