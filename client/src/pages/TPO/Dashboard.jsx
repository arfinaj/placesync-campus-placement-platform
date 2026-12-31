
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Building2,
  Users,
  FileText,
  CalendarDays,
  TrendingUp,
  Clock,
  CheckCircle2,
  Menu,
  X,
  LogOut,
  RefreshCw,
  LoaderCircle,
} from "lucide-react";
import API_URL from "../../config/api";
function Dashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
      return {};
    }
  });

  const college = user.college || "Your College";

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch(
        `${API_URL}/api/tpo/dashboard`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load dashboard");
      }

      setDashboard(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNavigation = (path) => {
    setMobileMenu(false);
    navigate(path);
  };

  const stats = dashboard?.stats || {};
  const pipeline = dashboard?.applicationPipeline || {};
  const interviewStats = dashboard?.interviewStats || {};

  const statCards = [
    {
      title: "Total Students",
      value: stats.totalStudents ?? 0,
      subtitle: "Registered students",
      icon: Users,
      color: "blue",
    },
    {
      title: "Recruiters",
      value: stats.totalRecruiters ?? 0,
      subtitle: "Registered recruiters",
      icon: BriefcaseBusiness,
      color: "purple",
    },
    {
      title: "Total Jobs",
      value: stats.totalJobs ?? 0,
      subtitle: `${stats.openJobs ?? 0} currently open`,
      icon: Building2,
      color: "cyan",
    },
    {
      title: "Applications",
      value: stats.totalApplications ?? 0,
      subtitle: "Total applications received",
      icon: FileText,
      color: "orange",
    },
  ];

  const pipelineItems = [
    {
      label: "Applied",
      value: pipeline.applied ?? 0,
      color: "bg-blue-500",
    },
    {
      label: "Shortlisted",
      value: pipeline.shortlisted ?? 0,
      color: "bg-purple-500",
    },
    {
      label: "Interview",
      value: pipeline.interview ?? 0,
      color: "bg-amber-500",
    },
    {
      label: "Selected",
      value: pipeline.selected ?? 0,
      color: "bg-emerald-500",
    },
    {
      label: "Rejected",
      value: pipeline.rejected ?? 0,
      color: "bg-rose-500",
    },
  ];

  const monthlyData = (() => {
    const records = dashboard?.monthlyApplications || [];
    const months = [];

    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setDate(1);
      date.setMonth(date.getMonth() - i);

      const year = date.getFullYear();
      const month = date.getMonth() + 1;

      const record = records.find(
        (item) =>
          item._id?.year === year &&
          item._id?.month === month
      );

      months.push({
        label: date.toLocaleString("en-IN", {
          month: "short",
        }),
        count: record?.count || 0,
      });
    }

    return months;
  })();

  const maxMonthlyValue = Math.max(
    ...monthlyData.map((item) => item.count),
    1
  );

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    const styles = {
      Applied: "bg-blue-50 text-blue-700",
      Shortlisted: "bg-purple-50 text-purple-700",
      Interview: "bg-amber-50 text-amber-700",
      Selected: "bg-emerald-50 text-emerald-700",
      Rejected: "bg-rose-50 text-rose-700",
      Open: "bg-emerald-50 text-emerald-700",
      Closed: "bg-gray-100 text-gray-600",
      Scheduled: "bg-blue-50 text-blue-700",
      Completed: "bg-emerald-50 text-emerald-700",
      Cancelled: "bg-rose-50 text-rose-700",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  const getInitials = (name) => {
    if (!name) return "U";

    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  const sidebarItems = [
    {
      name: "Dashboard",
      icon: "⌂",
      path: "/tpo/dashboard",
    },
    {
      name: "Recruiters",
      icon: "▤",
      path: "/tpo/recruiters",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FE] text-slate-800">

      {/* Mobile backdrop */}
      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[190px] flex-col overflow-hidden border-r border-[#E9EDF7] bg-white px-2.5 py-2 shadow-[4px_0_25px_rgba(31,54,100,0.08)] transition-transform duration-300 ease-in-out min-[380px]:w-[205px] sm:w-64 sm:px-5 sm:py-4 md:z-30 md:translate-x-0 md:shadow-[4px_0_25px_rgba(31,54,100,0.03)] ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Branding */}
        <div className="mb-5 flex shrink-0 items-center gap-2 sm:mb-8 sm:gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-md shadow-blue-200 sm:h-10 sm:w-10">
            <BriefcaseBusiness
              size={17}
              className="text-white sm:hidden"
            />
            <BriefcaseBusiness
              size={21}
              className="hidden text-white sm:block"
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-800 sm:text-2xl">
              Place<span className="text-blue-600">Sync</span>
            </h1>
            <p className="text-[9px] text-slate-400 sm:text-[10px]">
              Placement Platform
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="shrink-0">
          <p className="mb-2 px-2 text-[9px] font-bold tracking-[0.16em] text-slate-400 sm:mb-3 sm:px-3 sm:text-[10px]">
            WORKSPACE
          </p>

          <div className="space-y-1 sm:space-y-2">
            {sidebarItems.map((item) => {
              const active =
                window.location.pathname === item.path;

              return (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.path)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[11px] font-semibold transition-all sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm ${
                    active
                      ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-sm"
                      : "border border-transparent text-slate-500 hover:border-blue-100 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  <span className="w-4 shrink-0 text-center text-sm sm:w-5 sm:text-lg">
                    {item.icon}
                  </span>
                  {item.name}
                </button>
              );
            })}
          </div>
        </nav>

        {/* TPO information */}
        <div className="mt-5 shrink-0 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-2.5 sm:mt-7 sm:rounded-2xl sm:p-4">
          <p className="mb-1 text-[9px] font-extrabold tracking-wider text-blue-700 sm:text-[10px]">
            TPO PORTAL
          </p>

          <p className="text-[11px] font-bold text-slate-800 sm:text-sm">
            Placement Coordinator
          </p>

          <p className="mt-1 text-[9px] leading-3 text-slate-500 sm:text-xs sm:leading-5">
            Manage your institution's placement activities.
          </p>
        </div>

        {/* Bottom section */}
        <div className="mt-auto shrink-0 pt-2">
          <div className="mb-2 rounded-xl border border-slate-100 bg-slate-50 p-2.5 sm:mb-4 sm:rounded-2xl sm:p-4">
            <div className="mb-1.5 flex items-center gap-2">
              <Building2
                size={13}
                className="shrink-0 text-purple-600"
              />
              <span className="text-[9px] font-bold text-slate-500 sm:text-[10px]">
                YOUR INSTITUTION
              </span>
            </div>

            <p className="truncate text-[10px] font-bold text-slate-800 sm:text-sm">
              {college}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
          >
            <LogOut size={16} className="shrink-0" />
            Sign out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen md:ml-64">

        {/* Topbar */}
      {/* Topbar */}
<header className="sticky top-0 z-30 flex h-[54px] items-center justify-between border-b border-slate-100 bg-white/95 px-4 backdrop-blur sm:h-[68px] sm:px-8 lg:px-10">
  <div className="min-w-0">
    <p className="hidden text-xs font-medium text-slate-400 sm:block">
      Placement Management / Overview
    </p>

    <h2 className="truncate text-base font-extrabold text-slate-900 sm:mt-0.5 sm:text-xl">
      Coordinator Dashboard
    </h2>
  </div>

  <div className="flex shrink-0 items-center gap-2 sm:gap-4">
    <button
      onClick={fetchDashboard}
      disabled={loading}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-100 bg-white text-slate-500 transition hover:bg-blue-50 hover:text-blue-600 sm:h-10 sm:w-10"
      title="Refresh dashboard"
    >
      <RefreshCw
        size={17}
        className={loading ? "animate-spin" : ""}
      />
    </button>

    <div className="hidden items-center gap-3 border-l border-slate-100 pl-4 sm:flex">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-xs font-bold text-white shadow-sm">
        {getInitials(user.name)}
      </div>

      <div>
        <p className="text-sm font-bold text-slate-800">
          {user.name || "Coordinator"}
        </p>
        <p className="text-xs text-slate-400">
          Placement Coordinator
        </p>
      </div>
    </div>

    {/* Menu icon on the RIGHT */}
    <button
      onClick={() => setMobileMenu(!mobileMenu)}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 md:hidden"
      aria-label="Toggle navigation"
    >
      {mobileMenu ? <X size={21} /> : <Menu size={21} />}
    </button>
  </div>
</header>

        <div className="mx-auto max-w-[1600px] px-3 py-5 sm:px-8 sm:py-8 lg:px-10">

          {/* Welcome Section */}
          <section className="mb-5 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:mb-7 sm:rounded-3xl sm:p-7 lg:p-9">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-2.5 py-1 text-[9px] font-bold text-blue-700 sm:px-3 sm:py-1.5 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              INSTITUTION OVERVIEW
            </div>

            <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:mt-4 sm:text-4xl lg:text-5xl">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                {user.name?.split(" ")[0] || "Coordinator"}.
              </span>
            </h1>

            <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-7">
              Here's an overview of placement activities, student
              applications, recruiter engagement and upcoming interviews
              at your institution.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-600 sm:mt-5 sm:text-sm">
              <Building2 size={16} className="text-purple-500" />
              <span className="truncate">{college}</span>
            </div>
          </section>

          {/* Error */}
          {error && (
            <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 sm:mb-7 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <p className="text-sm font-bold text-red-700">
                  Unable to load dashboard
                </p>
                <p className="mt-1 text-xs text-red-600">
                  {error}
                </p>
              </div>

              <button
                onClick={fetchDashboard}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 sm:text-sm"
              >
                Try again
              </button>
            </div>
          )}

          {/* Loading */}
          {loading && !dashboard ? (
            <div className="flex min-h-[45vh] flex-col items-center justify-center">
              <LoaderCircle
                size={34}
                className="animate-spin text-blue-500"
              />
              <p className="mt-4 text-xs font-medium text-slate-500 sm:text-sm">
                Loading your placement dashboard...
              </p>
            </div>
          ) : (
            <>
              {/* Statistics */}
              <section className="mb-5 grid grid-cols-2 gap-3 sm:mb-7 sm:gap-5 xl:grid-cols-4">
                {statCards.map((card) => {
                  const Icon = card.icon;

                  const colorStyles = {
                    blue: "bg-blue-50 text-blue-600",
                    purple: "bg-purple-50 text-purple-600",
                    cyan: "bg-cyan-50 text-cyan-600",
                    orange: "bg-orange-50 text-orange-600",
                  };

                  return (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-slate-100 bg-white p-3.5 shadow-sm transition hover:shadow-md sm:p-5 lg:p-6"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold text-slate-500 sm:text-sm">
                            {card.title}
                          </p>

                          <h3 className="mt-2 text-2xl font-extrabold text-slate-900 sm:mt-4 sm:text-3xl">
                            {card.value}
                          </h3>
                        </div>

                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${colorStyles[card.color]}`}
                        >
                          <Icon size={17} />
                        </div>
                      </div>

                      <div className="mt-3 flex items-center gap-1.5 text-[9px] text-slate-400 sm:mt-5 sm:text-xs">
                        <TrendingUp
                          size={13}
                          className="shrink-0 text-emerald-500"
                        />
                        <span>{card.subtitle}</span>
                      </div>
                    </div>
                  );
                })}
              </section>

              {/* Pipeline and Monthly Activity */}
              <section className="mb-5 grid grid-cols-1 gap-4 xl:mb-7 xl:grid-cols-2 xl:gap-5">

                {/* Application Pipeline */}
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-800 sm:text-lg">
                        Application Pipeline
                      </h3>
                      <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                        Student application progress
                      </p>
                    </div>

                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:h-10 sm:w-10">
                      <FileText size={17} />
                    </div>
                  </div>

                  <div className="space-y-5 p-4 sm:p-6">
                    {pipelineItems.map((item) => {
                      const total = stats.totalApplications || 0;

                      const percentage = total
                        ? Math.round((item.value / total) * 100)
                        : 0;

                      return (
                        <div key={item.label}>
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-600 sm:text-sm">
                              {item.label}
                            </span>

                            <span className="text-xs font-bold text-slate-800 sm:text-sm">
                              {item.value}
                              <span className="ml-2 font-medium text-slate-400">
                                {percentage}%
                              </span>
                            </span>
                          </div>

                          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${item.color} transition-all duration-500`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Monthly Applications */}
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-800 sm:text-lg">
                        Application Activity
                      </h3>
                      <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                        Applications over the last six months
                      </p>
                    </div>

                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:h-10 sm:w-10">
                      <TrendingUp size={17} />
                    </div>
                  </div>

                  <div className="flex h-52 items-end justify-around gap-2 px-3 pb-4 pt-5 sm:h-60 sm:gap-3 sm:px-6">
                    {monthlyData.map((item) => {
                      const height = item.count
                        ? Math.max(
                            (item.count / maxMonthlyValue) * 100,
                            5
                          )
                        : 3;

                      return (
                        <div
                          key={item.label}
                          className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                        >
                          <span className="text-[10px] font-bold text-slate-600 sm:text-xs">
                            {item.count}
                          </span>

                          <div className="flex w-full flex-1 items-end justify-center">
                            <div
                              className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-blue-600 via-cyan-500 to-purple-500 transition-all duration-500"
                              style={{ height: `${height}%` }}
                            />
                          </div>

                          <span className="text-[10px] font-semibold text-slate-400 sm:text-xs">
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Interview Statistics */}
              <section className="mb-5 grid grid-cols-1 gap-3 sm:mb-7 sm:grid-cols-3 sm:gap-5">
                {[
                  {
                    title: "Total Interviews",
                    value:
                      interviewStats.total ??
                      stats.totalInterviews ??
                      0,
                    icon: CalendarDays,
                    color: "blue",
                  },
                  {
                    title: "Upcoming Interviews",
                    value: stats.upcomingInterviews ?? 0,
                    icon: Clock,
                    color: "purple",
                  },
                  {
                    title: "Completed Interviews",
                    value:
                      interviewStats.completed ??
                      stats.completedInterviews ??
                      0,
                    icon: CheckCircle2,
                    color: "emerald",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  const colors = {
                    blue: "bg-blue-50 text-blue-600",
                    purple: "bg-purple-50 text-purple-600",
                    emerald: "bg-emerald-50 text-emerald-600",
                  };

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:gap-4 sm:p-5"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 ${colors[item.color]}`}
                      >
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold text-slate-400 sm:text-xs">
                          {item.title}
                        </p>
                        <h3 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                          {item.value}
                        </h3>
                      </div>
                    </div>
                  );
                })}
              </section>

              {/* Recent Jobs */}
              <section className="mb-5 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm sm:mb-7">
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-800 sm:text-lg">
                      Recent Job Postings
                    </h3>
                    <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                      Latest opportunities added by recruiters
                    </p>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:h-10 sm:w-10">
                    <BriefcaseBusiness size={17} />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left">
                    <thead>
                      <tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400">
                        <th className="px-5 py-3.5 font-bold sm:px-6">
                          Job
                        </th>
                        <th className="px-5 py-3.5 font-bold sm:px-6">
                          Recruiter
                        </th>
                        <th className="px-5 py-3.5 font-bold sm:px-6">
                          Posted
                        </th>
                        <th className="px-5 py-3.5 font-bold sm:px-6">
                          Status
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-50">
                      {(dashboard?.recentJobs || []).length > 0 ? (
                        dashboard.recentJobs.map((job) => (
                          <tr
                            key={job._id}
                            className="transition hover:bg-slate-50/70"
                          >
                            <td className="px-5 py-4 sm:px-6">
                              <p className="text-xs font-bold text-slate-800 sm:text-sm">
                                {job.title}
                              </p>
                              <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                                {job.company}
                              </p>
                            </td>

                            <td className="px-5 py-4 text-xs text-slate-600 sm:px-6 sm:text-sm">
                              {job.recruiter?.name || "Recruiter"}
                            </td>

                            <td className="px-5 py-4 text-xs text-slate-500 sm:px-6 sm:text-sm">
                              {formatDate(job.createdAt)}
                            </td>

                            <td className="px-5 py-4 sm:px-6">
                              <span
                                className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold sm:text-xs ${getStatusStyle(
                                  job.status
                                )}`}
                              >
                                {job.status || "Open"}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="4"
                            className="py-10 text-center text-xs text-slate-400"
                          >
                            No job postings available yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Recent Applications */}
              <section className="mb-5 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm sm:mb-7">
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-800 sm:text-lg">
                      Recent Applications
                    </h3>
                    <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                      Latest student applications
                    </p>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:h-10 sm:w-10">
                    <Users size={17} />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left">
                    <thead>
                      <tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400">
                        <th className="px-5 py-3.5 font-bold sm:px-6">
                          Student
                        </th>
                        <th className="px-5 py-3.5 font-bold sm:px-6">
                          Job Applied
                        </th>
                        <th className="px-5 py-3.5 font-bold sm:px-6">
                          Applied On
                        </th>
                        <th className="px-5 py-3.5 font-bold sm:px-6">
                          Status
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-50">
                      {(dashboard?.recentApplications || []).length > 0 ? (
                        dashboard.recentApplications.map((application) => (
                          <tr
                            key={application._id}
                            className="transition hover:bg-slate-50/70"
                          >
                            <td className="px-5 py-4 sm:px-6">
                              <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 text-xs font-extrabold text-blue-700">
                                  {getInitials(application.student?.name)}
                                </div>

                                <div>
                                  <p className="text-xs font-bold text-slate-800 sm:text-sm">
                                    {application.student?.name || "Student"}
                                  </p>
                                  <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                                    {application.student?.email || ""}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="px-5 py-4 sm:px-6">
                              <p className="text-xs font-semibold text-slate-700 sm:text-sm">
                                {application.job?.title || "Job unavailable"}
                              </p>
                              <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                                {application.job?.company || ""}
                              </p>
                            </td>

                            <td className="px-5 py-4 text-xs text-slate-500 sm:px-6 sm:text-sm">
                              {formatDate(application.createdAt)}
                            </td>

                            <td className="px-5 py-4 sm:px-6">
                              <span
                                className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold sm:text-xs ${getStatusStyle(
                                  application.status
                                )}`}
                              >
                                {application.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="4"
                            className="py-10 text-center text-xs text-slate-400"
                          >
                            No applications received yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Upcoming Interviews */}
              <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-800 sm:text-lg">
                      Upcoming Interviews
                    </h3>
                    <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                      Scheduled student interviews
                    </p>
                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:h-10 sm:w-10">
                    <CalendarDays size={17} />
                  </div>
                </div>

                <div className="p-3 sm:p-6">
                  {(dashboard?.upcomingInterviewList || []).length > 0 ? (
                    <div className="space-y-3">
                      {dashboard.upcomingInterviewList.map((interview) => (
                        <div
                          key={interview._id}
                          className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 transition hover:border-blue-100 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:rounded-2xl sm:p-4"
                        >
                          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 sm:h-12 sm:w-12">
                              <CalendarDays size={20} />
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-xs font-bold text-slate-800 sm:text-sm">
                                {interview.title ||
                                  interview.job?.title ||
                                  "Interview"}
                              </p>

                              <p className="mt-1 truncate text-[10px] text-slate-500 sm:text-xs">
                                {interview.student?.name || "Student"} ·{" "}
                                {interview.company ||
                                  interview.job?.company ||
                                  "Company"}
                              </p>

                              <p className="mt-1 truncate text-[10px] text-slate-400 sm:text-xs">
                                Recruiter:{" "}
                                {interview.recruiter?.name || "Recruiter"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-3 sm:block sm:shrink-0 sm:text-right">
                            <p className="text-xs font-bold text-slate-700 sm:text-sm">
                              {formatDate(interview.date)}
                            </p>

                            <span
                              className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-bold sm:mt-2 sm:text-xs ${getStatusStyle(
                                interview.status
                              )}`}
                            >
                              {interview.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center sm:py-10">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-500 sm:h-14 sm:w-14">
                        <CalendarDays size={23} />
                      </div>

                      <p className="mt-3 text-sm font-bold text-slate-700">
                        No upcoming interviews
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Scheduled interviews will appear here.
                      </p>
                    </div>
                  )}
                </div>
              </section>
            </>
          )}

          <footer className="py-7 text-center text-[10px] text-slate-400 sm:py-10 sm:text-xs">
            © 2026 PlaceSync · Placement Management System
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
