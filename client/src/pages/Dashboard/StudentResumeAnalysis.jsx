
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  Search,
  FileText,
  UserRound,
  Sparkles,
  Menu,
  X,
  LogOut,
  Upload,
  FileCheck2,
  Trash2,
  CheckCircle2,
  ArrowUpRight,
  RefreshCw,
  ChartNoAxesCombined,
  Target,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import API_URL from "../../config/api";
function StudentResumeAnalysis() {
  const navigate = useNavigate();
  const location = useLocation();

  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [result, setResult] = useState(null);

  const [loadingJobs, setLoadingJobs] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

      const response = await fetch(`${API_URL}/api/jobs`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load jobs.");
        }

        const availableJobs = Array.isArray(data.jobs) ? data.jobs : [];

        setJobs(availableJobs);

        if (availableJobs.length > 0) {
          setSelectedJob(String(availableJobs[0]._id));
        }
      } catch (err) {
        setError(err.message || "Could not load jobs.");
      } finally {
        setLoadingJobs(false);
      }
    };

    fetchJobs();
  }, [navigate]);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    setError("");
    setResult(null);

    if (!file) {
      setResumeFile(null);
      return;
    }

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setResumeFile(null);
      setError("Please upload a PDF file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setResumeFile(null);
      setError("PDF size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setResumeFile(file);
  };

  const handleAnalyze = async (event) => {
    event.preventDefault();

    setError("");
    setResult(null);

    if (!resumeFile) {
      setError("Please upload your resume PDF first.");
      return;
    }

    const job = jobs.find(
      (item) => String(item._id) === selectedJob
    );

    if (!job) {
      setError("Please select a valid job.");
      return;
    }

    const jobDescription =
      job.jobDescription ||
      job.description ||
      job.job_description ||
      "";

    if (
      typeof jobDescription !== "string" ||
      !jobDescription.trim()
    ) {
      setError("This job has no description available for analysis.");
      return;
    }

    try {
      setAnalyzing(true);

      const formData = new FormData();
      formData.append("resume", resumeFile);
      formData.append("job_description", jobDescription);

   const response = await fetch(
  `${API_URL}/api/resumes/analyze`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.detail || "Resume analysis failed."
        );
      }

      setResult({
        ...data,
        jobTitle:
          job.title ||
          job.jobTitle ||
          job.role ||
          "Selected job",
      });
    } catch (err) {
      setError(
        err.message || "Could not analyze your resume. Please try again."
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const strengths = Array.isArray(result?.strengths)
    ? result.strengths
    : [];

  const weaknesses = Array.isArray(result?.weaknesses)
    ? result.weaknesses
    : [];

  const score = Math.max(
    0,
    Math.min(100, Number(result?.ats_score) || 0)
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/student/dashboard",
    },
    {
      name: "Explore Jobs",
      icon: Search,
      path: "/student/jobs",
    },
    {
      name: "Applications",
      icon: FileText,
      path: "/student/my-applications",
    },
    {
      name: "My Profile",
      icon: UserRound,
      path: "/student/me",
    },
    {
      name: "Resume Intelligence",
      icon: Sparkles,
      path: "/student/analyze-resume",
    },
  ];

  const Sidebar = () => (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-[100dvh] w-[210px] shrink-0 flex-col overflow-hidden border-r border-[#E9EDF7] bg-white px-3 py-2 shadow-[4px_0_25px_rgba(31,54,100,0.08)] transition-transform duration-300 min-[380px]:w-[230px] sm:w-64 sm:p-5 md:translate-x-0 md:w-64 ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="mb-5 shrink-0 sm:mb-9">
        <div className="flex items-center justify-between">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-200 sm:h-10 sm:w-10">
              <BriefcaseBusiness size={19} />
            </div>

            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Place
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Sync
              </span>
            </h1>
          </div>

          <button
            onClick={() => setIsSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        <p className="mt-1.5 pl-1 text-[9px] uppercase tracking-[0.16em] text-slate-400 sm:mt-2 sm:text-xs">
          Student workspace
        </p>
      </div>

      <p className="mb-2 shrink-0 pl-2 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:mb-3 sm:text-[10px]">
        Workspace
      </p>

      <nav className="flex shrink-0 flex-col gap-1 sm:gap-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <button
              key={item.path}
              onClick={() => {
                navigate(item.path);
                setIsSidebarOpen(false);
              }}
              className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[11px] transition sm:gap-3 sm:px-3 sm:py-3 sm:text-sm ${
                isActive
                  ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm"
                  : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              <Icon size={16} className="shrink-0 sm:h-[18px] sm:w-[18px]" />
              <span className="min-w-0 text-left leading-tight">
                {item.name}
              </span>

              {isActive && (
                <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto shrink-0 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50 p-2.5 sm:rounded-2xl sm:p-4">
        <div className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm sm:mb-3 sm:h-9 sm:w-9">
          <Sparkles size={15} />
        </div>

        <p className="text-[11px] font-semibold leading-tight text-[#263858] sm:text-sm">
          Career growth starts here
        </p>

        <p className="mt-1 text-[9px] leading-4 text-slate-500 sm:mt-2 sm:text-xs sm:leading-5">
          Understand your strengths and improve your job readiness.
        </p>

        <button
          onClick={handleLogout}
          className="mt-2.5 flex w-full items-center gap-2 rounded-lg border border-white bg-white/80 px-2.5 py-2 text-[11px] font-semibold text-slate-500 shadow-sm transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 sm:mt-4 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
        >
          <LogOut size={15} />
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F6F8FF] text-[#17233D]">
      {/* Subtle desktop background accents */}
      <div className="pointer-events-none fixed inset-0 hidden overflow-hidden md:block">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />
      </div>

      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-100 bg-white px-4 md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white">
            <BriefcaseBusiness size={17} />
          </div>

          <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
            Place
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </h1>
        </div>

        <button
          onClick={() => setIsSidebarOpen(true)}
          className="rounded-lg border border-slate-200 p-2 text-slate-600"
          aria-label="Open sidebar"
        >
          <Menu size={19} />
        </button>
      </header>

      {isSidebarOpen && (
        <button
          aria-label="Close sidebar backdrop"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 md:hidden"
        />
      )}

      <Sidebar />

      <main className="relative z-10 px-3 py-4 sm:px-6 sm:py-7 md:ml-64 md:px-8 md:py-9 lg:px-10 lg:py-12">
        <div className="mx-auto max-w-7xl">
          {/* Page heading */}
          <div className="mb-5 flex items-center justify-between gap-2 sm:mb-8">
            <div>
              <p className="text-[9px] font-medium tracking-wider text-slate-400 sm:text-xs">
                STUDENT PORTAL / AI TOOLS
              </p>
       <p className="mt-1 text-sm font-extrabold text-slate-700 sm:text-3xl">
  Resume Intelligence
</p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-100 bg-white px-2.5 py-1.5 sm:gap-2 sm:px-4 sm:py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[9px] font-medium text-emerald-700 sm:text-xs">
                AI Engine Ready
              </span>
            </div>
          </div>

          {/* Simplified Hero */}
          <header className="relative mb-4 overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-[#EFF5FF] to-[#F5F3FF] p-4 sm:mb-7 sm:rounded-3xl sm:p-8 md:p-10">
            <div className="pointer-events-none absolute -right-16 -top-20 hidden h-64 w-64 rounded-full border border-blue-200/60 sm:block" />
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white/80 px-2.5 py-1 text-[9px] font-semibold tracking-wide text-blue-700 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs">
                <Sparkles size={11} />
                AI-POWERED CAREER INTELLIGENCE
              </span>

              <h2 className="mt-3 text-[25px] font-black leading-[1.2] text-[#17233D] sm:mt-5 sm:text-4xl md:text-5xl">
                Your resume.
                <br />
                <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                  Your next opportunity.
                </span>
              </h2>

              <p className="mt-3 max-w-xl text-[11px] leading-5 text-slate-600 sm:mt-5 sm:text-sm sm:leading-7 md:text-base">
                Discover how well your resume matches a job opportunity.
                Get an AI-powered compatibility score, identify your
                strengths, and uncover areas where you can improve.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-7 sm:gap-3">
                {["Resume analysis", "Gemini AI", "Job matching"].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white bg-white/80 px-2.5 py-1.5 text-[9px] text-slate-600 shadow-sm sm:px-3 sm:py-2 sm:text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </header>

          {/* Upload Section */}
          <section className="mb-4 rounded-2xl border border-[#E8EDF7] bg-white p-3.5 shadow-sm sm:mb-7 sm:rounded-3xl sm:p-6 md:p-8">
            <div className="mb-4 flex items-center gap-2.5 sm:mb-7 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:h-11 sm:w-11">
                <Upload size={19} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#17233D] sm:text-lg">
                  Start your analysis
                </h3>
                <p className="text-[10px] text-slate-500 sm:text-xs">
                  Upload your resume and select a job.
                </p>
              </div>
            </div>

            <form onSubmit={handleAnalyze}>
              <div className="grid gap-4 lg:grid-cols-2 lg:gap-7">
                {/* Job selection */}
                <div className="min-w-0">
                  <label className="mb-2 block text-[11px] font-semibold text-slate-700 sm:mb-3 sm:text-sm">
                    <span className="mr-2 text-blue-600">01</span>
                    Target opportunity
                  </label>

                  <div className="rounded-xl border border-slate-200 bg-[#FAFBFF] p-3 sm:rounded-2xl sm:p-5">
                    <div className="mb-2 flex items-center gap-2 text-[9px] font-semibold text-slate-400 sm:mb-3 sm:text-xs">
                      <BriefcaseBusiness size={13} />
                      AVAILABLE JOBS
                    </div>

                    <select
                      value={selectedJob}
                      onChange={(event) => {
                        setSelectedJob(event.target.value);
                        setResult(null);
                      }}
                      disabled={loadingJobs || jobs.length === 0}
                      className="w-full min-w-0 rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:opacity-50 sm:rounded-xl sm:p-4 sm:text-sm"
                    >
                      {loadingJobs && (
                        <option value="">Loading jobs...</option>
                      )}

                      {!loadingJobs && jobs.length === 0 && (
                        <option value="">No jobs available</option>
                      )}

                      {jobs.map((job) => (
                        <option key={job._id} value={String(job._id)}>
                          {job.title || job.jobTitle || job.role || "Untitled job"}
                          {job.company ? ` — ${job.company}` : ""}
                        </option>
                      ))}
                    </select>

                    <p className="mt-2 text-[10px] leading-4 text-slate-500 sm:mt-3 sm:text-xs sm:leading-5">
                      Select the position you want to compare your resume with.
                    </p>
                  </div>
                </div>

                {/* PDF upload */}
                <div className="min-w-0">
                  <label className="mb-2 block text-[11px] font-semibold text-slate-700 sm:mb-3 sm:text-sm">
                    <span className="mr-2 text-blue-600">02</span>
                    Upload your resume
                  </label>

                  <label className="flex min-h-[145px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-200 bg-[#FAFBFF] p-3 text-center transition hover:border-blue-400 hover:bg-blue-50/60 sm:min-h-[180px] sm:rounded-2xl sm:p-6">
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 sm:mb-3 sm:h-14 sm:w-14 sm:rounded-2xl">
                      {resumeFile ? (
                        <FileCheck2 size={22} />
                      ) : (
                        <Upload size={22} />
                      )}
                    </div>

                    <p className="text-[11px] font-semibold text-slate-700 sm:text-sm">
                      {resumeFile
                        ? "Resume selected successfully"
                        : "Choose your PDF resume"}
                    </p>

                    <p className="mt-1.5 text-[10px] text-slate-500 sm:mt-2 sm:text-xs">
                      Tap to browse your files
                    </p>

                    <span className="mt-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[9px] uppercase tracking-widest text-slate-500 sm:mt-4 sm:px-3 sm:text-[10px]">
                      PDF · Maximum 5 MB
                    </span>

                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  {resumeFile && (
                    <div className="mt-2 flex min-w-0 items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 sm:mt-3 sm:rounded-xl sm:p-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <FileCheck2
                          size={17}
                          className="shrink-0 text-emerald-600"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-medium text-emerald-800 sm:text-sm">
                            {resumeFile.name}
                          </p>
                          <p className="text-[9px] text-slate-500 sm:text-xs">
                            {(resumeFile.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setResumeFile(null)}
                        className="flex shrink-0 items-center gap-1 rounded-lg p-1.5 text-[10px] font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 sm:p-2 sm:text-xs"
                      >
                        <Trash2 size={13} />
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-[11px] leading-5 text-red-700 sm:mt-6 sm:rounded-xl sm:text-sm"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  {error}
                </div>
              )}

              <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
                <p className="text-[10px] leading-4 text-slate-500 sm:max-w-sm sm:text-xs sm:leading-5">
                  Your resume will be evaluated against the selected job description.
                </p>

                <button
                  type="submit"
                  disabled={
                    analyzing ||
                    loadingJobs ||
                    jobs.length === 0 ||
                    !selectedJob
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-md shadow-blue-100 transition hover:from-blue-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-8 sm:py-4 sm:text-sm"
                >
                  {analyzing ? (
                    <>
                      <RefreshCw size={15} className="animate-spin" />
                      Analysing...
                    </>
                  ) : (
                    <>
                      <Sparkles size={15} />
                      Generate AI Analysis
                      <ArrowUpRight size={15} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>

          {/* Analysis Dashboard */}
          <section className="rounded-2xl border border-[#E8EDF7] bg-white p-3.5 shadow-sm sm:rounded-3xl sm:p-6 md:p-8">
            {!result && !analyzing && (
              <div className="py-8 text-center sm:py-12">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600 sm:h-20 sm:w-20 sm:rounded-3xl">
                  <ChartNoAxesCombined size={27} />
                </div>

                <h3 className="mt-4 text-base font-bold text-[#17233D] sm:mt-6 sm:text-xl">
                  Your intelligence dashboard
                </h3>

                <p className="mx-auto mt-2 max-w-md text-[11px] leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-6">
                  Your analytics will appear here once your resume has
                  been evaluated against a job opportunity.
                </p>
              </div>
            )}

            {analyzing && (
              <div className="py-9 text-center sm:py-16">
                <div className="mx-auto flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl bg-blue-50 text-blue-600 sm:h-20 sm:w-20 sm:rounded-3xl">
                  <Sparkles size={28} />
                </div>

                <h3 className="mt-4 text-base font-bold text-[#17233D] sm:mt-6 sm:text-xl">
                  Analysing your potential
                </h3>

                <p className="mx-auto mt-2 max-w-md text-[11px] leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-6">
                  Gemini AI is evaluating your resume against the selected opportunity.
                </p>

                <div className="mx-auto mt-5 h-1.5 max-w-xs overflow-hidden rounded-full bg-slate-100 sm:mt-7">
                  <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                </div>

                <p className="mt-3 text-[10px] text-slate-400 sm:text-xs">
                  This may take a few moments...
                </p>
              </div>
            )}

            {result && (
              <div className="space-y-4 sm:space-y-8">
                {/* Dashboard heading */}
                <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold tracking-[0.2em] text-blue-600 sm:text-xs">
                      AI ANALYTICS / REPORT
                    </p>

                    <h3 className="mt-1.5 text-lg font-black text-[#17233D] sm:mt-2 sm:text-2xl">
                      Resume Intelligence
                    </h3>

                    <p className="mt-1.5 break-words text-[11px] text-slate-500 sm:mt-2 sm:text-sm">
                      Evaluated position: {result.jobTitle}
                    </p>
                  </div>

                  <span className="flex w-fit items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[9px] font-semibold text-emerald-700 sm:gap-2 sm:px-4 sm:py-2 sm:text-xs">
                    <CheckCircle2 size={13} />
                    Analysis completed
                  </span>
                </div>

                {/* KPI cards */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-4 xl:grid-cols-3">
                  <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-3 sm:rounded-2xl sm:p-5">
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-[9px] font-semibold text-slate-500 sm:text-xs">
                        ATS COMPATIBILITY
                      </p>
                      <Target size={15} className="shrink-0 text-blue-600 sm:h-[18px] sm:w-[18px]" />
                    </div>

                    <h4 className="mt-3 text-2xl font-black text-blue-600 sm:mt-4 sm:text-4xl">
                      {score}
                      <span className="text-xs text-blue-400 sm:text-lg">/100</span>
                    </h4>

                    <p className="mt-1.5 text-[9px] leading-4 text-slate-500 sm:mt-2 sm:text-xs">
                      AI-generated compatibility estimate
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-green-50 p-3 sm:rounded-2xl sm:p-5">
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-[9px] font-semibold text-slate-500 sm:text-xs">
                        IDENTIFIED STRENGTHS
                      </p>
                      <TrendingUp size={15} className="shrink-0 text-emerald-600 sm:h-[18px] sm:w-[18px]" />
                    </div>

                    <h4 className="mt-3 text-2xl font-black text-emerald-600 sm:mt-4 sm:text-4xl">
                      {strengths.length}
                    </h4>

                    <p className="mt-1.5 text-[9px] leading-4 text-slate-500 sm:mt-2 sm:text-xs">
                      Positive indicators in your resume
                    </p>
                  </div>

                  <div className="col-span-2 rounded-xl border border-amber-100 bg-gradient-to-br from-amber-50 to-orange-50 p-3 sm:rounded-2xl sm:p-5 xl:col-span-1">
                    <div className="flex items-center justify-between">
                      <p className="text-[9px] font-semibold text-slate-500 sm:text-xs">
                        IMPROVEMENT AREAS
                      </p>
                      <AlertCircle size={16} className="text-amber-600" />
                    </div>

                    <h4 className="mt-3 text-2xl font-black text-amber-600 sm:mt-4 sm:text-4xl">
                      {weaknesses.length}
                    </h4>

                    <p className="mt-1.5 text-[9px] leading-4 text-slate-500 sm:mt-2 sm:text-xs">
                      Opportunities to strengthen your profile
                    </p>
                  </div>
                </div>

                {/* Score and summary */}
                <div className="grid gap-3 lg:grid-cols-5 sm:gap-5">
                  <div className="rounded-xl border border-slate-100 bg-[#FAFBFF] p-3.5 sm:rounded-2xl sm:p-6 lg:col-span-2">
                    <p className="text-xs font-bold text-[#17233D] sm:text-sm">
                      Compatibility overview
                    </p>

                    <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                      Resume-to-job alignment
                    </p>

                    <div className="flex flex-col items-center py-5 sm:py-7">
                      <div
                        className="relative flex h-36 w-36 items-center justify-center rounded-full shadow-[0_8px_30px_rgba(59,130,246,0.12)] sm:h-52 sm:w-52"
                        style={{
                          background: `conic-gradient(#3B82F6 ${score * 3.6}deg, #E8EDF7 0deg)`,
                        }}
                      >
                        <div className="flex h-[122px] w-[122px] flex-col items-center justify-center rounded-full bg-white sm:h-44 sm:w-44">
                          <span className="text-4xl font-black tracking-tight text-[#17233D] sm:text-6xl">
                            {score}
                          </span>
                          <span className="mt-1 text-[9px] uppercase tracking-widest text-slate-400 sm:text-xs">
                            Out of 100
                          </span>
                        </div>
                      </div>

                      <span
                        className={`mt-4 rounded-full px-3 py-1.5 text-[9px] font-semibold sm:mt-6 sm:px-4 sm:py-2 sm:text-xs ${
                          score >= 80
                            ? "bg-emerald-50 text-emerald-700"
                            : score >= 60
                              ? "bg-blue-50 text-blue-700"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {score >= 80
                          ? "Strong compatibility"
                          : score >= 60
                            ? "Moderate compatibility"
                            : "Needs improvement"}
                      </span>
                    </div>
                  </div>

                  {/* Executive summary */}
                  <div className="min-w-0 rounded-xl border border-slate-100 bg-[#FAFBFF] p-3.5 sm:rounded-2xl sm:p-6 lg:col-span-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600 sm:h-10 sm:w-10 sm:rounded-xl">
                        <Sparkles size={17} />
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-[#17233D] sm:text-base">
                          Executive Summary
                        </h4>
                        <p className="text-[9px] text-slate-500 sm:text-xs">
                          AI-generated assessment
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 break-words text-[11px] leading-6 text-slate-600 sm:mt-7 sm:text-sm sm:leading-8">
                      {result.summary}
                    </p>

                    <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50/70 p-3 sm:mt-8 sm:rounded-xl sm:p-4">
                      <p className="text-[10px] leading-5 text-blue-800 sm:text-xs sm:leading-6">
                        This assessment compares your resume with the requirements of the selected job opportunity.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Strengths and weaknesses */}
                <div className="grid gap-3 lg:grid-cols-2 sm:gap-5">
                  <div className="rounded-xl border border-emerald-100 bg-[#F4FBF7] p-3.5 sm:rounded-2xl sm:p-6">
                    <div className="mb-4 flex items-center justify-between gap-2 sm:mb-6">
                      <div>
                        <h4 className="text-sm font-bold text-emerald-800 sm:text-lg">
                          Key Strengths
                        </h4>
                        <p className="mt-1 text-[9px] text-slate-500 sm:text-xs">
                          What makes your profile stand out
                        </p>
                      </div>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 sm:h-9 sm:w-9 sm:rounded-xl">
                        <CheckCircle2 size={17} />
                      </span>
                    </div>

                    <div className="space-y-2.5 sm:space-y-3">
                      {strengths.length > 0 ? (
                        strengths.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-2.5 rounded-lg border border-emerald-100 bg-white/80 p-2.5 sm:gap-3 sm:rounded-xl sm:p-4"
                          >
                            <CheckCircle2
                              size={15}
                              className="mt-1 shrink-0 text-emerald-500"
                            />
                            <p className="break-words text-[11px] leading-5 text-slate-700 sm:text-sm sm:leading-6">
                              {item}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-[11px] text-slate-500 sm:text-sm">
                          No strengths were returned.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border border-amber-100 bg-[#FFFBF3] p-3.5 sm:rounded-2xl sm:p-6">
                    <div className="mb-4 flex items-center justify-between gap-2 sm:mb-6">
                      <div>
                        <h4 className="text-sm font-bold text-amber-800 sm:text-lg">
                          Areas to Improve
                        </h4>
                        <p className="mt-1 text-[9px] text-slate-500 sm:text-xs">
                          Where you can strengthen your resume
                        </p>
                      </div>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 sm:h-9 sm:w-9 sm:rounded-xl">
                        <TrendingUp size={17} />
                      </span>
                    </div>

                    <div className="space-y-2.5 sm:space-y-3">
                      {weaknesses.length > 0 ? (
                        weaknesses.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-2.5 rounded-lg border border-amber-100 bg-white/80 p-2.5 sm:gap-3 sm:rounded-xl sm:p-4"
                          >
                            <AlertCircle
                              size={15}
                              className="mt-1 shrink-0 text-amber-500"
                            />
                            <p className="break-words text-[11px] leading-5 text-slate-700 sm:text-sm sm:leading-6">
                              {item}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-[11px] text-slate-500 sm:text-sm">
                          No improvement areas were returned.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="rounded-lg border border-slate-100 bg-[#FAFBFF] p-3 sm:rounded-xl sm:p-4">
                  <p className="text-center text-[9px] leading-5 text-slate-500 sm:text-xs sm:leading-6">
                    Generated by Gemini AI. The compatibility score is an AI-generated estimate, not an official ATS score or a hiring decision.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setError("");
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:text-sm"
                >
                  <RefreshCw size={14} />
                  Analyse another resume
                </button>
              </div>
            )}
          </section>

          {/* Footer */}
          <footer className="mt-5 flex flex-col items-center justify-between gap-1.5 border-t border-slate-200 pt-4 text-[9px] text-slate-400 sm:mt-10 sm:flex-row sm:pt-6 sm:text-xs">
            <p>© PlaceSync · Student Career Intelligence</p>
            <p>Powered by Gemini AI</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default StudentResumeAnalysis;
