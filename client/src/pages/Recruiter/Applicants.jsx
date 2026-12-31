import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  UserRound,
  Mail,
  Phone,
  Building2,
  Hash,
  GraduationCap,
  Award,
  CalendarDays,
  FileText,
  Code2,
  ExternalLink,
  BriefcaseBusiness,
  Sparkles,
  Clock3,
  CheckCircle2,
  CircleDashed,
  LoaderCircle,
  BookOpen,
  Globe,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import API_URL from "../../config/api";
const navItems = [
  { name: "Dashboard", icon: "⌂", path: "/recruiter/dashboard" },
  { name: "My Jobs", icon: "▤", path: "/recruiter/my-jobs" },
  { name: "Post Jobs", icon: "＋", path: "/recruiter/createjob" },
  { name: "Interviews", icon: "◷", path: "/recruiter/interviews" },
  { name: "Profile", icon: "◉", path: "/recruiter/my" },
];

function Applicants() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigation = (path) => {
    setMobileOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/applications/job/${jobId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Failed to fetch applicants");
          return;
        }

        setApplications(data.applications || []);
      } catch (error) {
        console.error("Fetch applicants error:", error);
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [jobId]);

  const getStatusStyle = (status) => {
    const value = (status || "Pending").toLowerCase();

    if (value === "accepted" || value === "selected") {
      return "border-emerald-100 bg-emerald-50 text-emerald-700";
    }

    if (value === "rejected") {
      return "border-red-100 bg-red-50 text-red-600";
    }

    return "border-amber-100 bg-amber-50 text-amber-700";
  };

  const getStatusIcon = (status) => {
    const value = (status || "Pending").toLowerCase();

    if (value === "accepted" || value === "selected") {
      return <CheckCircle2 size={14} />;
    }

    if (value === "rejected") {
      return <CircleDashed size={14} />;
    }

    return <Clock3 size={14} />;
  };

  const getSafeUrl = (url) => {
    if (!url) return null;

    try {
      const parsed = new URL(url);

      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return parsed.href;
      }
    } catch {
      return null;
    }

    return null;
  };

  const pendingCount = applications.filter(
    (app) => (app.status || "Pending").toLowerCase() === "pending"
  ).length;

  const acceptedCount = applications.filter((app) =>
    ["accepted", "selected"].includes((app.status || "").toLowerCase())
  ).length;

  const rejectedCount = applications.filter(
    (app) => (app.status || "").toLowerCase() === "rejected"
  ).length;

  const stats = [
    {
      label: "Total Applicants",
      count: applications.length,
      description: "Applications received",
      icon: Users,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Pending Review",
      count: pendingCount,
      description: "Awaiting review",
      icon: Clock3,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Selected",
      count: acceptedCount,
      description: "Accepted applicants",
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Rejected",
      count: rejectedCount,
      description: "Unsuccessful applications",
      icon: CircleDashed,
      color: "bg-red-50 text-red-500",
    },
  ];

  const Sidebar = () => (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[190px] flex-col overflow-hidden border-r border-[#E9EDF7] bg-white px-2.5 py-2 shadow-[4px_0_25px_rgba(31,54,100,0.08)] transition-transform duration-300 ease-in-out min-[380px]:w-[205px] sm:w-64 sm:px-5 sm:py-4 md:z-30 md:translate-x-0 md:shadow-[4px_0_25px_rgba(31,54,100,0.03)] ${
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Branding */}
      <div className="mb-5 flex shrink-0 items-center gap-2 sm:mb-8 sm:gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md sm:h-10 sm:w-10">
          <BriefcaseBusiness size={17} />
        </div>

        <div className="min-w-0">
          <h1 className="text-lg font-black tracking-tight text-[#17233D] sm:text-2xl">
            Place<span className="text-blue-600">Sync</span>
          </h1>
          <p className="text-[9px] font-semibold tracking-wider text-slate-400 sm:text-[10px]">
            RECRUITER WORKSPACE
          </p>
        </div>
      </div>

      {/* Navigation */}
      <p className="mb-2 shrink-0 px-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:mb-3 sm:text-[10px] sm:tracking-[0.2em]">
        Hiring workspace
      </p>

      <nav className="shrink-0 space-y-1 sm:space-y-2">
        {navItems.map((item) => {
          const isActive = item.path === "/recruiter/my-jobs";

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => handleNavigation(item.path)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11px] transition sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm ${
                isActive
                  ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm"
                  : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              <span className="w-4 text-center text-sm sm:w-5 sm:text-lg">
                {item.icon}
              </span>
              <span>{item.name}</span>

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
            <Sparkles size={15} />
          </div>

          <p className="text-[10px] font-bold text-[#263858] sm:text-sm">
            Build your dream team
          </p>

          <p className="mt-1 text-[9px] leading-4 text-slate-500 sm:mt-2 sm:text-xs sm:leading-5">
            Discover talent and connect with future professionals.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-2 flex w-full items-center gap-2 rounded-lg border border-slate-100 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-500 shadow-sm transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 sm:mt-3 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
        >
          <LogOut size={15} />
          Sign out
        </button>
      </div>
    </aside>
  );

  if (loading || error) {
    return (
      <div className="min-h-screen bg-[#f7f8ff]">
        <Sidebar />

        {mobileOpen && (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
          />
        )}

        <div className="sticky top-0 z-30 flex h-[54px] items-center justify-between border-b border-slate-100 bg-white/95 px-3 backdrop-blur md:hidden">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              <BriefcaseBusiness size={16} />
            </div>
            <span className="text-lg font-black text-[#17233D]">
              Place<span className="text-blue-600">Sync</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        <main className="flex min-h-[calc(100dvh-54px)] items-center justify-center px-4 py-8 md:ml-64 md:min-h-screen">
          {loading ? (
            <div className="text-center">
              <LoaderCircle
                size={34}
                className="mx-auto animate-spin text-indigo-500"
              />
              <p className="mt-3 text-sm font-medium text-slate-600">
                Loading applicant details...
              </p>
            </div>
          ) : (
            <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm sm:p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
                <Users size={24} />
              </div>

              <h2 className="mt-4 text-lg font-bold text-slate-800">
                Unable to load applicants
              </h2>

              <p className="mt-2 text-sm text-slate-500">{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Try Again
              </button>
            </div>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#f7f8ff] text-slate-800">
      <Sidebar />

      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Mobile header */}
      <header className="sticky top-0 z-30 flex h-[54px] items-center justify-between border-b border-slate-100 bg-white/95 px-3 backdrop-blur md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white">
            <BriefcaseBusiness size={16} />
          </div>
          <span className="text-lg font-black text-[#17233D]">
            Place<span className="text-blue-600">Sync</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600"
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </header>

      <main className="relative min-h-screen px-3 py-5 sm:px-6 sm:py-8 lg:px-10 lg:py-9 md:ml-64">
        {/* Background accents */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-purple-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* Back navigation */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600 sm:mb-7 sm:rounded-xl sm:px-4 sm:text-sm"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          {/* Page heading */}
          <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-600 shadow-sm sm:mb-4 sm:px-4 sm:py-2 sm:text-xs">
                <Sparkles size={13} />
                Talent Overview
              </div>

              <h1 className="text-[27px] font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                <span className="bg-gradient-to-r from-indigo-600 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Applicant
                </span>{" "}
                <span className="text-slate-800">Management</span>
              </h1>

              <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-6">
                Explore candidate profiles and review applications received
                for your job opportunity.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-xl border border-indigo-100 bg-white px-4 py-3 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Users size={19} />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-slate-400">
                  Total Applications
                </p>
                <p className="text-xl font-extrabold text-slate-800">
                  {applications.length}
                </p>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="mb-7 grid grid-cols-2 gap-3 sm:mb-9 sm:gap-4 xl:grid-cols-4">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm transition hover:shadow-md sm:rounded-2xl sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold leading-4 text-slate-500 sm:text-sm">
                      {item.label}
                    </span>

                    <div className={`rounded-lg p-2 ${item.color}`}>
                      <Icon size={17} />
                    </div>
                  </div>

                  <p className="mt-3 text-2xl font-extrabold text-slate-800 sm:mt-4 sm:text-3xl">
                    {item.count}
                  </p>

                  <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Applications heading */}
          <div className="mb-4 flex flex-col justify-between gap-2 sm:mb-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-800 sm:text-2xl">
                Candidate Applications
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Review the details submitted by each candidate.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-400 sm:text-sm">
              <UserRound size={15} />
              {applications.length} candidates
            </div>
          </div>

          {/* Empty state */}
          {applications.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-10 text-center shadow-sm sm:px-8 sm:py-14">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 text-indigo-600 sm:h-20 sm:w-20">
                <Users size={32} strokeWidth={1.6} />
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-500 sm:text-xs">
                Your talent pool starts here
              </p>

              <h3 className="mt-3 text-xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
                Great talent is worth waiting for.
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-slate-500 sm:text-sm sm:leading-7">
                There are no applications for this opportunity yet. Once
                candidates apply, their profiles, academic details and
                resumes will appear here for you to review.
              </p>

              <div className="mx-auto mt-7 grid max-w-xl grid-cols-3 gap-2 sm:mt-9 sm:gap-3">
                <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-2.5 sm:p-4">
                  <BriefcaseBusiness
                    size={19}
                    className="mx-auto text-indigo-500"
                  />
                  <p className="mt-2 text-[10px] font-bold text-slate-700 sm:text-xs">
                    Job Posted
                  </p>
                  <p className="mt-1 hidden text-[10px] text-slate-400 sm:block">
                    Opportunity live
                  </p>
                </div>

                <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-2.5 sm:p-4">
                  <FileText size={19} className="mx-auto text-blue-500" />
                  <p className="mt-2 text-[10px] font-bold text-slate-700 sm:text-xs">
                    Applications
                  </p>
                  <p className="mt-1 hidden text-[10px] text-slate-400 sm:block">
                    Awaiting candidates
                  </p>
                </div>

                <div className="rounded-xl border border-purple-100 bg-purple-50/70 p-2.5 sm:p-4">
                  <Award size={19} className="mx-auto text-purple-500" />
                  <p className="mt-2 text-[10px] font-bold text-slate-700 sm:text-xs">
                    Find Talent
                  </p>
                  <p className="mt-1 hidden text-[10px] text-slate-400 sm:block">
                    Review profiles
                  </p>
                </div>
              </div>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-slate-100 bg-slate-50 px-4 py-2.5 text-[10px] font-medium text-slate-500 sm:mt-9 sm:px-5 sm:py-3 sm:text-xs">
                <CircleDashed size={14} className="text-indigo-400" />
                Waiting for the first application
              </div>
            </div>
          ) : (
            /* Applicant cards */
            <div className="space-y-4 sm:space-y-5">
              {applications.map((application) => {
                const applicant = application.applicantDetails || {};

                const resumeUrl = getSafeUrl(applicant.resume);
                const githubUrl = getSafeUrl(applicant.github);
                const linkedinUrl = getSafeUrl(applicant.linkedin);

                return (
                  <div
                    key={application._id}
                    className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)] transition hover:shadow-md sm:rounded-3xl"
                  >
                    <div className="h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-500" />

                    <div className="p-4 sm:p-6 lg:p-8">
                      {/* Candidate details */}
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-5">
                        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 text-xl font-extrabold text-indigo-600 sm:h-14 sm:w-14 sm:rounded-2xl sm:text-2xl">
                            {applicant.name?.charAt(0)?.toUpperCase() || "?"}
                          </div>

                          <div className="min-w-0">
                            <h3 className="truncate text-base font-extrabold text-slate-800 sm:text-xl">
                              {applicant.name || "Unnamed Applicant"}
                            </h3>

                            <p className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-slate-500 sm:mt-2 sm:text-sm">
                              <Mail
                                size={13}
                                className="shrink-0 text-indigo-400"
                              />
                              <span className="truncate">
                                {applicant.email || "Email not provided"}
                              </span>
                            </p>
                          </div>
                        </div>

                        <span
                          className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold capitalize sm:px-4 sm:py-2 sm:text-xs ${getStatusStyle(application.status)}`}
                        >
                          {getStatusIcon(application.status)}
                          {application.status || "Pending"}
                        </span>
                      </div>

                      <div className="my-5 h-px bg-slate-100 sm:my-6" />

                      {/* Academic information */}
                      <div>
                        <div className="mb-4 flex items-center gap-2">
                          <GraduationCap
                            size={18}
                            className="text-indigo-500"
                          />
                          <h4 className="text-sm font-bold text-slate-800 sm:text-base">
                            Academic Information
                          </h4>
                        </div>

                        <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                          <div className="min-w-0">
                            <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                              College
                            </p>
                            <p className="mt-1.5 flex items-start gap-1.5 break-words text-xs font-semibold text-slate-700 sm:text-sm">
                              <Building2
                                size={14}
                                className="mt-0.5 shrink-0 text-indigo-400"
                              />
                              {applicant.college || "Not provided"}
                            </p>
                          </div>

                          <div className="min-w-0">
                            <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                              Roll Number
                            </p>
                            <p className="mt-1.5 flex items-center gap-1.5 break-words text-xs font-semibold text-slate-700 sm:text-sm">
                              <Hash
                                size={14}
                                className="shrink-0 text-indigo-400"
                              />
                              {applicant.rollNumber || "Not provided"}
                            </p>
                          </div>

                          <div className="min-w-0">
                            <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                              Branch
                            </p>
                            <p className="mt-1.5 flex items-start gap-1.5 break-words text-xs font-semibold text-slate-700 sm:text-sm">
                              <BookOpen
                                size={14}
                                className="mt-0.5 shrink-0 text-indigo-400"
                              />
                              {applicant.branch || "Not provided"}
                            </p>
                          </div>

                          <div>
                            <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                              CGPA
                            </p>
                            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-indigo-600 sm:text-sm">
                              <Award size={14} />
                              {applicant.cgpa ?? "Not provided"}
                            </p>
                          </div>

                          <div>
                            <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                              Graduation Year
                            </p>
                            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700 sm:text-sm">
                              <CalendarDays
                                size={14}
                                className="text-indigo-400"
                              />
                              {applicant.graduationYear || "Not provided"}
                            </p>
                          </div>

                          <div className="min-w-0">
                            <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                              Phone
                            </p>
                            <p className="mt-1.5 flex items-center gap-1.5 break-words text-xs font-semibold text-slate-700 sm:text-sm">
                              <Phone
                                size={14}
                                className="shrink-0 text-indigo-400"
                              />
                              {applicant.phone || "Not provided"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="mt-6 rounded-xl bg-slate-50 p-3.5 sm:mt-7 sm:p-4">
                        <div className="mb-3 flex items-center gap-2">
                          <Code2 size={16} className="text-indigo-500" />
                          <h4 className="text-xs font-bold text-slate-700 sm:text-sm">
                            Skills & Technologies
                          </h4>
                        </div>

                        {applicant.skills?.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {applicant.skills.map((skill, index) => (
                              <span
                                key={index}
                                className="rounded-lg border border-indigo-100 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-indigo-600 sm:px-3 sm:text-xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-slate-400">
                            No skills listed.
                          </p>
                        )}
                      </div>

                      {/* External profile links */}
                      <div className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                        {resumeUrl && (
                          <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-3 py-2.5 text-xs font-bold text-white shadow-sm transition hover:shadow-md sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
                          >
                            <FileText size={15} />
                            View Resume
                            <ExternalLink size={12} />
                          </a>
                        )}

                        {githubUrl && (
                          <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
                          >
                            <Code2 size={15} />
                            GitHub
                            <ExternalLink size={12} />
                          </a>
                        )}

                        {linkedinUrl && (
                          <a
                            href={linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
                          >
                            <Globe size={15} />
                            LinkedIn
                            <ExternalLink size={12} />
                          </a>
                        )}

                        {!resumeUrl && !githubUrl && !linkedinUrl && (
                          <p className="text-xs text-slate-400">
                            No external profile links provided.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Footer */}
          <div className="mt-8 flex items-center justify-center gap-2 text-center text-[10px] font-medium text-slate-400 sm:mt-10 sm:gap-3 sm:text-xs">
            <div className="h-px w-6 bg-gradient-to-r from-transparent to-indigo-200 sm:w-12" />
            PlaceSync · Connecting talent with opportunity
            <div className="h-px w-6 bg-gradient-to-l from-transparent to-indigo-200 sm:w-12" />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Applicants;