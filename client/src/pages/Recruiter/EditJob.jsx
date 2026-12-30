
import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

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
          `http://localhost:5000/api/jobs/${jobId}`,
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
        `http://localhost:5000/api/jobs/${jobId}`,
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
    "mt-2.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-indigo-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";

  const labelClass = "text-sm font-semibold text-slate-700";

  const SectionHeading = ({ number, title, description }) => (
    <div className="mb-7 flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white shadow-lg shadow-indigo-200">
        {number}
      </div>

      <div>
        <h2 className="text-lg font-bold tracking-tight text-slate-800">
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </div>
  );

  const Sidebar = () => (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-[#E9EDF7] bg-white/95 p-6 shadow-[4px_0_25px_rgba(31,54,100,0.03)] backdrop-blur-xl transition-transform duration-300 md:translate-x-0 ${
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Branding */}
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

      {/* Navigation */}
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

      {/* Bottom Section */}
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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f8ff]">
        <Sidebar />

        <main className="flex min-h-screen items-center justify-center px-4 md:ml-64">
          <div className="rounded-2xl border border-white bg-white px-10 py-8 text-center shadow-xl shadow-indigo-100/50">
            <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <p className="font-semibold text-slate-700">
              Loading job details...
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Preparing your editing workspace
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f8ff] text-slate-800">
      <Sidebar />

      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Main Content */}
      <main className="relative min-h-screen px-4 py-8 sm:px-8 lg:px-12 lg:py-12 md:ml-64">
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

        <div className="relative mx-auto max-w-5xl">
          {/* Header */}
          <div className="mb-10">
            <button
              type="button"
              onClick={() => navigate("/recruiter/my-jobs")}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600"
            >
              <span>←</span> Back to My Jobs
            </button>

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                  <span className="h-2 w-2 rounded-full bg-indigo-500" />
                  Recruiter Workspace
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                  Refine your{" "}
                  <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                    opportunity.
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                  Make changes to your job posting, update eligibility
                  requirements and keep everything up to date.
                </p>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-white/80 px-5 py-4 shadow-sm backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Editing mode
                </p>
                <p className="mt-1 flex items-center gap-2 font-bold text-indigo-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Job listing
                </p>
              </div>
            </div>
          </div>

          {/* Decorative line */}
          <div className="mb-8 flex items-center gap-3">
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
            <div className="h-px flex-1 bg-gradient-to-r from-indigo-200 via-slate-200 to-transparent" />
          </div>

          {error && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
              <span className="text-lg">!</span>
              <p>{error}</p>
            </div>
          )}

          {successMessage && (
            <div className="mb-6 flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm font-medium text-emerald-700">
              {successMessage}
              <button
                type="button"
                onClick={() => setSuccessMessage("")}
                className="text-emerald-600 hover:text-emerald-800"
              >
                ✕
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">
            {/* Basic Information */}
            <section className="rounded-3xl border border-white bg-white p-6 shadow-[0_12px_45px_rgba(79,70,229,0.06)] sm:p-9">
              <SectionHeading
                number="01"
                title="Basic Information"
                description="The essential details candidates will see first."
              />

              <div className="grid gap-6 md:grid-cols-2">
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
            <section className="rounded-3xl border border-white bg-white p-6 shadow-[0_12px_45px_rgba(79,70,229,0.06)] sm:p-9">
              <SectionHeading
                number="02"
                title="Candidate Eligibility"
                description="Define the academic requirements for applicants."
              />

              <div className="grid gap-6 md:grid-cols-2">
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
                  <p className="mt-2 text-xs text-slate-400">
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
                  <p className="mt-2 text-xs text-slate-400">
                    Separate multiple branches using commas.
                  </p>
                </div>
              </div>
            </section>

            {/* Description */}
            <section className="rounded-3xl border border-white bg-white p-6 shadow-[0_12px_45px_rgba(79,70,229,0.06)] sm:p-9">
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
                rows={8}
                placeholder="Describe the role, responsibilities, skills and expectations..."
                className={`${inputClass} min-h-48 resize-y leading-7`}
                required
              />
              <p className="mt-2 text-xs text-slate-400">
                Keep your description clear, informative and easy to understand.
              </p>
            </section>

            {/* Publishing */}
            <section className="rounded-3xl border border-white bg-white p-6 shadow-[0_12px_45px_rgba(79,70,229,0.06)] sm:p-9">
              <SectionHeading
                number="04"
                title="Publishing Settings"
                description="Control the visibility of your job opportunity."
              />

              <div className="grid gap-6 md:grid-cols-2">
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

                <div className="flex items-center rounded-2xl border border-indigo-100 bg-indigo-50/60 px-5 py-4">
                  <div>
                    <p className="text-sm font-bold text-slate-700">
                      Listing visibility
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {formData.status === "Open"
                        ? "Your job is marked as open for applications."
                        : "Your job is marked as closed to new applications."}
                    </p>
                  </div>

                  <span
                    className={`ml-auto rounded-full px-3 py-1 text-xs font-bold ${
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
            <div className="rounded-3xl border border-indigo-100 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-bold text-slate-800">
                    Ready to save your changes?
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Your updated job details will be saved to PlaceSync.
                  </p>
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => navigate("/recruiter/my-jobs")}
                    className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-200 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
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

          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />
            <p className="text-xs font-medium tracking-wide text-slate-400">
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
