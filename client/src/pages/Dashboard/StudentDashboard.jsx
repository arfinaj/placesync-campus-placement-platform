

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  const navigate = useNavigate();

  // Logout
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
          "http://localhost:5000/api/applications/my-applications",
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
          "http://localhost:5000/api/jobs",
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
          "http://localhost:5000/api/users/me",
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
    <div className="relative min-h-screen overflow-hidden bg-[#F6F8FF] text-[#17233D]">

      {/* Background accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-100/40 blur-[120px]" />
      </div>

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-[#E9EDF7] bg-white/95 p-6 shadow-[4px_0_25px_rgba(31,54,100,0.03)] backdrop-blur-xl md:flex">

        {/* Branding */}
        <div className="mb-12">
           <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-200">
              <BriefcaseBusiness size={21} />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Place
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Sync
              </span>
            </h1>
          </div>


          <p className="mt-2 text-xs uppercase tracking-widest text-slate-400">
            Student workspace
          </p>
        </div>

        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
          Workspace
        </p>

        {/* Navigation */}
        <nav className="space-y-2">
          {[
            { name: "Dashboard", icon: "⌂", path: "/student/dashboard" },
            { name: "Explore Jobs", icon: "⌕", path: "/student/jobs" },
            { name: "Applications", icon: "▤", path: "/student/my-applications" },
            { name: "My Profile", icon: "◉", path: "/student/me" },
            { name: "Resume Intelligence", icon: "✦", path: "/student/analyze-resume" },
          ].map((item) => {
            const isActive = item.path === "/student/dashboard";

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
                  <span className="ml-auto h-2 w-2 rounded-full bg-blue-500" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="mt-auto rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50 p-4">

          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
            ✨
          </div>

          <p className="text-sm font-semibold text-[#263858]">
            Career growth starts here
          </p>

          <p className="mt-2 text-xs leading-5 text-slate-500">
            Understand your strengths and improve your job readiness.
          </p>

          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="mt-5 flex w-full items-center gap-3 rounded-xl border border-white bg-white/80 px-4 py-3 text-sm font-semibold text-slate-500 shadow-sm transition hover:border-red-100 hover:bg-red-50 hover:text-red-600"
          >
            <span className="text-lg">↗</span>
            Logout
          </button>

        </div>
      </aside>

      {/* Main content */}
      <main className="relative z-10 p-5 md:ml-64 md:p-9 lg:p-12">

        {/* Header */}
        <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-xs font-medium text-slate-400">
              STUDENT PORTAL / OVERVIEW
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#17233D] md:text-4xl">
              Good morning
              {user ? `, ${user.name}` : ""}{" "}
              <span className="inline-block">👋</span>
            </h2>

            <p className="mt-2 text-sm text-slate-500 md:text-base">
              Here's what's happening with your placement journey.
            </p>
          </div>

          <button
            onClick={() => navigate("/student/me")}
            className="flex h-12 w-12 items-center justify-center self-start rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-lg font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-105 sm:self-auto"
            title="View profile"
          >
            {user?.name?.charAt(0).toUpperCase() || "?"}
          </button>

        </header>

        {/* Welcome banner */}
        <section className="relative mb-8 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-[#EFF5FF] via-[#F5F3FF] to-[#F0F8FF] p-7 shadow-[0_15px_45px_rgba(74,105,170,0.07)] md:p-9">

          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-blue-200/60" />
          <div className="absolute -right-2 -top-12 h-48 w-48 rounded-full border border-purple-200/60" />

          <div className="relative z-10 max-w-2xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold tracking-wide text-blue-700 shadow-sm">
              ✦ YOUR CAREER JOURNEY
            </span>

            <h3 className="mt-5 text-2xl font-black leading-tight text-[#17233D] md:text-4xl">
              Build your future.
              <br />
              <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                One opportunity at a time.
              </span>
            </h3>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
              Discover exciting job opportunities, keep track of your applications
              and take the next step towards your dream career.
            </p>

            <button
              onClick={() => navigate("/student/jobs")}
              className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02] hover:from-blue-500 hover:to-indigo-500"
            >
              Explore Opportunities →
            </button>

          </div>
        </section>

        {/* Stats */}
        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {/* Eligible jobs */}
          <div className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Eligible Jobs
              </p>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                ◈
              </span>
            </div>

            <h3 className="mt-5 text-4xl font-black text-[#17233D]">
              {jobs.length}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Available opportunities
            </p>
          </div>

          {/* Applications */}
          <div className="group rounded-2xl border border-purple-100 bg-white p-6 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Applications
              </p>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-600">
                ▤
              </span>
            </div>

            <h3 className="mt-5 text-4xl font-black text-[#17233D]">
              {applications.length}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Total applications submitted
            </p>
          </div>

          {/* Shortlisted */}
          <div className="group rounded-2xl border border-emerald-100 bg-white p-6 shadow-[0_8px_30px_rgba(31,54,100,0.04)] transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Shortlisted
              </p>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-600">
                ✓
              </span>
            </div>

            <h3 className="mt-5 text-4xl font-black text-[#17233D]">
              {shortlistedCount}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Shortlisted applications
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
              {interviewCount}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Interview-stage applications
            </p>
          </div>

        </section>

        {/* Dashboard content */}
        <section className="mt-8 grid gap-6 lg:grid-cols-3">

          {/* Recommended jobs */}
          <div className="rounded-3xl border border-[#E8EDF7] bg-white p-6 shadow-[0_10px_40px_rgba(31,54,100,0.05)] lg:col-span-2">

            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-[#17233D]">
                  Recommended Jobs
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Explore available opportunities
                </p>
              </div>

              <button
                onClick={() => navigate("/student/jobs")}
                className="shrink-0 text-sm font-semibold text-blue-600 transition hover:text-purple-600"
              >
                View all →
              </button>
            </div>

            <div className="mt-6 space-y-4">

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
                  className="rounded-2xl border border-slate-100 bg-[#FAFBFF] p-5 transition hover:border-blue-200 hover:bg-blue-50/40 hover:shadow-sm"
                >

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 text-lg font-bold text-blue-700">
                          {(
                            job.title ||
                            job.jobTitle ||
                            job.role ||
                            "J"
                          ).charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                          <h4 className="truncate font-bold text-[#17233D]">
                            {job.title ||
                              job.jobTitle ||
                              job.role ||
                              "Untitled job"}
                          </h4>

                          <p className="mt-1 text-sm text-slate-500">
                            {job.company || "Company details unavailable"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {job.location && (
                          <span className="rounded-lg bg-white px-3 py-1.5 text-xs text-slate-500 shadow-sm">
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
                      className="shrink-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:scale-[1.02]"
                    >
                      View Job →
                    </button>

                  </div>
                </div>
              ))}

            </div>
          </div>

          {/* Recent applications */}
          <div className="rounded-3xl border border-[#E8EDF7] bg-white p-6 shadow-[0_10px_40px_rgba(31,54,100,0.05)]">

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#17233D]">
                  Recent Applications
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Your application activity
                </p>
              </div>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-lg text-purple-600">
                ▤
              </span>
            </div>

            <div className="mt-6 space-y-5">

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
                      className="border-b border-slate-100 pb-5 last:border-0 last:pb-0"
                    >
                      <p className="font-semibold text-[#263858]">
                        {application.job?.title ||
                          application.job?.jobTitle ||
                          application.jobTitle ||
                          application.job?.role ||
                          "Job Application"}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {application.job?.company ||
                          application.company ||
                          "Company"}
                      </p>

                      <span
                        className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle}`}
                      >
                        {status || "Application submitted"}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-500">
                    ▤
                  </div>

                  <p className="mt-4 font-semibold text-slate-700">
                    No applications yet
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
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
        <section className="mt-8 overflow-hidden rounded-3xl border border-purple-100 bg-gradient-to-r from-[#EFF5FF] via-[#F5F3FF] to-[#F8F4FF] p-6 md:p-8">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl text-purple-600 shadow-sm">
                ✦
              </div>

              <div>
                <p className="text-xs font-bold tracking-widest text-purple-600">
                  POWERED BY GEMINI AI
                </p>

                <h3 className="mt-2 text-xl font-black text-[#17233D]">
                  Is your resume ready for your dream job?
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
                  Get an AI-powered resume analysis, check your ATS compatibility
                  and discover ways to improve your profile.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate("/student/analyze-resume")}
              className="shrink-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02]"
            >
              Analyse My Resume →
            </button>

          </div>
        </section>

        {/* Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© PlaceSync · Student Career Workspace</p>
          <p>Building your next opportunity ✦</p>
        </footer>

      </main>
    </div>
  );
}

export default StudentDashboard;

