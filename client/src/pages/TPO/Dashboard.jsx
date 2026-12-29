
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  FileText,
  CalendarDays,
  TrendingUp,
  ArrowUpRight,
  Building2,
  Clock,
  CheckCircle2,
  XCircle,
  Menu,
  LogOut,
  RefreshCw,
  Bell,
  Search,
  ChevronRight,
  UserRound,
  LoaderCircle
} from "lucide-react";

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
        "http://localhost:5000/api/tpo/dashboard",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load dashboard"
        );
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

  const stats = dashboard?.stats || {};
  const pipeline = dashboard?.applicationPipeline || {};
  const interviewStats = dashboard?.interviewStats || {};

  const statCards = [
    {
      title: "Total Students",
      value: stats.totalStudents ?? 0,
      subtitle: "Registered students",
      icon: GraduationCap,
      color: "blue"
    },
    {
      title: "Recruiters",
      value: stats.totalRecruiters ?? 0,
      subtitle: "Registered recruiters",
      icon: BriefcaseBusiness,
      color: "purple"
    },
    {
      title: "Total Jobs",
      value: stats.totalJobs ?? 0,
      subtitle: `${stats.openJobs ?? 0} currently open`,
      icon: Building2,
      color: "cyan"
    },
    {
      title: "Applications",
      value: stats.totalApplications ?? 0,
      subtitle: "Total applications received",
      icon: FileText,
      color: "orange"
    }
  ];

  const pipelineItems = [
    {
      label: "Applied",
      value: pipeline.applied ?? 0,
      color: "bg-blue-500"
    },
    {
      label: "Shortlisted",
      value: pipeline.shortlisted ?? 0,
      color: "bg-purple-500"
    },
    {
      label: "Interview",
      value: pipeline.interview ?? 0,
      color: "bg-amber-500"
    },
    {
      label: "Selected",
      value: pipeline.selected ?? 0,
      color: "bg-emerald-500"
    },
    {
      label: "Rejected",
      value: pipeline.rejected ?? 0,
      color: "bg-rose-500"
    }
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
          month: "short"
        }),
        count: record?.count || 0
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
      year: "numeric"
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
      Cancelled: "bg-rose-50 text-rose-700"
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

  return (
    <div className="min-h-screen bg-[#f7f8ff] text-gray-800">

      {/* Mobile overlay */}
      {mobileMenu && (
        <div
          className="fixed inset-0 bg-gray-900/30 z-40 md:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-white border-r border-gray-100 shadow-sm flex flex-col transition-transform duration-300 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >

        {/* Brand */}
        <div className="px-7 pt-8 pb-7">
          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-200">
              <GraduationCap size={27} className="text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                Place<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600">Sync</span>
              </h1>

              <p className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase">
                Placement Platform
              </p>
            </div>

          </div>
        </div>

        <div className="px-6 mb-8">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 border border-blue-100">

            <div className="flex items-center gap-2 mb-2">
              <Users size={17} className="text-blue-600" />
              <span className="text-xs font-extrabold tracking-wider text-blue-700">
                TPO PORTAL
              </span>
            </div>

            <p className="text-sm font-semibold text-gray-800">
              Placement Coordinator
            </p>

            <p className="text-xs text-gray-500 mt-1 leading-5">
              Manage your institution's placement activities.
            </p>

          </div>
        </div>

        {/* Navigation */}
   
{/* Navigation */}
<div className="px-5">
  <p className="text-[10px] font-bold tracking-[0.18em] text-gray-400 uppercase px-3 mb-4">
    WORKSPACE
  </p>

  {/* Dashboard */}
  <button
    onClick={() => {
      navigate("/tpo/dashboard");
      setMobileMenu(false);
    }}
    className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 mb-2 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-100 shadow-sm"
  >
    <LayoutDashboard size={19} />
    Dashboard
  </button>

  {/* Recruiters */}
  <button
    onClick={() => {
      navigate("/tpo/recruiters");
      setMobileMenu(false);
    }}
    className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-700 border border-transparent hover:border-blue-100 transition-all duration-200"
  >
    <Users size={19} />
    Recruiters
  </button>
</div>


        {/* College card */}
        <div className="mt-auto px-5 pb-5">

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Building2 size={16} className="text-purple-600" />
              <span className="text-xs font-bold text-gray-500">
                YOUR INSTITUTION
              </span>
            </div>

            <p className="text-sm font-bold text-gray-800 leading-5">
              {college}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:text-red-600 hover:bg-red-50 transition font-semibold text-sm"
          >
            <LogOut size={19} />
            Logout
          </button>

        </div>
      </aside>

      {/* Main content */}
      <main className="md:ml-72 min-h-screen">

        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-gray-100 px-5 sm:px-8 lg:px-10 py-4">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <button
                onClick={() => setMobileMenu(true)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <Menu size={22} />
              </button>

              <div>
                <p className="text-xs text-gray-400 font-medium">
                  Placement Management / Overview
                </p>

                <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
                  Coordinator Dashboard
                </h2>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <button
                onClick={fetchDashboard}
                disabled={loading}
                className="p-2.5 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 text-gray-500 transition"
                title="Refresh dashboard"
              >
                <RefreshCw
                  size={18}
                  className={loading ? "animate-spin" : ""}
                />
              </button>

              <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-gray-100">

                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-blue-100">
                  {getInitials(user.name)}
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-800">
                    {user.name || "Coordinator"}
                  </p>
                  <p className="text-xs text-gray-400">
                    Placement Coordinator
                  </p>
                </div>

              </div>

            </div>

          </div>
        </header>

        <div className="px-5 sm:px-8 lg:px-10 py-8 max-w-[1600px] mx-auto">

          {/* Hero */}
          <section className="relative overflow-hidden rounded-[28px] bg-white border border-gray-100 shadow-sm p-7 sm:p-10 mb-8">

            <div className="absolute -right-20 -top-28 w-80 h-80 bg-purple-100/70 rounded-full blur-3xl" />
            <div className="absolute right-48 bottom-0 w-64 h-64 bg-cyan-100/70 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-3xl">

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                INSTITUTION OVERVIEW
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900">
                Welcome back,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600">
                  {user.name?.split(" ")[0] || "Coordinator"}.
                </span>
              </h1>

              <p className="text-gray-500 mt-4 text-sm sm:text-base leading-7 max-w-2xl">
                Here's an overview of placement activities, student
                applications, recruiter engagement and upcoming interviews
                at your institution.
              </p>

              <div className="flex items-center gap-2 mt-6 text-sm font-semibold text-gray-600">
                <Building2 size={17} className="text-purple-500" />
                {college}
              </div>

            </div>

          </section>

          {/* Error */}
          {error && (
            <div className="mb-8 p-5 rounded-2xl bg-red-50 border border-red-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

              <div>
                <p className="font-bold text-red-700">
                  Unable to load dashboard
                </p>
                <p className="text-sm text-red-600 mt-1">
                  {error}
                </p>
              </div>

              <button
                onClick={fetchDashboard}
                className="px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700"
              >
                Try again
              </button>

            </div>
          )}

          {/* Loading */}
          {loading && !dashboard ? (
            <div className="flex flex-col items-center justify-center py-24">
              <LoaderCircle size={38} className="animate-spin text-blue-500" />
              <p className="text-gray-500 mt-4 font-medium">
                Loading your placement dashboard...
              </p>
            </div>
          ) : (
            <>

              {/* Stats */}
              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

                {statCards.map((card) => {
                  const Icon = card.icon;

                  const colorStyles = {
                    blue: "bg-blue-50 text-blue-600",
                    purple: "bg-purple-50 text-purple-600",
                    cyan: "bg-cyan-50 text-cyan-600",
                    orange: "bg-orange-50 text-orange-600"
                  };

                  return (
                    <div
                      key={card.title}
                      className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg hover:shadow-blue-100/40 transition duration-300"
                    >

                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold text-gray-500">
                            {card.title}
                          </p>

                          <h3 className="text-3xl font-extrabold text-gray-900 mt-4">
                            {card.value}
                          </h3>
                        </div>

                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colorStyles[card.color]}`}>
                          <Icon size={23} />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mt-5 text-xs text-gray-400">
                        <TrendingUp size={14} className="text-emerald-500" />
                        {card.subtitle}
                      </div>

                    </div>
                  );
                })}

              </section>

              {/* Pipeline + Monthly chart */}
              <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

                {/* Application pipeline */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-7">

                  <div className="flex items-center justify-between mb-7">
                    <div>
                      <h3 className="text-lg font-extrabold text-gray-900">
                        Application Pipeline
                      </h3>
                      <p className="text-sm text-gray-400 mt-1">
                        Student application progress
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                      <FileText size={20} />
                    </div>
                  </div>

                  <div className="space-y-6">

                    {pipelineItems.map((item) => {
                      const total = stats.totalApplications || 0;

                      const percentage = total
                        ? Math.round((item.value / total) * 100)
                        : 0;

                      return (
                        <div key={item.label}>

                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-semibold text-gray-600">
                              {item.label}
                            </span>

                            <span className="text-sm font-bold text-gray-800">
                              {item.value}
                              <span className="text-gray-400 font-medium ml-2">
                                {percentage}%
                              </span>
                            </span>
                          </div>

                          <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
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

                {/* Monthly applications */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-7">

                  <div className="flex items-center justify-between mb-7">
                    <div>
                      <h3 className="text-lg font-extrabold text-gray-900">
                        Application Activity
                      </h3>
                      <p className="text-sm text-gray-400 mt-1">
                        Applications over the last six months
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <TrendingUp size={20} />
                    </div>
                  </div>

                  <div className="h-52 flex items-end justify-around gap-3 px-2 pt-5">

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
                          className="flex-1 h-full flex flex-col justify-end items-center gap-3"
                        >

                          <span className="text-xs font-bold text-gray-600">
                            {item.count}
                          </span>

                          <div className="w-full flex justify-center items-end flex-1">
                            <div
                              className="w-full max-w-12 rounded-t-xl bg-gradient-to-t from-blue-600 via-cyan-500 to-purple-500 transition-all duration-500"
                              style={{ height: `${height}%` }}
                            />
                          </div>

                          <span className="text-xs font-semibold text-gray-400">
                            {item.label}
                          </span>

                        </div>
                      );
                    })}

                  </div>

                </div>

              </section>

              {/* Interview overview */}
              <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

                {[
                  {
                    title: "Total Interviews",
                    value: interviewStats.total ?? stats.totalInterviews ?? 0,
                    icon: CalendarDays,
                    color: "blue"
                  },
                  {
                    title: "Upcoming Interviews",
                    value: stats.upcomingInterviews ?? 0,
                    icon: Clock,
                    color: "purple"
                  },
                  {
                    title: "Completed Interviews",
                    value: interviewStats.completed ?? stats.completedInterviews ?? 0,
                    icon: CheckCircle2,
                    color: "emerald"
                  }
                ].map((item) => {
                  const Icon = item.icon;

                  const colors = {
                    blue: "bg-blue-50 text-blue-600",
                    purple: "bg-purple-50 text-purple-600",
                    emerald: "bg-emerald-50 text-emerald-600"
                  };

                  return (
                    <div
                      key={item.title}
                      className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex items-center gap-4"
                    >

                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[item.color]}`}>
                        <Icon size={22} />
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-gray-400">
                          {item.title}
                        </p>
                        <h3 className="text-2xl font-extrabold text-gray-900 mt-1">
                          {item.value}
                        </h3>
                      </div>

                    </div>
                  );
                })}

              </section>

              {/* Recent jobs */}
              <section className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-8 overflow-hidden">

                <div className="p-6 sm:p-7 flex items-center justify-between border-b border-gray-100">
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900">
                      Recent Job Postings
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">
                      Latest opportunities added by recruiters
                    </p>
                  </div>

                  <BriefcaseBusiness size={22} className="text-purple-500" />
                </div>

                <div className="overflow-x-auto">

                  <table className="w-full text-left min-w-[650px]">

                    <thead>
                      <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
                        <th className="px-7 py-4 font-bold">Job</th>
                        <th className="px-7 py-4 font-bold">Recruiter</th>
                        <th className="px-7 py-4 font-bold">Posted</th>
                        <th className="px-7 py-4 font-bold">Status</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-50">

                      {(dashboard?.recentJobs || []).length > 0 ? (
                        dashboard.recentJobs.map((job) => (
                          <tr key={job._id} className="hover:bg-gray-50/70">

                            <td className="px-7 py-5">
                              <p className="font-bold text-sm text-gray-800">
                                {job.title}
                              </p>
                              <p className="text-xs text-gray-400 mt-1">
                                {job.company}
                              </p>
                            </td>

                            <td className="px-7 py-5 text-sm text-gray-600">
                              {job.recruiter?.name || "Recruiter"}
                            </td>

                            <td className="px-7 py-5 text-sm text-gray-500">
                              {formatDate(job.createdAt)}
                            </td>

                            <td className="px-7 py-5">
                              <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getStatusStyle(job.status)}`}>
                                {job.status || "Open"}
                              </span>
                            </td>

                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center py-10 text-sm text-gray-400">
                            No job postings available yet.
                          </td>
                        </tr>
                      )}

                    </tbody>
                  </table>

                </div>

              </section>

              {/* Recent applications */}
              <section className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-8 overflow-hidden">

                <div className="p-6 sm:p-7 flex items-center justify-between border-b border-gray-100">
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900">
                      Recent Applications
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">
                      Latest student applications
                    </p>
                  </div>

                  <Users size={22} className="text-blue-500" />
                </div>

                <div className="overflow-x-auto">

                  <table className="w-full text-left min-w-[650px]">

                    <thead>
                      <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
                        <th className="px-7 py-4 font-bold">Student</th>
                        <th className="px-7 py-4 font-bold">Job Applied</th>
                        <th className="px-7 py-4 font-bold">Applied On</th>
                        <th className="px-7 py-4 font-bold">Status</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-50">

                      {(dashboard?.recentApplications || []).length > 0 ? (
                        dashboard.recentApplications.map((application) => (
                          <tr key={application._id} className="hover:bg-gray-50/70">

                            <td className="px-7 py-5">
                              <div className="flex items-center gap-3">

                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 text-blue-700 flex items-center justify-center text-xs font-extrabold">
                                  {getInitials(application.student?.name)}
                                </div>

                                <div>
                                  <p className="font-bold text-sm text-gray-800">
                                    {application.student?.name || "Student"}
                                  </p>
                                  <p className="text-xs text-gray-400 mt-1">
                                    {application.student?.email || ""}
                                  </p>
                                </div>

                              </div>
                            </td>

                            <td className="px-7 py-5">
                              <p className="text-sm font-semibold text-gray-700">
                                {application.job?.title || "Job unavailable"}
                              </p>
                              <p className="text-xs text-gray-400 mt-1">
                                {application.job?.company || ""}
                              </p>
                            </td>

                            <td className="px-7 py-5 text-sm text-gray-500">
                              {formatDate(application.createdAt)}
                            </td>

                            <td className="px-7 py-5">
                              <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getStatusStyle(application.status)}`}>
                                {application.status}
                              </span>
                            </td>

                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="text-center py-10 text-sm text-gray-400">
                            No applications received yet.
                          </td>
                        </tr>
                      )}

                    </tbody>
                  </table>

                </div>

              </section>

              {/* Upcoming interviews */}
              <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

                <div className="p-6 sm:p-7 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900">
                      Upcoming Interviews
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">
                      Scheduled student interviews
                    </p>
                  </div>

                  <CalendarDays size={22} className="text-purple-500" />
                </div>

                <div className="p-6 sm:p-7">

                  {(dashboard?.upcomingInterviewList || []).length > 0 ? (

                    <div className="space-y-4">

                      {dashboard.upcomingInterviewList.map((interview) => (
                        <div
                          key={interview._id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-blue-100 transition"
                        >

                          <div className="flex items-center gap-4">

                            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                              <CalendarDays size={22} />
                            </div>

                            <div>
                              <p className="font-bold text-sm text-gray-800">
                                {interview.title || interview.job?.title || "Interview"}
                              </p>

                              <p className="text-xs text-gray-500 mt-1">
                                {interview.student?.name || "Student"} ·{" "}
                                {interview.company || interview.job?.company || "Company"}
                              </p>

                              <p className="text-xs text-gray-400 mt-1">
                                Recruiter: {interview.recruiter?.name || "Recruiter"}
                              </p>
                            </div>

                          </div>

                          <div className="sm:text-right">

                            <p className="text-sm font-bold text-gray-700">
                              {formatDate(interview.date)}
                            </p>

                            <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(interview.status)}`}>
                              {interview.status}
                            </span>

                          </div>

                        </div>
                      ))}

                    </div>

                  ) : (

                    <div className="text-center py-10">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center">
                        <CalendarDays size={25} />
                      </div>

                      <p className="font-bold text-gray-700 mt-4">
                        No upcoming interviews
                      </p>

                      <p className="text-sm text-gray-400 mt-1">
                        Scheduled interviews will appear here.
                      </p>
                    </div>

                  )}

                </div>

              </section>

            </>
          )}

          <footer className="text-center text-xs text-gray-400 py-10">
            © 2026 PlaceSync · Placement Management System
          </footer>

        </div>
      </main>

    </div>
  );
}

export default Dashboard;
