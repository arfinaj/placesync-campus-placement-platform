
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
} from "lucide-react";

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
          `http://localhost:5000/api/applications/job/${jobId}`,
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
      return "bg-emerald-50 text-emerald-700 border-emerald-100";
    }

    if (value === "rejected") {
      return "bg-red-50 text-red-600 border-red-100";
    }

    return "bg-amber-50 text-amber-700 border-amber-100";
  };

  const getStatusIcon = (status) => {
    const value = (status || "Pending").toLowerCase();

    if (value === "accepted" || value === "selected") {
      return <CheckCircle2 size={15} />;
    }

    if (value === "rejected") {
      return <CircleDashed size={15} />;
    }

    return <Clock3 size={15} />;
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

  const Sidebar = () => (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-[#E9EDF7] bg-white/95 p-6 shadow-[4px_0_25px_rgba(31,54,100,0.03)] backdrop-blur-xl transition-transform duration-300 md:translate-x-0 ${
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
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
          <span className="text-xs text-slate-400">Workspace</span>
        </div>
      </div>

      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
        Hiring workspace
      </p>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const isActive = item.path === "/recruiter/my-jobs";

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => handleNavigation(item.path)}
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
          ✨
        </div>

        <p className="text-sm font-semibold text-[#263858]">
          Build your dream team
        </p>

        <p className="mt-2 text-xs leading-5 text-slate-500">
          Discover talent and connect with the right candidates.
        </p>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-5 flex w-full items-center gap-3 rounded-xl border border-white bg-white/80 px-4 py-3 text-sm font-semibold text-slate-500 shadow-sm transition hover:border-red-100 hover:bg-red-50 hover:text-red-600"
        >
          <span className="text-lg">↗</span>
          Logout
        </button>
      </div>
    </aside>
  );

  const pendingCount = applications.filter(
    (app) => (app.status || "Pending").toLowerCase() === "pending"
  ).length;

  const acceptedCount = applications.filter((app) =>
    ["accepted", "selected"].includes((app.status || "").toLowerCase())
  ).length;

  const rejectedCount = applications.filter(
    (app) => (app.status || "").toLowerCase() === "rejected"
  ).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f8ff]">
        <Sidebar />
        <main className="flex min-h-screen items-center justify-center px-4 md:ml-64">
          <div className="text-center">
            <LoaderCircle
              size={38}
              className="mx-auto animate-spin text-indigo-500"
            />
            <p className="mt-4 font-medium text-slate-600">
              Loading applicant details...
            </p>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f7f8ff]">
        <Sidebar />
        <main className="flex min-h-screen items-center justify-center px-6 py-10 md:ml-64">
          <div className="w-full max-w-lg rounded-3xl border border-red-100 bg-white p-10 text-center shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <Users size={27} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-800">
              Unable to load applicants
            </h2>

            <p className="mt-2 text-sm text-slate-500">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f8ff] text-slate-800">
      <Sidebar />

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm md:hidden"
        />
      )}

      <main className="relative min-h-screen px-4 py-8 sm:px-8 lg:px-12 lg:py-10 md:ml-64">
        {/* Mobile Header */}
        <div className="mb-7 flex items-center justify-between md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-xl shadow-sm"
          >
            ☰
          </button>

          <p className="text-lg font-black text-[#17233D]">
            Place<span className="text-blue-600">Sync</span>
          </p>

          <div className="w-11" />
        </div>

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* Back navigation */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-500 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          {/* Header */}
          <div className="mb-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
                <Sparkles size={14} />
                Talent Overview
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
                <span className="bg-gradient-to-r from-indigo-600 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Applicant
                </span>{" "}
                <span className="text-slate-800">Management</span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
                Discover talent, explore candidate profiles and review
                applications received for your job opportunity.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-indigo-100 bg-white px-5 py-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Users size={23} />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-400">
                  Total Applications
                </p>
                <p className="text-2xl font-extrabold text-slate-800">
                  {applications.length}
                </p>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="mb-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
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
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-500">
                      {item.label}
                    </span>

                    <div className={`rounded-xl p-3 ${item.color}`}>
                      <Icon size={21} />
                    </div>
                  </div>

                  <p className="mt-5 text-3xl font-extrabold text-slate-800">
                    {item.count}
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Applications heading */}
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Candidate Applications
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review the details submitted by each candidate.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
              <UserRound size={17} />
              {applications.length} candidates
            </div>
          </div>

          {/* Empty state */}
          {applications.length === 0 ? (
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 py-14 shadow-sm md:px-12 md:py-20">
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-indigo-100" />
                <div className="absolute -right-8 -top-12 h-56 w-56 rounded-full border border-purple-100" />
                <div className="absolute -bottom-28 -left-12 h-72 w-72 rounded-full border border-blue-100" />
                <div className="absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-indigo-100 to-transparent" />
              </div>

              <div className="relative mx-auto max-w-2xl text-center">
                <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 text-indigo-600 shadow-inner">
                  <Users size={42} strokeWidth={1.5} />

                  <div className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-xl border-4 border-white bg-purple-500 text-white">
                    <Sparkles size={15} />
                  </div>
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">
                  Your talent pool starts here
                </p>

                <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-800 md:text-4xl">
                  Great talent is worth waiting for.
                </h3>

                <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-500 md:text-base">
                  There are no applications for this opportunity yet. Once
                  candidates apply, their profiles, academic details and
                  resumes will appear here for you to review.
                </p>

                <div className="mx-auto mt-12 grid max-w-xl grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-500 shadow-sm">
                      <BriefcaseBusiness size={20} />
                    </div>
                    <p className="mt-3 text-xs font-bold text-slate-700">
                      Job Posted
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Opportunity live
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-500 shadow-sm">
                      <FileText size={20} />
                    </div>
                    <p className="mt-3 text-xs font-bold text-slate-700">
                      Applications
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Awaiting candidates
                    </p>
                  </div>

                  <div className="rounded-2xl border border-purple-100 bg-purple-50/70 p-4">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-purple-500 shadow-sm">
                      <Award size={20} />
                    </div>
                    <p className="mt-3 text-xs font-bold text-slate-700">
                      Find Talent
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      Review profiles
                    </p>
                  </div>
                </div>

                <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-slate-100 bg-slate-50 px-5 py-3 text-xs font-medium text-slate-500">
                  <CircleDashed size={15} className="text-indigo-400" />
                  Waiting for the first application
                </div>
              </div>
            </div>
          ) : (
            /* Applicant cards */
            <div className="space-y-6">
              {applications.map((application) => {
                const applicant = application.applicantDetails || {};

                const resumeUrl = getSafeUrl(applicant.resume);
                const githubUrl = getSafeUrl(applicant.github);
                const linkedinUrl = getSafeUrl(applicant.linkedin);

                return (
                  <div
                    key={application._id}
                    className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_6px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(79,70,229,0.08)]"
                  >
                    <div className="h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-500" />

                    <div className="p-7 md:p-9">
                      {/* Candidate details */}
                      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                        <div className="flex items-center gap-5">
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 text-2xl font-extrabold text-indigo-600">
                            {applicant.name?.charAt(0)?.toUpperCase() || "?"}
                          </div>

                          <div>
                            <h3 className="text-xl font-extrabold text-slate-800 md:text-2xl">
                              {applicant.name || "Unnamed Applicant"}
                            </h3>

                            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                              <Mail size={15} className="text-indigo-400" />
                              {applicant.email || "Email not provided"}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold capitalize ${getStatusStyle(application.status)}`}
                        >
                          {getStatusIcon(application.status)}
                          {application.status || "Pending"}
                        </span>
                      </div>

                      <div className="my-7 h-px bg-slate-100" />

                      {/* Academic information */}
                      <div>
                        <div className="mb-5 flex items-center gap-2">
                          <GraduationCap size={19} className="text-indigo-500" />
                          <h4 className="font-bold text-slate-800">
                            Academic Information
                          </h4>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              College
                            </p>
                            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                              <Building2 size={16} className="text-indigo-400" />
                              {applicant.college || "Not provided"}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              Roll Number
                            </p>
                            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                              <Hash size={16} className="text-indigo-400" />
                              {applicant.rollNumber || "Not provided"}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              Branch
                            </p>
                            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                              <BookOpen size={16} className="text-indigo-400" />
                              {applicant.branch || "Not provided"}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              CGPA
                            </p>
                            <p className="mt-2 flex items-center gap-2 text-sm font-bold text-indigo-600">
                              <Award size={16} />
                              {applicant.cgpa ?? "Not provided"}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              Graduation Year
                            </p>
                            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                              <CalendarDays size={16} className="text-indigo-400" />
                              {applicant.graduationYear || "Not provided"}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              Phone
                            </p>
                            <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                              <Phone size={16} className="text-indigo-400" />
                              {applicant.phone || "Not provided"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="mt-8 rounded-2xl bg-slate-50 p-5">
                        <div className="mb-3 flex items-center gap-2">
                          <Code2 size={18} className="text-indigo-500" />
                          <h4 className="text-sm font-bold text-slate-700">
                            Skills & Technologies
                          </h4>
                        </div>

                        {applicant.skills?.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {applicant.skills.map((skill, index) => (
                              <span
                                key={index}
                                className="rounded-lg border border-indigo-100 bg-white px-3 py-2 text-xs font-semibold text-indigo-600"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-slate-400">
                            No skills listed.
                          </p>
                        )}
                      </div>

                      {/* External profile links */}
                      <div className="mt-7 flex flex-wrap gap-3">
                        {resumeUrl && (
                          <a
                            href={resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-indigo-100 transition hover:-translate-y-0.5 hover:shadow-lg"
                          >
                            <FileText size={17} />
                            View Resume
                            <ExternalLink size={14} />
                          </a>
                        )}

                        {githubUrl && (
                          <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                          >
                            <Code2 size={17} />
                            GitHub
                            <ExternalLink size={13} />
                          </a>
                        )}

                        {linkedinUrl && (
                          <a
                            href={linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                          >
                            <Globe size={17} />
                            LinkedIn
                            <ExternalLink size={13} />
                          </a>
                        )}

                        {!resumeUrl && !githubUrl && !linkedinUrl && (
                          <p className="text-sm text-slate-400">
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
          <div className="mt-12 flex items-center justify-center gap-3 text-xs font-medium text-slate-400">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-indigo-200" />
            PlaceSync · Connecting talent with opportunity
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-indigo-200" />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Applicants;
