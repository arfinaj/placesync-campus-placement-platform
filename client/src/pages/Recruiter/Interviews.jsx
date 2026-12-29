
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
  Users,
  UserCheck,
  Clock,
  GraduationCap,
  MapPin,
  Search,
  ChevronDown,
  ArrowUpRight,
  Mail,
  Phone,
  Building2,
  ClipboardList,
  Video,
  CalendarCheck,
  TrendingUp,
} from "lucide-react";

function Interviews() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [applications, setApplications] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApplications, setLoadingApplications] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [jobError, setJobError] = useState("");
  const [applicationError, setApplicationError] = useState("");

  const navigate = useNavigate();

  const navItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/recruiter/dashboard",
    },
    {
      label: "My Jobs",
      icon: BriefcaseBusiness,
      path: "/recruiter/my-jobs",
    },
    {
      label: "Post Jobs",
      icon: PlusCircle,
      path: "/recruiter/createjob",
    },
    {
      label: "Interviews",
      icon: CalendarDays,
      path: "/recruiter/interviews",
    },
    {
      label: "Profile",
      icon: UserRound,
      path: "/recruiter/my",
    },
  ];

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
          `http://localhost:5000/api/applications/job/${selectedJob}`,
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

  const selectedJobData = jobs.find(
    (job) => job._id === selectedJob
  );

  const getStatus = (status) => {
    return (status || "Applied").toLowerCase();
  };

  const getStatusClass = (status) => {
    const value = getStatus(status);

    if (value.includes("interview")) {
      return "bg-purple-50 text-purple-700 border-purple-100";
    }

    if (value.includes("shortlist")) {
      return "bg-emerald-50 text-emerald-700 border-emerald-100";
    }

    if (value.includes("reject")) {
      return "bg-red-50 text-red-600 border-red-100";
    }

    if (value.includes("select")) {
      return "bg-cyan-50 text-cyan-700 border-cyan-100";
    }

    return "bg-blue-50 text-blue-700 border-blue-100";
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
    <div className="min-h-screen bg-[#F6F8FF] text-slate-800">

      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />
        <div className="absolute bottom-0 left-64 h-80 w-80 rounded-full bg-blue-200/20 blur-3xl" />
      </div>

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-slate-200/70 bg-white/90 px-5 py-7 shadow-[4px_0_25px_rgba(30,41,59,0.03)] backdrop-blur-xl md:flex">

        <div className="mb-10 px-2">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-200">
              <BriefcaseBusiness size={21} />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Place<span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">Sync</span>
            </h1>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <span className="rounded-md bg-purple-100 px-2.5 py-1 text-[10px] font-extrabold tracking-widest text-purple-700">
              RECRUITER
            </span>
            <span className="text-xs text-slate-400">
              Hiring workspace
            </span>
          </div>
        </div>

        <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Workspace
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.label === "Interviews";

            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                  active
                    ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon
                  size={19}
                  className={
                    active
                      ? "text-blue-600"
                      : "text-slate-400 group-hover:text-blue-500"
                  }
                />

                {item.label}

                {active && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto">
          <div className="mb-4 rounded-2xl border border-purple-100 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-purple-600 shadow-sm">
              <Sparkles size={18} />
            </div>

            <h3 className="text-sm font-bold text-slate-800">
              Build your dream team
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Discover talented students and find your next great hire.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={19} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="relative min-h-screen md:ml-64">
        <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10">

          {/* Top heading */}
          <div className="mb-8">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-400">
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

            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-semibold text-blue-600 shadow-sm">
                  <CalendarCheck size={14} />
                  Candidate Management
                </div>

                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Interview{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                    Management
                  </span>
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
                  Review applicants, identify promising candidates, and
                  schedule interviews to build your dream team.
                </p>
              </div>

              <button
                onClick={() => navigate("/recruiter/my-jobs")}
                className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-600 lg:self-auto"
              >
                <BriefcaseBusiness size={17} />
                Manage My Jobs
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>

          {/* Overview cards */}
          <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm shadow-blue-100/30 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Users size={21} />
                </div>
                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-600">
                  APPLICANTS
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-extrabold text-slate-900">
                {loadingApplications ? "—" : applications.length}
              </h3>

              <p className="mt-1 text-sm font-medium text-slate-500">
                Total applicants
              </p>
              <p className="mt-3 text-xs text-slate-400">
                For the selected job
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm shadow-emerald-100/30 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <UserCheck size={21} />
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-600">
                  SHORTLISTED
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-extrabold text-slate-900">
                {loadingApplications ? "—" : shortlistedCount}
              </h3>

              <p className="mt-1 text-sm font-medium text-slate-500">
                Shortlisted candidates
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Ready for the next step
              </p>
            </div>

            <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm shadow-purple-100/30 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <Video size={21} />
                </div>
                <span className="rounded-full bg-purple-50 px-2.5 py-1 text-[10px] font-bold text-purple-600">
                  INTERVIEW
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-extrabold text-slate-900">
                {loadingApplications ? "—" : interviewCount}
              </h3>

              <p className="mt-1 text-sm font-medium text-slate-500">
                Interview stage
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Candidates marked for interview
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-100 bg-white p-5 shadow-sm shadow-cyan-100/30 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                  <ClipboardList size={21} />
                </div>
                <span className="rounded-full bg-cyan-50 px-2.5 py-1 text-[10px] font-bold text-cyan-600">
                  OTHER
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-extrabold text-slate-900">
                {loadingApplications ? "—" : otherCount}
              </h3>

              <p className="mt-1 text-sm font-medium text-slate-500">
                Other applications
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Applicants in other stages
              </p>
            </div>

          </div>

          {/* Job selector panel */}
          <section className="mb-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(30,41,59,0.04)]">

            <div className="flex flex-col justify-between gap-5 border-b border-slate-100 bg-gradient-to-r from-blue-50/80 via-white to-purple-50/70 px-6 py-6 lg:flex-row lg:items-center lg:px-8">

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg shadow-indigo-200">
                  <BriefcaseBusiness size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Candidate Directory
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    Select a job opening to explore its applicants.
                  </p>
                </div>
              </div>

              <div className="w-full lg:max-w-md">
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Select Job Opening
                </label>

                {loadingJobs ? (
                  <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-400">
                    Loading your job openings...
                  </div>
                ) : (
                  <div className="relative">
                    <select
                      value={selectedJob}
                      onChange={(e) => setSelectedJob(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3.5 pr-10 text-sm font-semibold text-slate-700 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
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
                      size={17}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Selected job details */}
            {selectedJobData && (
              <div className="grid gap-4 px-6 py-5 sm:grid-cols-3 sm:px-8">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Building2 size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Company</p>
                    <p className="text-sm font-bold text-slate-800">
                      {selectedJobData.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                    <BriefcaseBusiness size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Job Position</p>
                    <p className="text-sm font-bold text-slate-800">
                      {selectedJobData.title}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm font-bold text-slate-800">
                      {selectedJobData.location || "Not specified"}
                    </p>
                  </div>
                </div>

              </div>
            )}
          </section>

          {/* Main candidate area */}
          <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_300px]">

            {/* Candidate list */}
            <section className="min-w-0">

              <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Applicants
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Review candidate profiles and schedule interviews.
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500 shadow-sm">
                  <Users size={14} className="text-blue-500" />
                  {loadingApplications ? "Loading..." : `${applications.length} candidates`}
                </div>
              </div>

              {/* Search */}
              <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <Search size={18} className="text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by candidate name, email or branch..."
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
              </div>

              {jobError && (
                <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                  {jobError}
                </div>
              )}

              {applicationError && (
                <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                  {applicationError}
                </div>
              )}

              {loadingJobs ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-400">
                  Loading your job openings...
                </div>
              ) : jobs.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                    <BriefcaseBusiness size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">
                    No job openings yet
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                    Publish your first job opening to start receiving applications.
                  </p>
                  <button
                    onClick={() => navigate("/recruiter/createjob")}
                    className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200"
                  >
                    <span className="inline-flex items-center gap-2">
                      <PlusCircle size={17} />
                      Post a Job
                    </span>
                  </button>
                </div>
              ) : loadingApplications ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                  <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-blue-100 border-t-blue-600" />
                  <p className="mt-4 text-sm font-medium text-slate-500">
                    Loading applicants...
                  </p>
                </div>
              ) : applicationError ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                  Please check the error above and try again.
                </div>
              ) : applications.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-purple-500">
                    <Users size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">
                    No applicants yet
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                    Applications for this job will appear here once students start applying.
                  </p>
                </div>
              ) : filteredApplications.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                  <Search size={25} className="mx-auto text-slate-300" />
                  <p className="mt-3 font-semibold text-slate-700">
                    No matching candidates
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Try searching with a different name or branch.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {filteredApplications.map((application) => {
                    const details = application.applicantDetails || {};
                    const studentId = application.student?._id;

                    return (
                      <div
                        key={application._id}
                        className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/40 sm:p-6"
                      >

                        {/* Candidate header */}
                        <div className="flex flex-col justify-between gap-5 lg:flex-row">

                          <div className="flex min-w-0 items-start gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 text-xl font-extrabold text-indigo-700">
                              {details.name?.charAt(0)?.toUpperCase() || "?"}
                            </div>

                            <div className="min-w-0">
                              <h4 className="break-words text-lg font-extrabold text-slate-900">
                                {details.name || "Candidate"}
                              </h4>

                              <p className="mt-1 break-all text-sm text-slate-500">
                                {details.email || "Email not provided"}
                              </p>

                              <div className="mt-3 flex flex-wrap gap-2">
                                <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                  {details.branch || "Branch not provided"}
                                </span>

                                <span className="rounded-lg bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-700">
                                  CGPA: {details.cgpa ?? "N/A"}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-row flex-wrap items-center justify-between gap-3 lg:flex-col lg:items-end lg:justify-start">
                            <span className={`rounded-full border px-3.5 py-1.5 text-xs font-bold ${getStatusClass(application.status)}`}>
                              {application.status || "Applied"}
                            </span>

                            <button
                              disabled={!studentId}
                              onClick={() =>
                                navigate(
                                  `/recruiter/interviews/schedule/${selectedJob}/${studentId}`
                                )
                              }
                              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-100 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <CalendarCheck size={15} />
                              Schedule Interview
                            </button>
                          </div>

                        </div>

                        {/* Candidate details */}
                        <div className="mt-6 grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2 xl:grid-cols-4">

                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 text-slate-400">
                              <Phone size={17} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-slate-400">
                                Phone
                              </p>
                              <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                                {details.phone || "Not provided"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 text-slate-400">
                              <GraduationCap size={18} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-slate-400">
                                College
                              </p>
                              <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                                {details.college || "Not provided"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 text-slate-400">
                              <ClipboardList size={17} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-slate-400">
                                Roll Number
                              </p>
                              <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                                {details.rollNumber || "Not provided"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 text-slate-400">
                              <CalendarDays size={17} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-slate-400">
                                Graduation Year
                              </p>
                              <p className="mt-1 text-sm font-semibold text-slate-700">
                                {details.graduationYear || "Not provided"}
                              </p>
                            </div>
                          </div>

                        </div>

                        {/* Skills */}
                        <div className="mt-5 border-t border-slate-100 pt-4">
                          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                            Candidate Skills
                          </p>

                          {details.skills?.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                              {details.skills.map((skill, index) => (
                                <span
                                  key={`${skill}-${index}`}
                                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <p className="text-sm text-slate-400">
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

            {/* Right insights panel */}
            <aside className="space-y-6">

              {/* Hiring overview */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-slate-900">
                      Hiring Overview
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Selected job progress
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <TrendingUp size={19} />
                  </div>
                </div>

                {loadingApplications ? (
                  <p className="py-5 text-center text-sm text-slate-400">
                    Calculating overview...
                  </p>
                ) : (
                  <>
                    <div className="mb-5">
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-semibold text-slate-600">
                          Interview-stage share
                        </span>
                        <span className="font-bold text-purple-600">
                          {applications.length
                            ? Math.round((interviewCount / applications.length) * 100)
                            : 0}%
                        </span>
                      </div>

                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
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

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                          <span className="text-sm text-slate-600">
                            Shortlisted
                          </span>
                        </div>
                        <span className="text-sm font-bold text-slate-800">
                          {shortlistedCount}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-purple-400" />
                          <span className="text-sm text-slate-600">
                            Interview stage
                          </span>
                        </div>
                        <span className="text-sm font-bold text-slate-800">
                          {interviewCount}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                          <span className="text-sm text-slate-600">
                            Other stages
                          </span>
                        </div>
                        <span className="text-sm font-bold text-slate-800">
                          {otherCount}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Quick actions */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <h3 className="font-extrabold text-slate-900">
                  Quick Actions
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Manage your recruitment workflow.
                </p>

                <div className="mt-5 space-y-3">
                  <button
                    onClick={() => navigate("/recruiter/my-jobs")}
                    className="flex w-full items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-left transition hover:border-blue-100 hover:bg-blue-50/60"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <BriefcaseBusiness size={18} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-800">
                        Manage Jobs
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        View your openings
                      </p>
                    </div>
                    <ArrowUpRight size={16} className="text-slate-400" />
                  </button>

                  <button
                    onClick={() => navigate("/recruiter/createjob")}
                    className="flex w-full items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-left transition hover:border-purple-100 hover:bg-purple-50/60"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                      <PlusCircle size={18} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-800">
                        Post New Job
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Create an opening
                      </p>
                    </div>
                    <ArrowUpRight size={16} className="text-slate-400" />
                  </button>

                  <button
                    onClick={() => navigate("/recruiter/my")}
                    className="flex w-full items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-left transition hover:border-cyan-100 hover:bg-cyan-50/60"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600">
                      <UserRound size={18} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-800">
                        My Profile
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        View account details
                      </p>
                    </div>
                    <ArrowUpRight size={16} className="text-slate-400" />
                  </button>
                </div>
              </div>

              {/* Helpful note */}
              <div className="overflow-hidden rounded-2xl border border-purple-100 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-purple-600 shadow-sm">
                  <Sparkles size={21} />
                </div>

                <h3 className="font-extrabold text-slate-800">
                  Find the right talent
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Review each candidate's academic background, skills, and
                  eligibility before moving forward with an interview.
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-bold text-purple-700">
                  <CheckCircleIcon />
                  Smarter hiring starts here
                </div>
              </div>

            </aside>
          </div>

          {/* Footer */}
          <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 py-5 text-xs text-slate-400 sm:flex-row">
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

function CheckCircleIcon() {
  return <UserCheck size={15} />;
}

export default Interviews;
