
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  Sparkles,
  PlusCircle,
  Users,
  UserCheck,
  MapPin,
  Search,
  ChevronDown,
  ArrowUpRight,
  Phone,
  Building2,
  ClipboardList,
  Video,
  CalendarCheck,
  TrendingUp,
  GraduationCap,
  CalendarDays,
} from "lucide-react";
import API_URL from "../../config/api";
function Interviews() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [applications, setApplications] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApplications, setLoadingApplications] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [jobError, setJobError] = useState("");
  const [applicationError, setApplicationError] = useState("");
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

        const response = await fetch(
         `${API_URL}/api/jobs/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setJobError(data.message || "Failed to load jobs.");
          return;
        }

        const fetchedJobs = data.jobs || [];
        setJobs(fetchedJobs);

        if (fetchedJobs.length > 0) {
          setSelectedJob(fetchedJobs[0]._id);
        }
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
        setJobError("Unable to connect to the server. Please try again.");
      } finally {
        setLoadingJobs(false);
      }
    };

    fetchJobs();
  }, []);

  useEffect(() => {
    const fetchApplications = async () => {
      if (!selectedJob) {
        setApplications([]);
        return;
      }

      try {
        setLoadingApplications(true);
        setApplicationError("");

        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/applications/job/${selectedJob}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setApplicationError(
            data.message || "Failed to load applicants."
          );
          setApplications([]);
          return;
        }

        setApplications(data.applications || []);
      } catch (error) {
        console.error("Failed to fetch applications:", error);
        setApplicationError(
          "Unable to load applicants. Please try again."
        );
      } finally {
        setLoadingApplications(false);
      }
    };

    fetchApplications();
  }, [selectedJob]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNavigation = (path) => {
    setIsSidebarOpen(false);
    navigate(path);
  };

  const selectedJobData = jobs.find(
    (job) => job._id === selectedJob
  );

  const getStatus = (status) => {
    return (status || "Applied").toLowerCase();
  };

  const getStatusClass = (status) => {
    const value = getStatus(status);

    if (value.includes("interview")) {
      return "border-purple-100 bg-purple-50 text-purple-700";
    }

    if (value.includes("shortlist")) {
      return "border-emerald-100 bg-emerald-50 text-emerald-700";
    }

    if (value.includes("reject")) {
      return "border-red-100 bg-red-50 text-red-600";
    }

    if (value.includes("select")) {
      return "border-cyan-100 bg-cyan-50 text-cyan-700";
    }

    return "border-blue-100 bg-blue-50 text-blue-700";
  };

  const interviewCount = applications.filter((app) =>
    getStatus(app.status).includes("interview")
  ).length;

  const shortlistedCount = applications.filter((app) =>
    getStatus(app.status).includes("shortlist")
  ).length;

  const otherCount = applications.filter(
    (app) =>
      !getStatus(app.status).includes("interview") &&
      !getStatus(app.status).includes("shortlist")
  ).length;

  const filteredApplications = applications.filter((application) => {
    const name = application.applicantDetails?.name || "";
    const email = application.applicantDetails?.email || "";
    const branch = application.applicantDetails?.branch || "";
    const search = searchTerm.toLowerCase();

    return (
      name.toLowerCase().includes(search) ||
      email.toLowerCase().includes(search) ||
      branch.toLowerCase().includes(search)
    );
  });

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F6F8FF] text-slate-800">

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-[54px] items-center justify-between border-b border-[#E9EDF7] bg-white/95 px-3 shadow-sm backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white">
            <BriefcaseBusiness size={17} />
          </div>

          <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
            Place
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </h1>
        </div>

        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600"
          aria-label="Toggle menu"
        >
          {isSidebarOpen ? <X size={19} /> : <Menu size={19} />}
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
        <div className="mb-5 shrink-0 px-1 sm:mb-9 sm:px-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-100 sm:h-10 sm:w-10 sm:rounded-xl">
              <BriefcaseBusiness size={18} />
            </div>

            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Place
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Sync
              </span>
            </h1>
          </div>

          <div className="mt-2 flex items-center gap-1.5 sm:mt-3 sm:gap-2">
            <span className="rounded-md border border-purple-100 bg-purple-50 px-2 py-0.5 text-[8px] font-black tracking-[0.12em] text-purple-700 sm:px-2.5 sm:py-1 sm:text-[9px]">
              RECRUITER
            </span>

            <span className="text-[9px] font-medium text-slate-400 sm:text-[10px]">
              Hiring workspace
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="mb-2 shrink-0 px-1 sm:mb-3 sm:px-2">
          <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-slate-400 sm:text-[10px] sm:tracking-[0.2em]">
            Workspace
          </p>
        </div>

        <nav className="shrink-0 space-y-1 sm:space-y-2">
          {navItems.map((item) => {
            const isActive = item.path === location.pathname;

            return (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.path)}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] transition sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm ${
                  isActive
                    ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm"
                    : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <span className="w-4 text-center text-sm sm:w-5 sm:text-lg">
                  {item.icon}
                </span>

                <span className="truncate">{item.name}</span>

                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500 sm:h-2 sm:w-2" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto shrink-0 pt-2">
          <div className="rounded-xl border border-purple-100 bg-gradient-to-br from-blue-50 to-purple-50 p-2.5 sm:rounded-2xl sm:p-4">
            <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-white text-purple-600 shadow-sm sm:mb-3 sm:h-9 sm:w-9 sm:rounded-xl">
              <Sparkles size={15} />
            </div>

            <p className="text-[10px] font-bold leading-tight text-[#263858] sm:text-sm">
              Build your dream team
            </p>

            <p className="mt-1 text-[9px] leading-3.5 text-slate-500 sm:mt-2 sm:text-xs sm:leading-5">
              Discover talent and connect with future professionals.
            </p>

            <div className="mt-2 border-t border-purple-100 pt-2 sm:mt-4 sm:pt-3">
              <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400 sm:text-[9px]">
                Your Institution
              </p>

              <p className="mt-0.5 truncate text-[10px] font-semibold text-slate-700 sm:text-sm">
                {user?.college || "Your Institution"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-2 flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-500 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 sm:mt-3 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-xs"
          >
            <LogOut size={15} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="relative min-h-screen md:ml-64">
        <div className="mx-auto max-w-[1500px] px-3 py-5 sm:px-6 sm:py-7 lg:px-10 lg:py-8">

          {/* Page Heading */}
          <div className="mb-6 sm:mb-8">
            <div className="mb-4 flex items-center justify-between sm:mb-5">
              <div className="flex items-center gap-2 text-[11px] text-slate-400 sm:text-sm">
                <span>Recruiter Portal</span>
                <span>/</span>
                <span className="font-semibold text-purple-600">
                  Interviews
                </span>
              </div>

              <span className="hidden items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700 sm:flex">
                <Sparkles size={13} />
                RECRUITER WORKSPACE
              </span>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-2.5 py-1 text-[10px] font-semibold text-blue-600 shadow-sm sm:mb-3 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
                  <CalendarCheck size={13} />
                  Candidate Management
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                  Interview{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                    Management
                  </span>
                </h2>

                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-500 sm:mt-3 sm:text-base">
                  Review applicants, identify promising candidates, and
                  schedule interviews to build your dream team.
                </p>
              </div>

              <button
                onClick={() => navigate("/recruiter/my-jobs")}
                className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-600 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm lg:self-auto"
              >
                <BriefcaseBusiness size={15} />
                Manage My Jobs
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          {/* Overview Cards */}
          <div className="mb-6 grid grid-cols-2 gap-2.5 sm:mb-8 sm:gap-4 xl:grid-cols-4">
            <div className="rounded-xl border border-blue-100 bg-white p-3 shadow-sm sm:rounded-2xl sm:p-5">
              <div className="flex items-center justify-between gap-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 sm:h-11 sm:w-11 sm:rounded-xl">
                  <Users size={17} />
                </div>
                <span className="rounded-full bg-blue-50 px-1.5 py-1 text-[7px] font-bold text-blue-600 sm:px-2.5 sm:text-[10px]">
                  APPLICANTS
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-extrabold text-slate-900 sm:mt-5 sm:text-3xl">
                {loadingApplications ? "—" : applications.length}
              </h3>

              <p className="mt-1 text-[10px] font-medium text-slate-500 sm:text-sm">
                Total applicants
              </p>
              <p className="mt-1.5 text-[9px] text-slate-400 sm:mt-3 sm:text-xs">
                For the selected job
              </p>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-white p-3 shadow-sm sm:rounded-2xl sm:p-5">
              <div className="flex items-center justify-between gap-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 sm:h-11 sm:w-11 sm:rounded-xl">
                  <UserCheck size={17} />
                </div>
                <span className="rounded-full bg-emerald-50 px-1.5 py-1 text-[7px] font-bold text-emerald-600 sm:px-2.5 sm:text-[10px]">
                  SHORTLISTED
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-extrabold text-slate-900 sm:mt-5 sm:text-3xl">
                {loadingApplications ? "—" : shortlistedCount}
              </h3>

              <p className="mt-1 text-[10px] font-medium text-slate-500 sm:text-sm">
                Shortlisted candidates
              </p>
              <p className="mt-1.5 text-[9px] text-slate-400 sm:mt-3 sm:text-xs">
                Ready for next step
              </p>
            </div>

            <div className="rounded-xl border border-purple-100 bg-white p-3 shadow-sm sm:rounded-2xl sm:p-5">
              <div className="flex items-center justify-between gap-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-50 text-purple-600 sm:h-11 sm:w-11 sm:rounded-xl">
                  <Video size={17} />
                </div>
                <span className="rounded-full bg-purple-50 px-1.5 py-1 text-[7px] font-bold text-purple-600 sm:px-2.5 sm:text-[10px]">
                  INTERVIEW
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-extrabold text-slate-900 sm:mt-5 sm:text-3xl">
                {loadingApplications ? "—" : interviewCount}
              </h3>

              <p className="mt-1 text-[10px] font-medium text-slate-500 sm:text-sm">
                Interview stage
              </p>
              <p className="mt-1.5 text-[9px] text-slate-400 sm:mt-3 sm:text-xs">
                Marked for interview
              </p>
            </div>

            <div className="rounded-xl border border-cyan-100 bg-white p-3 shadow-sm sm:rounded-2xl sm:p-5">
              <div className="flex items-center justify-between gap-1">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 sm:h-11 sm:w-11 sm:rounded-xl">
                  <ClipboardList size={17} />
                </div>
                <span className="rounded-full bg-cyan-50 px-1.5 py-1 text-[7px] font-bold text-cyan-600 sm:px-2.5 sm:text-[10px]">
                  OTHER
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-extrabold text-slate-900 sm:mt-5 sm:text-3xl">
                {loadingApplications ? "—" : otherCount}
              </h3>

              <p className="mt-1 text-[10px] font-medium text-slate-500 sm:text-sm">
                Other applications
              </p>
              <p className="mt-1.5 text-[9px] text-slate-400 sm:mt-3 sm:text-xs">
                Other application stages
              </p>
            </div>
          </div>

          {/* Job Selector */}
          <section className="mb-6 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm sm:mb-8 sm:rounded-3xl">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-blue-50/80 via-white to-purple-50/70 px-3 py-4 sm:gap-5 sm:px-6 sm:py-6 lg:flex-row lg:items-center lg:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-md shadow-indigo-100 sm:h-12 sm:w-12 sm:rounded-2xl">
                  <BriefcaseBusiness size={18} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 sm:text-lg">
                    Candidate Directory
                  </h3>
                  <p className="mt-0.5 text-[10px] text-slate-500 sm:mt-1 sm:text-sm">
                    Select a job opening to explore applicants.
                  </p>
                </div>
              </div>

              <div className="w-full lg:max-w-md">
                <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:mb-2 sm:text-xs">
                  Select Job Opening
                </label>

                {loadingJobs ? (
                  <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-400 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm">
                    Loading your job openings...
                  </div>
                ) : (
                  <div className="relative">
                    <select
                      value={selectedJob}
                      onChange={(e) => setSelectedJob(e.target.value)}
                      className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 pr-9 text-xs font-semibold text-slate-700 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100 sm:rounded-xl sm:px-4 sm:py-3.5 sm:text-sm"
                    >
                      {jobs.length === 0 ? (
                        <option value="">No jobs available</option>
                      ) : (
                        jobs.map((job) => (
                          <option key={job._id} value={job._id}>
                            {job.title} — {job.company}
                          </option>
                        ))
                      )}
                    </select>

                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                )}
              </div>
            </div>

            {selectedJobData && (
              <div className="grid gap-3 px-3 py-4 sm:grid-cols-3 sm:gap-4 sm:px-8 sm:py-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 sm:h-10 sm:w-10 sm:rounded-xl">
                    <Building2 size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-slate-400 sm:text-xs">
                      Company
                    </p>
                    <p className="truncate text-xs font-bold text-slate-800 sm:text-sm">
                      {selectedJobData.company}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600 sm:h-10 sm:w-10 sm:rounded-xl">
                    <BriefcaseBusiness size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-slate-400 sm:text-xs">
                      Job Position
                    </p>
                    <p className="truncate text-xs font-bold text-slate-800 sm:text-sm">
                      {selectedJobData.title}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 sm:h-10 sm:w-10 sm:rounded-xl">
                    <MapPin size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-slate-400 sm:text-xs">
                      Location
                    </p>
                    <p className="truncate text-xs font-bold text-slate-800 sm:text-sm">
                      {selectedJobData.location || "Not specified"}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Candidate Area */}
          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_290px] xl:gap-7">

            {/* Applicants */}
            <section className="min-w-0">
              <div className="mb-4 flex flex-col justify-between gap-2 sm:mb-5 sm:flex-row sm:items-center sm:gap-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                    Applicants
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 sm:mt-1 sm:text-sm">
                    Review candidate profiles and schedule interviews.
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-slate-500 shadow-sm sm:px-3 sm:py-2 sm:text-xs">
                  <Users size={13} className="text-blue-500" />
                  {loadingApplications
                    ? "Loading..."
                    : `${applications.length} candidates`}
                </div>
              </div>

              {/* Search */}
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-sm sm:mb-5 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3">
                <Search size={16} className="shrink-0 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search name, email or branch..."
                  className="w-full min-w-0 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400 sm:text-sm"
                />
              </div>

              {jobError && (
                <div className="mb-4 rounded-lg border border-red-100 bg-red-50 p-3 text-xs text-red-600 sm:mb-5 sm:rounded-xl sm:p-4 sm:text-sm">
                  {jobError}
                </div>
              )}

              {applicationError && (
                <div className="mb-4 rounded-lg border border-red-100 bg-red-50 p-3 text-xs text-red-600 sm:mb-5 sm:rounded-xl sm:p-4 sm:text-sm">
                  {applicationError}
                </div>
              )}

              {loadingJobs ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-400 sm:rounded-2xl sm:p-12 sm:text-sm">
                  Loading your job openings...
                </div>
              ) : jobs.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center sm:rounded-3xl sm:px-6 sm:py-14">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-500 sm:mb-4 sm:h-16 sm:w-16 sm:rounded-2xl">
                    <BriefcaseBusiness size={23} />
                  </div>

                  <h3 className="text-base font-bold text-slate-800 sm:text-lg">
                    No job openings yet
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-xs text-slate-500 sm:text-sm">
                    Publish your first job opening to start receiving applications.
                  </p>

                  <button
                    onClick={() => navigate("/recruiter/createjob")}
                    className="mt-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-100 sm:mt-6 sm:rounded-xl sm:px-6 sm:py-3 sm:text-sm"
                  >
                    <span className="inline-flex items-center gap-2">
                      <PlusCircle size={15} />
                      Post a Job
                    </span>
                  </button>
                </div>
              ) : loadingApplications ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center sm:rounded-2xl sm:p-12">
                  <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-blue-100 border-t-blue-600 sm:h-8 sm:w-8" />
                  <p className="mt-3 text-xs font-medium text-slate-500 sm:mt-4 sm:text-sm">
                    Loading applicants...
                  </p>
                </div>
              ) : applicationError ? (
                <div className="rounded-xl border border-slate-200 bg-white p-7 text-center text-xs text-slate-500 sm:rounded-2xl sm:p-10 sm:text-sm">
                  Please check the error above and try again.
                </div>
              ) : applications.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center sm:rounded-3xl sm:px-6 sm:py-14">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-500 sm:mb-4 sm:h-16 sm:w-16 sm:rounded-2xl">
                    <Users size={23} />
                  </div>

                  <h3 className="text-base font-bold text-slate-800 sm:text-lg">
                    No applicants yet
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-xs text-slate-500 sm:text-sm">
                    Applications for this job will appear here once students start applying.
                  </p>
                </div>
              ) : filteredApplications.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center sm:rounded-2xl sm:p-10">
                  <Search size={22} className="mx-auto text-slate-300" />
                  <p className="mt-3 text-sm font-semibold text-slate-700">
                    No matching candidates
                  </p>
                  <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                    Try searching with a different name or branch.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-5">
                  {filteredApplications.map((application) => {
                    const details = application.applicantDetails || {};
                    const studentId = application.student?._id;

                    return (
                      <div
                        key={application._id}
                        className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm transition-all hover:border-blue-200 hover:shadow-md sm:rounded-2xl sm:p-6"
                      >
                        {/* Candidate Header */}
                        <div className="flex flex-col justify-between gap-3 sm:gap-5 lg:flex-row">
                          <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 text-base font-extrabold text-indigo-700 sm:h-14 sm:w-14 sm:rounded-2xl sm:text-xl">
                              {details.name?.charAt(0)?.toUpperCase() || "?"}
                            </div>

                            <div className="min-w-0">
                              <h4 className="break-words text-sm font-extrabold text-slate-900 sm:text-lg">
                                {details.name || "Candidate"}
                              </h4>

                              <p className="mt-0.5 break-all text-[10px] text-slate-500 sm:mt-1 sm:text-sm">
                                {details.email || "Email not provided"}
                              </p>

                              <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                                <span className="rounded-md bg-blue-50 px-2 py-1 text-[9px] font-semibold text-blue-700 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-xs">
                                  {details.branch || "Branch not provided"}
                                </span>

                                <span className="rounded-md bg-purple-50 px-2 py-1 text-[9px] font-semibold text-purple-700 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-xs">
                                  CGPA: {details.cgpa ?? "N/A"}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-row flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 sm:gap-3 sm:border-0 sm:pt-0 lg:flex-col lg:items-end lg:justify-start">
                            <span
                              className={`rounded-full border px-2.5 py-1 text-[9px] font-bold sm:px-3.5 sm:py-1.5 sm:text-xs ${getStatusClass(application.status)}`}
                            >
                              {application.status || "Applied"}
                            </span>

                            <button
                              disabled={!studentId}
                              onClick={() =>
                                navigate(
                                  `/recruiter/interviews/schedule/${selectedJob}/${studentId}`
                                )
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-2.5 py-2 text-[9px] font-bold text-white shadow-sm shadow-indigo-100 transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-xs"
                            >
                              <CalendarCheck size={13} />
                              Schedule Interview
                            </button>
                          </div>
                        </div>

                        {/* Candidate Details */}
                        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-slate-100 pt-3 sm:mt-6 sm:grid-cols-2 sm:gap-5 sm:pt-5 xl:grid-cols-4">
                          <div className="flex min-w-0 items-start gap-2 sm:gap-3">
                            <Phone size={14} className="mt-0.5 shrink-0 text-slate-400 sm:h-[17px] sm:w-[17px]" />
                            <div className="min-w-0">
                              <p className="text-[9px] font-medium text-slate-400 sm:text-xs">
                                Phone
                              </p>
                              <p className="mt-0.5 break-words text-[10px] font-semibold text-slate-700 sm:mt-1 sm:text-sm">
                                {details.phone || "Not provided"}
                              </p>
                            </div>
                          </div>

                          <div className="flex min-w-0 items-start gap-2 sm:gap-3">
                            <GraduationCap size={15} className="mt-0.5 shrink-0 text-slate-400 sm:h-[18px] sm:w-[18px]" />
                            <div className="min-w-0">
                              <p className="text-[9px] font-medium text-slate-400 sm:text-xs">
                                College
                              </p>
                              <p className="mt-0.5 break-words text-[10px] font-semibold text-slate-700 sm:mt-1 sm:text-sm">
                                {details.college || "Not provided"}
                              </p>
                            </div>
                          </div>

                          <div className="flex min-w-0 items-start gap-2 sm:gap-3">
                            <ClipboardList size={14} className="mt-0.5 shrink-0 text-slate-400 sm:h-[17px] sm:w-[17px]" />
                            <div className="min-w-0">
                              <p className="text-[9px] font-medium text-slate-400 sm:text-xs">
                                Roll Number
                              </p>
                              <p className="mt-0.5 break-words text-[10px] font-semibold text-slate-700 sm:mt-1 sm:text-sm">
                                {details.rollNumber || "Not provided"}
                              </p>
                            </div>
                          </div>

                          <div className="flex min-w-0 items-start gap-2 sm:gap-3">
                            <CalendarDays size={14} className="mt-0.5 shrink-0 text-slate-400 sm:h-[17px] sm:w-[17px]" />
                            <div className="min-w-0">
                              <p className="text-[9px] font-medium text-slate-400 sm:text-xs">
                                Graduation Year
                              </p>
                              <p className="mt-0.5 text-[10px] font-semibold text-slate-700 sm:mt-1 sm:text-sm">
                                {details.graduationYear || "Not provided"}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Skills */}
                        <div className="mt-3 border-t border-slate-100 pt-3 sm:mt-5 sm:pt-4">
                          <p className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:mb-3 sm:text-xs">
                            Candidate Skills
                          </p>

                          {details.skills?.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5 sm:gap-2">
                              {details.skills.map((skill, index) => (
                                <span
                                  key={`${skill}-${index}`}
                                  className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[9px] font-medium text-slate-600 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-xs"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-slate-400">
                              No skills provided.
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Right Insights Panel */}
            <aside className="space-y-4 sm:space-y-6">

              {/* Hiring Overview */}
              <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6">
                <div className="mb-4 flex items-center justify-between sm:mb-5">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                      Hiring Overview
                    </h3>
                    <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                      Selected job progress
                    </p>
                  </div>

                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 sm:h-10 sm:w-10 sm:rounded-xl">
                    <TrendingUp size={17} />
                  </div>
                </div>

                {loadingApplications ? (
                  <p className="py-5 text-center text-xs text-slate-400 sm:text-sm">
                    Calculating overview...
                  </p>
                ) : (
                  <>
                    <div className="mb-4 sm:mb-5">
                      <div className="mb-2 flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-semibold text-slate-600">
                          Interview-stage share
                        </span>
                        <span className="font-bold text-purple-600">
                          {applications.length
                            ? Math.round(
                                (interviewCount / applications.length) * 100
                              )
                            : 0}
                          %
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-100 sm:h-2.5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                          style={{
                            width: `${
                              applications.length
                                ? (interviewCount / applications.length) * 100
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          <span className="text-xs text-slate-600 sm:text-sm">
                            Shortlisted
                          </span>
                        </div>
                        <span className="text-xs font-bold text-slate-800 sm:text-sm">
                          {shortlistedCount}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-purple-400" />
                          <span className="text-xs text-slate-600 sm:text-sm">
                            Interview stage
                          </span>
                        </div>
                        <span className="text-xs font-bold text-slate-800 sm:text-sm">
                          {interviewCount}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-blue-400" />
                          <span className="text-xs text-slate-600 sm:text-sm">
                            Other stages
                          </span>
                        </div>
                        <span className="text-xs font-bold text-slate-800 sm:text-sm">
                          {otherCount}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Quick Actions */}
              <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6">
                <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                  Quick Actions
                </h3>
                <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                  Manage your recruitment workflow.
                </p>

                <div className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                  <button
                    onClick={() => navigate("/recruiter/my-jobs")}
                    className="flex w-full items-center gap-2.5 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-left transition hover:border-blue-100 hover:bg-blue-50/60 sm:gap-3 sm:rounded-xl sm:p-3.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 sm:h-10 sm:w-10 sm:rounded-xl">
                      <BriefcaseBusiness size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 sm:text-sm">
                        Manage Jobs
                      </p>
                      <p className="mt-0.5 text-[9px] text-slate-400 sm:text-xs">
                        View your openings
                      </p>
                    </div>
                    <ArrowUpRight size={14} className="text-slate-400" />
                  </button>

                  <button
                    onClick={() => navigate("/recruiter/createjob")}
                    className="flex w-full items-center gap-2.5 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-left transition hover:border-purple-100 hover:bg-purple-50/60 sm:gap-3 sm:rounded-xl sm:p-3.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600 sm:h-10 sm:w-10 sm:rounded-xl">
                      <PlusCircle size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 sm:text-sm">
                        Post New Job
                      </p>
                      <p className="mt-0.5 text-[9px] text-slate-400 sm:text-xs">
                        Create an opening
                      </p>
                    </div>
                    <ArrowUpRight size={14} className="text-slate-400" />
                  </button>

                  <button
                    onClick={() => navigate("/recruiter/my")}
                    className="flex w-full items-center gap-2.5 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-left transition hover:border-cyan-100 hover:bg-cyan-50/60 sm:gap-3 sm:rounded-xl sm:p-3.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-100 text-cyan-600 sm:h-10 sm:w-10 sm:rounded-xl">
                      <UserCheck size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 sm:text-sm">
                        My Profile
                      </p>
                      <p className="mt-0.5 text-[9px] text-slate-400 sm:text-xs">
                        View account details
                      </p>
                    </div>
                    <ArrowUpRight size={14} className="text-slate-400" />
                  </button>
                </div>
              </div>

              {/* Helpful Note */}
              <div className="overflow-hidden rounded-xl border border-purple-100 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 sm:rounded-2xl sm:p-6">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-purple-600 shadow-sm sm:mb-4 sm:h-11 sm:w-11 sm:rounded-xl">
                  <Sparkles size={18} />
                </div>

                <h3 className="text-sm font-extrabold text-slate-800 sm:text-base">
                  Find the right talent
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                  Review each candidate's academic background, skills, and
                  eligibility before moving forward with an interview.
                </p>

                <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-purple-700 sm:mt-5 sm:text-xs">
                  <UserCheck size={14} />
                  Smarter hiring starts here
                </div>
              </div>
            </aside>
          </div>

          {/* Footer */}
          <div className="mt-7 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 py-4 text-[10px] text-slate-400 sm:mt-10 sm:flex-row sm:py-5 sm:text-xs">
            <p>© 2026 PlaceSync. All rights reserved.</p>
            <p className="font-medium text-slate-500">
              Recruiter Workspace
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Interviews;
