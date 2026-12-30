
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

function StudentResumeAnalysis() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [result, setResult] = useState(null);

  const [loadingJobs, setLoadingJobs] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch("http://localhost:5000/api/jobs", {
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
  }, []);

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
        "http://localhost:5000/api/resumes/analyze",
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
    { name: "Dashboard", icon: "⌂", path: "/student/dashboard" },
    { name: "Explore Jobs", icon: "⌕", path: "/student/jobs" },
    {
      name: "Applications",
      icon: "▤",
      path: "/student/my-applications",
    },
    { name: "My Profile", icon: "◉", path: "/student/me" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F6F8FF] text-[#17233D]">

      {/* Soft background accents */}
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
            const isActive = item.path === "/student/analyze-resume";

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

        {/* Top navigation */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">
              STUDENT PORTAL / AI TOOLS
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              Resume Intelligence
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-emerald-700">
              AI Engine Ready
            </span>
          </div>
        </div>

        {/* Hero */}
        <header className="relative mb-9 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-[#EFF5FF] via-[#F5F3FF] to-[#F0F8FF] p-7 shadow-[0_15px_45px_rgba(74,105,170,0.07)] md:p-10">

          <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border border-blue-200/60" />
          <div className="absolute -right-2 -top-12 h-56 w-56 rounded-full border border-purple-200/60" />
          <div className="absolute right-20 top-10 h-32 w-32 rounded-full bg-blue-200/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-semibold tracking-wide text-blue-700 shadow-sm">
              <span>✦</span>
              AI-POWERED CAREER INTELLIGENCE
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight text-[#17233D] md:text-5xl">
              Your resume.
              <br />
              <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                Your next opportunity.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 md:text-base">
              Discover how well your resume matches a job opportunity.
              Get an AI-powered compatibility score, identify your
              strengths, and uncover areas where you can improve.
            </p>
          </div>

          <div className="relative z-10 mt-7 flex flex-wrap gap-3 text-xs text-slate-600">
            <span className="rounded-lg border border-white bg-white/80 px-3 py-2 shadow-sm">
              ◈ Resume analysis
            </span>
            <span className="rounded-lg border border-white bg-white/80 px-3 py-2 shadow-sm">
              ✦ Gemini AI
            </span>
            <span className="rounded-lg border border-white bg-white/80 px-3 py-2 shadow-sm">
              ◉ Job matching
            </span>
          </div>
        </header>

        {/* Upload area */}
        <section className="mb-9 rounded-3xl border border-[#E8EDF7] bg-white p-6 shadow-[0_10px_40px_rgba(31,54,100,0.05)] md:p-8">

          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
              ↑
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#17233D]">
                Start your analysis
              </h3>
              <p className="text-xs text-slate-500">
                Two simple steps to understand your resume.
              </p>
            </div>
          </div>

          <form onSubmit={handleAnalyze}>
            <div className="grid gap-7 lg:grid-cols-2">

              {/* Job selection */}
              <div>
                <label className="mb-3 block text-sm font-semibold text-slate-700">
                  <span className="mr-2 text-blue-600">01</span>
                  Select your target opportunity
                </label>

                <div className="rounded-2xl border border-slate-200 bg-[#FAFBFF] p-5">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-400">
                    <span>▤</span>
                    AVAILABLE JOB OPPORTUNITIES
                  </div>

                  <select
                    value={selectedJob}
                    onChange={(event) => {
                      setSelectedJob(event.target.value);
                      setResult(null);
                    }}
                    disabled={loadingJobs || jobs.length === 0}
                    className="w-full rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100 disabled:opacity-50"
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

                  <p className="mt-3 text-xs text-slate-500">
                    Choose the position you want to evaluate your resume against.
                  </p>
                </div>
              </div>

              {/* PDF upload */}
              <div>
                <label className="mb-3 block text-sm font-semibold text-slate-700">
                  <span className="mr-2 text-blue-600">02</span>
                  Upload your resume
                </label>

                <label className="flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-[#FAFBFF] p-6 text-center transition hover:border-blue-400 hover:bg-blue-50/60">

                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl text-blue-600">
                    {resumeFile ? "✓" : "📄"}
                  </div>

                  <p className="text-sm font-semibold text-slate-700">
                    {resumeFile
                      ? "Resume selected successfully"
                      : "Choose your PDF resume"}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Click to browse your files
                  </p>

                  <span className="mt-4 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[10px] uppercase tracking-widest text-slate-500">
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
                  <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="text-xl">📑</span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-emerald-800">
                          {resumeFile.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {(resumeFile.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setResumeFile(null)}
                      className="ml-2 text-xs font-medium text-slate-500 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                ⚠ {error}
              </div>
            )}

            {/* Analyze button */}
            <div className="mt-8 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-xs leading-5 text-slate-500">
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
                className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02] hover:from-blue-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                {analyzing
                  ? "✦ Analysing your resume..."
                  : "✦ Generate AI Analysis →"}
              </button>
            </div>
          </form>
        </section>

        {/* Analysis dashboard */}
        <section className="rounded-3xl border border-[#E8EDF7] bg-white p-6 shadow-[0_10px_40px_rgba(31,54,100,0.05)] md:p-8">

          {!result && !analyzing && (
            <div className="py-12 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50 text-4xl text-blue-600">
                ◈
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#17233D]">
                Your intelligence dashboard
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                Your analytics will appear here once your resume has
                been evaluated against a job opportunity.
              </p>

              <div className="mx-auto mt-7 flex max-w-sm justify-center gap-3">
                <div className="h-1.5 flex-1 rounded-full bg-blue-200" />
                <div className="h-1.5 flex-1 rounded-full bg-purple-200" />
                <div className="h-1.5 flex-1 rounded-full bg-slate-100" />
              </div>
            </div>
          )}

          {analyzing && (
            <div className="py-16 text-center">
              <div className="mx-auto flex h-20 w-20 animate-pulse items-center justify-center rounded-3xl bg-blue-50 text-4xl text-blue-600">
                ✦
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#17233D]">
                Analysing your potential
              </h3>

              <p className="mt-3 text-sm text-slate-500">
                Gemini AI is evaluating your resume against the selected opportunity.
              </p>

              <div className="mx-auto mt-7 h-1.5 max-w-xs overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
              </div>

              <p className="mt-3 text-xs text-slate-400">
                This may take a few moments...
              </p>
            </div>
          )}

          {result && (
            <div className="space-y-8">

              {/* Dashboard heading */}
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-blue-600">
                    AI ANALYTICS / REPORT
                  </p>

                  <h3 className="mt-2 text-2xl font-black text-[#17233D]">
                    Resume Intelligence
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Evaluated position: {result.jobTitle}
                  </p>
                </div>

                <span className="w-fit rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
                  ✓ Analysis completed
                </span>
              </div>

              {/* KPI cards */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-500">
                      ATS COMPATIBILITY
                    </p>
                    <span className="text-xl text-blue-600">◎</span>
                  </div>

                  <h4 className="mt-4 text-4xl font-black text-blue-600">
                    {score}<span className="text-lg text-blue-400">/100</span>
                  </h4>

                  <p className="mt-2 text-xs text-slate-500">
                    AI-generated compatibility estimate
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-green-50 p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-500">
                      IDENTIFIED STRENGTHS
                    </p>
                    <span className="text-xl text-emerald-600">↗</span>
                  </div>

                  <h4 className="mt-4 text-4xl font-black text-emerald-600">
                    {strengths.length}
                  </h4>

                  <p className="mt-2 text-xs text-slate-500">
                    Positive indicators in your resume
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-orange-50 p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-500">
                      IMPROVEMENT AREAS
                    </p>
                    <span className="text-xl text-amber-600">⌁</span>
                  </div>

                  <h4 className="mt-4 text-4xl font-black text-amber-600">
                    {weaknesses.length}
                  </h4>

                  <p className="mt-2 text-xs text-slate-500">
                    Opportunities to strengthen your profile
                  </p>
                </div>
              </div>

              {/* Score and summary */}
              <div className="grid gap-5 lg:grid-cols-5">

                {/* Circular score */}
                <div className="rounded-2xl border border-slate-100 bg-[#FAFBFF] p-6 lg:col-span-2">
                  <p className="text-sm font-bold text-[#17233D]">
                    Compatibility overview
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Resume-to-job alignment
                  </p>

                  <div className="flex flex-col items-center py-7">
                    <div
                      className="relative flex h-52 w-52 items-center justify-center rounded-full shadow-[0_8px_30px_rgba(59,130,246,0.12)]"
                      style={{
                        background: `conic-gradient(#3B82F6 ${score * 3.6}deg, #E8EDF7 0deg)`,
                      }}
                    >
                      <div className="flex h-44 w-44 flex-col items-center justify-center rounded-full bg-white">
                        <span className="text-6xl font-black tracking-tight text-[#17233D]">
                          {score}
                        </span>
                        <span className="mt-1 text-xs uppercase tracking-widest text-slate-400">
                          Out of 100
                        </span>
                      </div>
                    </div>

                    <span
                      className={`mt-6 rounded-full px-4 py-2 text-xs font-semibold ${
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
                <div className="rounded-2xl border border-slate-100 bg-[#FAFBFF] p-6 lg:col-span-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-600">
                      ✦
                    </div>

                    <div>
                      <h4 className="font-bold text-[#17233D]">
                        Executive Summary
                      </h4>
                      <p className="text-xs text-slate-500">
                        AI-generated assessment
                      </p>
                    </div>
                  </div>

                  <p className="mt-7 text-sm leading-8 text-slate-600">
                    {result.summary}
                  </p>

                  <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                    <p className="text-xs leading-6 text-blue-800">
                      This assessment compares the information found
                      in your resume with the requirements of the
                      selected job opportunity.
                    </p>
                  </div>
                </div>
              </div>

              {/* Strengths and weaknesses */}
              <div className="grid gap-5 lg:grid-cols-2">

                {/* Strengths */}
                <div className="rounded-2xl border border-emerald-100 bg-[#F4FBF7] p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold text-emerald-800">
                        Key Strengths
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        What makes your profile stand out
                      </p>
                    </div>

                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-xl text-emerald-700">
                      ✓
                    </span>
                  </div>

                  <div className="space-y-3">
                    {strengths.length > 0 ? (
                      strengths.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-white/80 p-4 transition hover:shadow-sm"
                        >
                          <span className="mt-0.5 text-emerald-500">●</span>
                          <p className="text-sm leading-6 text-slate-700">
                            {item}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">
                        No strengths were returned.
                      </p>
                    )}
                  </div>
                </div>

                {/* Weaknesses */}
                <div className="rounded-2xl border border-amber-100 bg-[#FFFBF3] p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold text-amber-800">
                        Areas to Improve
                      </h4>
                      <p className="mt-1 text-xs text-slate-500">
                        Where you can strengthen your resume
                      </p>
                    </div>

                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-700">
                      ↑
                    </span>
                  </div>

                  <div className="space-y-3">
                    {weaknesses.length > 0 ? (
                      weaknesses.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 rounded-xl border border-amber-100 bg-white/80 p-4 transition hover:shadow-sm"
                        >
                          <span className="mt-0.5 text-amber-500">●</span>
                          <p className="text-sm leading-6 text-slate-700">
                            {item}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">
                        No improvement areas were returned.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="rounded-xl border border-slate-100 bg-[#FAFBFF] p-4">
                <p className="text-center text-xs leading-6 text-slate-500">
                  Generated by Gemini AI. The compatibility score is
                  an AI-generated estimate, not an official ATS score
                  or a hiring decision.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setError("");
                }}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                ↻ Analyse another resume
              </button>
            </div>
          )}
        </section>

        {/* Page footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© PlaceSync · Student Career Intelligence</p>
          <p>Powered by Gemini AI</p>
        </footer>
      </main>
    </div>
  );
}

export default StudentResumeAnalysis;