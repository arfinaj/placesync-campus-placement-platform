
import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  Briefcase,
  FileText,
  UserRound,
  LogOut,
  Sparkles,
  Menu,
  X,
  ChevronLeft,
  Building2,
  MapPin,
  CalendarDays,
  IndianRupee,
  GraduationCap,
  ExternalLink,
} from "lucide-react";
import API_URL from "../../config/api";

function ApplicationDetails() {
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { applicationId } = useParams();

  const navigationItems = [
    {
      label: "Dashboard",
      path: "/student/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Explore Jobs",
      path: "/student/jobs",
      icon: Briefcase,
    },
    {
      label: "Applications",
      path: "/student/my-applications",
      icon: FileText,
    },
    {
      label: "My Profile",
      path: "/student/me",
      icon: UserRound,
    },
    {
      label: "Resume Intelligence",
      path: "/student/analyze-resume",
      icon: Sparkles,
    },
  ];

  useEffect(() => {
    const fetchApplicationById = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/applications/${applicationId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Error loading application");
          return;
        }

        setApplication(data.application);
      } catch (error) {
        console.error("Error:", error);
        setError("Unable to load application. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplicationById();
  }, [applicationId]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getStatusStyle = (status) => {
    const value = String(status || "").toLowerCase();

    if (value.includes("shortlist")) {
      return "bg-emerald-50 text-emerald-600 border-emerald-100";
    }

    if (value.includes("reject")) {
      return "bg-red-50 text-red-600 border-red-100";
    }

    if (value.includes("interview")) {
      return "bg-purple-50 text-purple-600 border-purple-100";
    }

    if (value.includes("select")) {
      return "bg-green-50 text-green-600 border-green-100";
    }

    return "bg-blue-50 text-blue-600 border-blue-100";
  };

  const formatDate = (date) => {
    if (!date || isNaN(new Date(date).getTime())) {
      return "Not specified";
    }

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const DetailItem = ({ label, value }) => (
    <div className="min-w-0">
      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:text-xs">
        {label}
      </p>
      <p className="break-words text-sm font-medium leading-relaxed text-slate-700">
        {value || "Not provided"}
      </p>
    </div>
  );

  const SectionHeading = ({ title, subtitle }) => (
    <div className="mb-5 sm:mb-7">
      <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
        {title}
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
        {subtitle}
      </p>
    </div>
  );

  const job = application?.job || {};
  const applicant = application?.applicantDetails || {};

  return (
    <div className="min-h-screen bg-[#F6F8FF] text-slate-800">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex h-[58px] items-center justify-between border-b border-slate-100 bg-white/95 px-4 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white">
            <BriefcaseBusiness size={17} />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-slate-800">
            Place<span className="text-blue-600">Sync</span>
          </span>
        </div>

        <button
          onClick={() => setSidebarOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-slate-700 transition hover:bg-blue-50"
          aria-label="Open sidebar"
        >
          <Menu size={21} />
        </button>
      </header>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[210px] flex-col overflow-hidden border-r border-slate-100 bg-white px-3 py-3 shadow-xl transition-transform duration-300 min-[380px]:w-[230px] sm:w-64 sm:px-4 md:w-64 md:translate-x-0 md:shadow-none ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="mb-5 flex shrink-0 items-center justify-between px-1 sm:mb-7 sm:px-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white sm:h-9 sm:w-9">
              <BriefcaseBusiness size={18} />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-slate-800 sm:text-xl">
              Place<span className="text-blue-600">Sync</span>
            </span>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation */}
        <div className="mb-2 shrink-0 px-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:text-[10px]">
          Workspace
        </div>

        <nav className="flex shrink-0 flex-col gap-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left text-[12px] font-semibold transition-all sm:gap-3 sm:px-3 sm:py-3 sm:text-sm ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-blue-100"
                    : "text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                <Icon size={17} className="shrink-0 sm:h-[18px] sm:w-[18px]" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto shrink-0">
          <div className="mb-3 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-2.5 sm:mb-4 sm:rounded-2xl sm:p-3">
            <div className="mb-1.5 flex items-center gap-1.5 text-blue-600">
              <Sparkles size={14} />
              <span className="text-[10px] font-bold sm:text-xs">
                Career Growth
              </span>
            </div>
            <p className="text-[10px] leading-relaxed text-slate-500 sm:text-xs">
              Discover opportunities and take the next step in your career.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-xs font-semibold text-red-500 transition hover:bg-red-50 sm:gap-3 sm:px-3 sm:py-3 sm:text-sm"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 px-4 py-5 sm:px-6 sm:py-7 md:ml-64 md:px-8 lg:px-10">
        {loading ? (
          <div className="flex min-h-[65vh] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
              <p className="text-sm font-medium text-slate-500">
                Loading application details...
              </p>
            </div>
          </div>
        ) : error || !application ? (
          <div className="flex min-h-[65vh] items-center justify-center">
            <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm sm:rounded-3xl sm:p-10">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-xl font-bold text-red-500 sm:h-16 sm:w-16 sm:text-2xl">
                !
              </div>

              <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
                Unable to load application
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {error || "Application details could not be found."}
              </p>

              <button
                onClick={() => navigate("/student/my-applications")}
                className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-100"
              >
                Back to Applications
              </button>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-6xl">
            {/* Back Button */}
            <button
              onClick={() => navigate("/student/my-applications")}
              className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-blue-600 sm:mb-7 sm:text-sm"
            >
              <ChevronLeft size={17} />
              Back to Applications
            </button>

            {/* Page Header */}
            <div className="mb-5 sm:mb-8">
              <p className="mb-2 text-[10px] font-bold tracking-wider text-blue-600 sm:mb-3 sm:text-xs">
                STUDENT PORTAL / APPLICATION DETAILS
              </p>

              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                Your{" "}
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                  Application.
                </span>
              </h1>

              <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-500 sm:mt-3 sm:text-sm sm:leading-7">
                Review the job information and the details you submitted with
                your application.
              </p>
            </div>

            {/* Application Overview */}
            <section className="relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 p-5 text-white shadow-lg shadow-blue-100 sm:mb-7 sm:rounded-3xl sm:p-7">
              <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="mb-1.5 text-xs font-medium text-blue-100 sm:mb-2 sm:text-sm">
                    {job.company || "Company"}
                  </p>

                  <h2 className="break-words text-xl font-bold sm:text-2xl lg:text-3xl">
                    {job.title || "Job Position"}
                  </h2>

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-blue-100 sm:mt-3 sm:text-sm">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} />
                      {job.location || "Location not specified"}
                    </span>
                    {job.jobType && <span>• {job.jobType}</span>}
                  </div>
                </div>

                <div className="shrink-0">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-blue-100 sm:text-xs">
                    Application Status
                  </p>

                  <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm sm:px-5 sm:py-2.5 sm:text-sm">
                    {application.status || "Pending"}
                  </span>
                </div>
              </div>

              <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-cyan-300/20 blur-3xl" />
            </section>

            {/* Job Information */}
            <section className="mb-5 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:mb-7 sm:rounded-3xl sm:p-7 lg:p-8">
              <SectionHeading
                title="Job Information"
                subtitle="Details about the opportunity you applied for."
              />

              <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
                <DetailItem label="Company" value={job.company} />
                <DetailItem label="Position" value={job.title} />
                <DetailItem label="Location" value={job.location} />
                <DetailItem label="Job Type" value={job.jobType} />
                <DetailItem label="Salary" value={job.salary} />
                <DetailItem
                  label="Application Deadline"
                  value={formatDate(job.deadline)}
                />
                <DetailItem
                  label="Applied On"
                  value={formatDate(application.createdAt)}
                />
              </div>
            </section>

            {/* Job Description */}
            <section className="mb-5 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:mb-7 sm:rounded-3xl sm:p-7 lg:p-8">
              <SectionHeading
                title="Job Description"
                subtitle="Responsibilities and requirements for this position."
              />

              <p className="whitespace-pre-line break-words text-sm leading-7 text-slate-600 sm:leading-8">
                {job.description || "No description available."}
              </p>
            </section>

            {/* Submitted Information */}
            <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-7 lg:p-8">
              <SectionHeading
                title="Your Submitted Information"
                subtitle="Personal and academic information submitted during application."
              />

              {/* Personal & Academic Details */}
              <div>
                <h3 className="mb-4 text-[10px] font-bold uppercase tracking-wider text-blue-600 sm:mb-5 sm:text-xs">
                  Personal & Academic Details
                </h3>

                <div className="grid grid-cols-2 gap-x-4 gap-y-5 border-b border-slate-100 pb-6 sm:grid-cols-2 sm:gap-7 sm:pb-8 lg:grid-cols-3">
                  <DetailItem label="Full Name" value={applicant.name} />
                  <DetailItem label="Email Address" value={applicant.email} />
                  <DetailItem label="Phone Number" value={applicant.phone} />
                  <DetailItem label="College" value={applicant.college} />
                  <DetailItem label="Roll Number" value={applicant.rollNumber} />
                  <DetailItem label="Branch" value={applicant.branch} />
                  <DetailItem label="CGPA" value={applicant.cgpa} />
                  <DetailItem
                    label="Graduation Year"
                    value={applicant.graduationYear}
                  />
                </div>
              </div>

              {/* Skills */}
              <div className="border-b border-slate-100 py-6 sm:py-8">
                <h3 className="mb-3 text-[10px] font-bold uppercase tracking-wider text-blue-600 sm:mb-4 sm:text-xs">
                  Skills
                </h3>

                <div className="flex flex-wrap gap-2">
                  {applicant.skills?.length > 0 ? (
                    applicant.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600 sm:px-4 sm:py-2 sm:text-sm"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400">
                      No skills provided.
                    </p>
                  )}
                </div>
              </div>

              {/* Professional Links */}
              <div className="border-b border-slate-100 py-6 sm:py-8">
                <h3 className="mb-4 text-[10px] font-bold uppercase tracking-wider text-blue-600 sm:mb-5 sm:text-xs">
                  Professional Links
                </h3>

                <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                  <div className="min-w-0">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
                      GitHub
                    </p>

                    {applicant.github ? (
                      <a
                        href={applicant.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex max-w-full items-center gap-1 break-all text-xs font-medium text-blue-600 hover:text-purple-600 hover:underline sm:text-sm"
                      >
                        <span className="break-all">{applicant.github}</span>
                        <ExternalLink size={13} className="shrink-0" />
                      </a>
                    ) : (
                      <p className="text-sm text-slate-400">Not provided</p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
                      LinkedIn
                    </p>

                    {applicant.linkedin ? (
                      <a
                        href={applicant.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex max-w-full items-center gap-1 break-all text-xs font-medium text-blue-600 hover:text-purple-600 hover:underline sm:text-sm"
                      >
                        <span className="break-all">{applicant.linkedin}</span>
                        <ExternalLink size={13} className="shrink-0" />
                      </a>
                    ) : (
                      <p className="text-sm text-slate-400">Not provided</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Resume */}
              <div className="pt-6 sm:pt-8">
                <h3 className="mb-3 text-[10px] font-bold uppercase tracking-wider text-blue-600 sm:mb-4 sm:text-xs">
                  Submitted Resume
                </h3>

                {applicant.resume ? (
                  <div className="flex flex-col gap-4 rounded-xl border border-blue-100 bg-blue-50/60 p-3.5 sm:flex-row sm:items-center sm:justify-between sm:rounded-2xl sm:p-5">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm sm:h-12 sm:w-12">
                        <FileText size={21} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800">
                          Resume Document
                        </p>
                        <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                          Your submitted application resume
                        </p>
                      </div>
                    </div>

                    <a
                      href={applicant.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-100 transition hover:shadow-lg sm:w-auto sm:px-5 sm:py-3 sm:text-sm"
                    >
                      View Resume
                      <ExternalLink size={14} />
                    </a>
                  </div>
                ) : (
                  <p className="text-sm text-slate-400">
                    No resume provided.
                  </p>
                )}
              </div>
            </section>

            {/* Footer */}
            <footer className="mt-8 border-t border-slate-200 py-5 text-center sm:mt-12 sm:py-6">
              <p className="text-[10px] text-slate-400 sm:text-xs">
                © {new Date().getFullYear()} PlaceSync. All rights reserved.
              </p>
            </footer>
          </div>
        )}
      </main>
    </div>
  );
}

export default ApplicationDetails;
