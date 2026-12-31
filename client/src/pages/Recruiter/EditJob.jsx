import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import API_URL from "../../config/api";
const navItems = [
  { name: "Dashboard", icon: "⌂", path: "/recruiter/dashboard" },
  { name: "My Jobs", icon: "▤", path: "/recruiter/my-jobs" },
  { name: "Post Jobs", icon: "＋", path: "/recruiter/createjob" },
  { name: "Interviews", icon: "◷", path: "/recruiter/interviews" },
  { name: "Profile", icon: "◉", path: "/recruiter/my" },
];

function EditJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || ""
  );

  const [formData, setFormData] = useState({
    company: "",
    title: "",
    description: "",
    location: "",
    jobType: "Full-time",
    salary: "",
    minCGPA: "",
    branches: "",
    deadline: "",
    status: "Open",
  });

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
    const fetchJob = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `${API_URL}/api/jobs/${jobId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Failed to fetch job");
          return;
        }

        const job = data.job;

        setFormData({
          company: job.company || "",
          title: job.title || "",
          description: job.description || "",
          location: job.location || "",
          jobType: job.jobType || "Full-time",
          salary: job.salary || "",
          minCGPA: job.eligibility?.minCGPA ?? "",
          branches: job.eligibility?.branches?.join(", ") || "",
          deadline: job.deadline
            ? new Date(job.deadline).toISOString().split("T")[0]
            : "",
          status: job.status || "Open",
        });
      } catch (error) {
        console.error("Fetch job error:", error);
        setError("Something went wrong while fetching the job.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSaving(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/jobs/${jobId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            company: formData.company,
            title: formData.title,
            description: formData.description,
            location: formData.location,
            jobType: formData.jobType,
            salary: formData.salary,
            minCGPA: Number(formData.minCGPA),
            branches: formData.branches
              .split(",")
              .map((branch) => branch.trim())
              .filter(Boolean),
            deadline: formData.deadline,
            status: formData.status,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to update job");
        return;
      }

      navigate("/recruiter/dashboard", {
        state: {
          successMessage: "Updated successfully",
        },
      });
    } catch (error) {
      console.error("Update job error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-1.5 sm:mt-2 w-full rounded-lg sm:rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-indigo-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";

  const labelClass = "text-xs sm:text-sm font-semibold text-slate-700";

  const SectionHeading = ({ number, title, description }) => (
    <div className="mb-5 flex items-start gap-3 sm:mb-7 sm:gap-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold text-white shadow-md shadow-indigo-100 sm:h-10 sm:w-10 sm:rounded-xl sm:text-sm">
        {number}
      </div>

      <div>
        <h2 className="text-base font-bold tracking-tight text-slate-800 sm:text-lg">
          {title}
        </h2>
        <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-sm sm:leading-normal">
          {description}
        </p>
      </div>
    </div>
  );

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

  if (loading) {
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

        <main className="flex min-h-[calc(100dvh-54px)] items-center justify-center px-4 md:ml-64 md:min-h-screen">
          <div className="rounded-2xl border border-white bg-white px-7 py-7 text-center shadow-lg shadow-indigo-100/50 sm:px-10">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <p className="text-sm font-semibold text-slate-700">
              Loading job details...
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Preparing your editing workspace
            </p>
          </div>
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

      <main className="relative min-h-screen px-3 py-5 sm:px-6 sm:py-8 lg:px-10 lg:py-10 md:ml-64">
        {/* Background accents */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-purple-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-5xl">
          {/* Page heading */}
          <div className="mb-6 sm:mb-8">
            <button
              type="button"
              onClick={() => navigate("/recruiter/my-jobs")}
              className="mb-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600 sm:mb-7 sm:rounded-xl sm:px-4 sm:text-sm"
            >
              <ArrowLeft size={15} />
              Back to My Jobs
            </button>

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-indigo-600 sm:mb-4 sm:px-4 sm:py-2 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                  Recruiter Workspace
                </div>

                <h1 className="text-[27px] font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  Refine your{" "}
                  <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                    opportunity.
                  </span>
                </h1>

                <p className="mt-2 max-w-xl text-xs leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-6">
                  Update your job posting, eligibility requirements and
                  application settings.
                </p>
              </div>

              <div className="flex w-fit items-center gap-3 rounded-xl border border-indigo-100 bg-white px-4 py-3 shadow-sm">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <BriefcaseBusiness size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Editing mode
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-indigo-600">
                    Job listing
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6 h-px bg-gradient-to-r from-indigo-200 via-slate-200 to-transparent sm:mb-8" />

          {/* Error message */}
          {error && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-600 sm:mb-6 sm:rounded-2xl sm:p-4 sm:text-sm">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {/* Success message */}
          {successMessage && (
            <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-700 sm:mb-6 sm:rounded-2xl sm:p-4 sm:text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} />
                {successMessage}
              </div>
              <button
                type="button"
                onClick={() => setSuccessMessage("")}
                aria-label="Dismiss success message"
                className="shrink-0 text-emerald-600 hover:text-emerald-800"
              >
                <X size={16} />
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {/* Basic Information */}
            <section className="rounded-2xl border border-white bg-white p-4 shadow-[0_8px_30px_rgba(79,70,229,0.05)] sm:rounded-3xl sm:p-7 lg:p-8">
              <SectionHeading
                number="01"
                title="Basic Information"
                description="The essential details candidates will see first."
              />

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label className={labelClass}>Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Google"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Job Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Software Engineer"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Job Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Hyderabad, India"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Employment Type</label>
                  <select
                    name="jobType"
                    value={formData.jobType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Salary / Package</label>
                  <input
                    type="text"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="e.g. 12 LPA"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Application Deadline</label>
                  <input
                    type="date"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>
              </div>
            </section>

            {/* Eligibility */}
            <section className="rounded-2xl border border-white bg-white p-4 shadow-[0_8px_30px_rgba(79,70,229,0.05)] sm:rounded-3xl sm:p-7 lg:p-8">
              <SectionHeading
                number="02"
                title="Candidate Eligibility"
                description="Define the academic requirements for applicants."
              />

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label className={labelClass}>Minimum CGPA</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    name="minCGPA"
                    value={formData.minCGPA}
                    onChange={handleChange}
                    placeholder="e.g. 7.5"
                    className={inputClass}
                    required
                  />
                  <p className="mt-1.5 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
                    Enter a value between 0 and 10.
                  </p>
                </div>

                <div>
                  <label className={labelClass}>Eligible Branches</label>
                  <input
                    type="text"
                    name="branches"
                    value={formData.branches}
                    onChange={handleChange}
                    placeholder="CSE, IT, ECE"
                    className={inputClass}
                    required
                  />
                  <p className="mt-1.5 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
                    Separate multiple branches using commas.
                  </p>
                </div>
              </div>
            </section>

            {/* Description */}
            <section className="rounded-2xl border border-white bg-white p-4 shadow-[0_8px_30px_rgba(79,70,229,0.05)] sm:rounded-3xl sm:p-7 lg:p-8">
              <SectionHeading
                number="03"
                title="Job Description"
                description="Give candidates a clear picture of the opportunity."
              />

              <label className={labelClass}>Full Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={6}
                placeholder="Describe the role, responsibilities, skills and expectations..."
                className={`${inputClass} min-h-36 resize-y leading-6 sm:min-h-48 sm:leading-7`}
                required
              />
              <p className="mt-1.5 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
                Keep your description clear, informative and easy to understand.
              </p>
            </section>

            {/* Publishing */}
            <section className="rounded-2xl border border-white bg-white p-4 shadow-[0_8px_30px_rgba(79,70,229,0.05)] sm:rounded-3xl sm:p-7 lg:p-8">
              <SectionHeading
                number="04"
                title="Publishing Settings"
                description="Control the visibility of your job opportunity."
              />

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label className={labelClass}>Job Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="Open">Open – Accepting applications</option>
                    <option value="Closed">Closed – Not accepting applications</option>
                  </select>
                </div>

                <div className="flex items-center rounded-xl border border-indigo-100 bg-indigo-50/60 px-3.5 py-3 sm:rounded-2xl sm:px-5 sm:py-4">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-700 sm:text-sm">
                      Listing visibility
                    </p>
                    <p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-xs sm:leading-5">
                      {formData.status === "Open"
                        ? "Your job is marked as open for applications."
                        : "Your job is marked as closed to new applications."}
                    </p>
                  </div>

                  <span
                    className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold sm:px-3 sm:text-xs ${
                      formData.status === "Open"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {formData.status}
                  </span>
                </div>
              </div>
            </section>

            {/* Footer actions */}
            <div className="rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center sm:gap-5">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                    Ready to save your changes?
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-500 sm:text-sm">
                    Your updated job details will be saved to PlaceSync.
                  </p>
                </div>

                <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:gap-3">
                  <button
                    type="button"
                    onClick={() => navigate("/recruiter/my-jobs")}
                    className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 sm:rounded-xl sm:px-6 sm:py-3 sm:text-sm"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-100 transition duration-200 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:rounded-xl sm:px-7 sm:py-3 sm:text-sm"
                  >
                    {saving ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Saving Changes...
                      </span>
                    ) : (
                      "Save Changes →"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>

          {/* Footer */}
          <div className="mt-7 flex items-center justify-center gap-2 sm:mt-9 sm:gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />
            <p className="whitespace-nowrap text-[9px] font-medium tracking-wide text-slate-400 sm:text-xs">
              PLACESYNC · RECRUITER PORTAL
            </p>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200" />
          </div>
        </div>
      </main>
    </div>
  );
}

export default EditJob;