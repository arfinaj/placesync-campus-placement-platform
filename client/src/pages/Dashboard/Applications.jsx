
import { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  Sparkles,
  Search,
} from "lucide-react";
import API_URL from "../../config/api";
function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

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
          setError(data.message || "Error loading applications");
          return;
        }

        setApplications(data.applications || []);
      } catch (error) {
        console.error(error);
        setError("Unable to load applications");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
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

  const getStatusStyle = (status) => {
    const value = String(status || "").toLowerCase();

    if (value.includes("shortlist")) {
      return "bg-amber-50 text-amber-600 border-amber-100";
    }

    if (value.includes("interview")) {
      return "bg-purple-50 text-purple-600 border-purple-100";
    }

    if (value.includes("select")) {
      return "bg-emerald-50 text-emerald-600 border-emerald-100";
    }

    if (value.includes("reject")) {
      return "bg-red-50 text-red-600 border-red-100";
    }

    if (value.includes("applied")) {
      return "bg-blue-50 text-blue-600 border-blue-100";
    }

    return "bg-slate-100 text-slate-500 border-slate-200";
  };

  const filteredApplications = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return applications;

    return applications.filter((application) =>
      [
        application.job?.title,
        application.job?.company,
        application.job?.location,
        application.status,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        )
    );
  }, [applications, search]);

  const getCount = (status) =>
    applications.filter((application) =>
      String(application.status || "")
        .toLowerCase()
        .includes(status)
    ).length;

  const stats = [
    {
      label: "Total Applications",
      value: applications.length,
      icon: "▤",
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Applied",
      value: getCount("applied"),
      icon: "◷",
      color: "bg-cyan-50 text-cyan-600",
    },
    {
      label: "Shortlisted",
      value: getCount("shortlist"),
      icon: "✧",
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Selected",
      value: getCount("select"),
      icon: "✓",
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  const formatDate = (date) => {
    if (!date || isNaN(new Date(date).getTime())) {
      return "Not available";
    }

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="text-sm font-medium text-slate-500">
            Loading your applications...
          </p>
        </div>
      </div>
    );
  }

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

      {/* Responsive Sidebar */}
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

        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-8 sm:py-8 lg:px-10">

          {/* Header */}
          <header className="mb-6 sm:mb-9">
            <p className="mb-2 text-[10px] font-semibold tracking-wider text-blue-600 sm:mb-3 sm:text-sm">
              STUDENT PORTAL / MY APPLICATIONS
            </p>

            <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
              Track Your{" "}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                Progress.
              </span>
            </h2>

            <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-7">
              Keep track of your applications, monitor recruitment progress,
              and stay updated on your career opportunities.
            </p>
          </header>

          {/* Statistics */}
          {!error && (
            <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-9 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100/50 sm:rounded-2xl sm:p-5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium leading-4 text-slate-400 sm:text-sm">
                        {stat.label}
                      </p>

                      <h3 className="mt-1.5 text-2xl font-extrabold text-slate-800 sm:mt-3 sm:text-3xl">
                        {stat.value}
                      </h3>
                    </div>

                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold sm:h-12 sm:w-12 sm:rounded-2xl sm:text-xl ${stat.color}`}
                    >
                      {stat.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mb-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs text-red-600 sm:rounded-2xl sm:px-5 sm:py-4 sm:text-sm">
              {error}
            </div>
          )}

          {/* Empty State */}
          {!error && applications.length === 0 && (
            <div className="rounded-2xl border border-slate-100 bg-white px-5 py-10 text-center shadow-sm sm:rounded-3xl sm:px-6 sm:py-16">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl text-blue-600 sm:mb-5 sm:h-16 sm:w-16 sm:rounded-2xl sm:text-3xl">
                ▤
              </div>

              <h3 className="text-lg font-bold text-slate-800 sm:text-xl">
                Your journey starts here!
              </h3>

              <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">
                You haven't applied for any jobs yet. Explore available
                opportunities and submit your first application.
              </p>

              <button
                onClick={() => navigate("/student/jobs")}
                className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-100 transition hover:-translate-y-0.5 sm:mt-6 sm:px-6 sm:py-3 sm:text-sm"
              >
                Explore Jobs →
              </button>
            </div>
          )}

          {/* Applications Section */}
          {!error && applications.length > 0 && (
            <>
              <div className="mb-5 flex flex-col gap-3 sm:mb-7 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 sm:text-xl">
                    Your Applications
                  </h3>

                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                    {applications.length} application
                    {applications.length !== 1 ? "s" : ""} submitted
                  </p>
                </div>

                {/* Search */}
                <div className="relative w-full sm:max-w-sm">
                  <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search company, role, status..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-xs text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50 sm:py-3 sm:pl-11 sm:pr-4 sm:text-sm"
                  />
                </div>
              </div>

              {/* No Search Results */}
              {filteredApplications.length === 0 && (
                <div className="rounded-2xl border border-slate-100 bg-white px-5 py-10 text-center shadow-sm sm:rounded-3xl sm:px-6 sm:py-14">
                  <h3 className="text-base font-bold text-slate-800 sm:text-lg">
                    No matching applications
                  </h3>

                  <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                    Try a different company, role, or status.
                  </p>

                  <button
                    onClick={() => setSearch("")}
                    className="mt-5 rounded-xl bg-blue-50 px-5 py-2.5 text-xs font-semibold text-blue-600 hover:bg-blue-100 sm:text-sm"
                  >
                    Clear Search
                  </button>
                </div>
              )}

              {/* Application Cards */}
              {filteredApplications.length > 0 && (
                <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {filteredApplications.map((application) => (
                    <div
                      key={application._id}
                      className="group flex min-w-0 flex-col rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50 sm:rounded-3xl sm:p-6"
                    >
                      {/* Company */}
                      <div className="mb-4 flex items-start justify-between gap-2 sm:mb-6 sm:gap-3">
                        <div className="min-w-0">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 text-lg font-bold text-blue-600 sm:mb-4 sm:h-12 sm:w-12 sm:rounded-2xl sm:text-xl">
                            {(application.job?.company || "J")
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <p className="text-xs font-semibold text-blue-600 sm:text-sm">
                            {application.job?.company || "Company"}
                          </p>

                          <h3 className="mt-1 break-words text-lg font-bold text-slate-800 transition group-hover:text-blue-600 sm:text-xl">
                            {application.job?.title || "Job Position"}
                          </h3>
                        </div>

                        <span className="shrink-0 rounded-lg bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-400 sm:px-2.5 sm:text-xs">
                          #{String(application._id).slice(-5)}
                        </span>
                      </div>

                      {/* Job Information */}
                      <div className="space-y-3 rounded-xl bg-slate-50/80 p-3 sm:space-y-4 sm:rounded-2xl sm:p-4">
                        <div className="flex items-start justify-between gap-2 text-xs sm:gap-3 sm:text-sm">
                          <span className="shrink-0 text-slate-400">
                            Location
                          </span>

                          <span className="break-words text-right font-medium text-slate-700">
                            {application.job?.location || "Not specified"}
                          </span>
                        </div>

                        <div className="flex items-start justify-between gap-2 text-xs sm:gap-3 sm:text-sm">
                          <span className="shrink-0 text-slate-400">
                            Job Type
                          </span>

                          <span className="break-words text-right font-medium text-slate-700">
                            {application.job?.jobType || "Not specified"}
                          </span>
                        </div>

                        <div className="flex items-start justify-between gap-2 text-xs sm:gap-3 sm:text-sm">
                          <span className="shrink-0 text-slate-400">
                            Salary
                          </span>

                          <span className="break-words text-right font-medium text-slate-700">
                            {application.job?.salary || "Not specified"}
                          </span>
                        </div>

                        <div className="flex items-start justify-between gap-2 text-xs sm:gap-3 sm:text-sm">
                          <span className="shrink-0 text-slate-400">
                            Applied On
                          </span>

                          <span className="text-right font-medium text-slate-700">
                            {formatDate(application.createdAt)}
                          </span>
                        </div>
                      </div>

                      {/* Status */}
                      <div className="mt-4 sm:mt-6">
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:mb-3 sm:text-xs">
                          Application Status
                        </p>

                        <span
                          className={`inline-flex max-w-full rounded-full border px-3 py-1.5 text-[10px] font-semibold sm:px-4 sm:py-2 sm:text-xs ${getStatusStyle(application.status)}`}
                        >
                          {application.status || "Pending"}
                        </span>
                      </div>

                      {/* Deadline */}
                      <div className="mt-4 border-t border-slate-100 pt-4 sm:mt-5 sm:pt-5">
                        <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
                          Application Deadline
                        </p>

                        <p className="mt-1 text-xs font-semibold text-slate-700 sm:text-sm">
                          {formatDate(application.job?.deadline)}
                        </p>
                      </div>

                      {/* View Details */}
                      <button
                        onClick={() =>
                          navigate(`/applications/${application._id}`)
                        }
                        className="mt-4 w-full rounded-xl border border-blue-100 bg-blue-50 px-3 py-3 text-xs font-semibold text-blue-600 transition hover:border-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white sm:mt-6 sm:px-4 sm:py-3.5 sm:text-sm"
                      >
                        View Application Details →
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Footer */}
          <footer className="mt-8 border-t border-slate-200 py-5 text-center sm:mt-14 sm:py-6">
            <p className="text-[10px] text-slate-400 sm:text-xs">
              © {new Date().getFullYear()} PlaceSync. All rights reserved.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default MyApplications;
