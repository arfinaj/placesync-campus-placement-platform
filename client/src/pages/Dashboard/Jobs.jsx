import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    const fetchJobs = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/jobs",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Failed to fetch jobs");
          return;
        }

        setJobs(data.jobs || []);
      } catch (error) {
        console.error(error);
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const filteredJobs = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return jobs;

    return jobs.filter((job) =>
      [
        job.title,
        job.company,
        job.location,
        job.jobType,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        )
    );
  }, [jobs, search]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F6F8FF] flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="text-sm font-medium text-slate-500">
            Loading available opportunities...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F8FF] text-slate-800">

      
```jsx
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
            const isActive = item.path === "/student/jobs";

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
```


      {/* Main Content */}
      <main className="min-h-screen lg:ml-64">

        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">

          {/* Header */}
          <header className="mb-10">

            <p className="mb-3 text-sm font-semibold tracking-wider text-blue-600">
              STUDENT PORTAL / OPPORTUNITIES
            </p>

            <h2 className="text-4xl font-extrabold tracking-tight">
              Explore{" "}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                Opportunities.
              </span>
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
              Discover exciting career opportunities, find the right role,
              and take the next step towards your professional journey.
            </p>

          </header>

          {/* Overview Card */}
          <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 p-7 text-white shadow-xl shadow-blue-100">

            <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

              <div>
                <p className="text-sm font-medium text-blue-100">
                  Opportunities waiting for you
                </p>

                <h3 className="mt-2 text-3xl font-bold">
                  {jobs.length} Jobs Available
                </h3>

                <p className="mt-2 text-sm text-blue-100">
                  Find opportunities that match your career goals.
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-3xl backdrop-blur-sm">
                ✧
              </div>

            </div>

            <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-cyan-300/20 blur-3xl" />

          </div>

          {/* Search */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h3 className="text-xl font-bold text-slate-800">
                Available Positions
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                Browse and discover your next opportunity.
              </p>
            </div>

            <div className="relative w-full sm:max-w-sm">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                ⌕
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search company, role, location..."
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
              />
            </div>

          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Empty State */}
          {!error && jobs.length === 0 && (
            <div className="rounded-3xl border border-slate-100 bg-white px-6 py-16 text-center shadow-sm">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl text-blue-500">
                ▦
              </div>

              <h3 className="text-xl font-bold text-slate-800">
                No jobs available yet
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                There are currently no open job opportunities.
                Please check back later.
              </p>

            </div>
          )}

          {/* No Search Results */}
          {!error && jobs.length > 0 && filteredJobs.length === 0 && (
            <div className="rounded-3xl border border-slate-100 bg-white px-6 py-16 text-center shadow-sm">

              <h3 className="text-lg font-bold text-slate-800">
                No matching jobs found
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Try searching with a different company, role, or location.
              </p>

              <button
                onClick={() => setSearch("")}
                className="mt-5 rounded-xl bg-blue-50 px-5 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
              >
                Clear Search
              </button>

            </div>
          )}

          {/* Job Cards */}
          {!error && filteredJobs.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {filteredJobs.map((job) => (
                <div
                  key={job._id}
                  className="group flex flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50"
                >

                  {/* Company and Role */}
                  <div className="mb-6">

                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 text-xl font-bold text-blue-600">
                      {(job.company || "J").charAt(0).toUpperCase()}
                    </div>

                    <p className="text-sm font-semibold text-blue-600">
                      {job.company || "Company"}
                    </p>

                    <h3 className="mt-1 text-xl font-bold text-slate-800 transition group-hover:text-blue-600">
                      {job.title || "Untitled Position"}
                    </h3>

                  </div>

                  {/* Job Information */}
                  <div className="space-y-4 rounded-2xl bg-slate-50/80 p-4">

                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-slate-400">Location</span>
                      <span className="text-right font-medium text-slate-700">
                        {job.location || "Not specified"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-slate-400">Job Type</span>
                      <span className="text-right font-medium text-slate-700">
                        {job.jobType || "Not specified"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-slate-400">Salary</span>
                      <span className="text-right font-medium text-slate-700">
                        {job.salary || "Not specified"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-slate-400">Minimum CGPA</span>
                      <span className="text-right font-medium text-slate-700">
                        {job.eligibility?.minCGPA ?? "Not specified"}
                      </span>
                    </div>

                  </div>

                  {/* Eligible Branches */}
                  <div className="mt-6">

                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                      Eligible Branches
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {job.eligibility?.branches?.length > 0 ? (
                        job.eligibility.branches.map((branch) => (
                          <span
                            key={branch}
                            className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-600"
                          >
                            {branch}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-400">
                          Not specified
                        </span>
                      )}

                    </div>

                  </div>

                  {/* Deadline */}
                  <div className="mt-6 border-t border-slate-100 pt-5">

                    <p className="text-xs font-medium text-slate-400">
                      Application Deadline
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {job.deadline && !isNaN(new Date(job.deadline).getTime())
                        ? new Date(job.deadline).toLocaleDateString()
                        : "Not specified"}
                    </p>

                  </div>

                  {/* Apply Button */}
                  <button
                    onClick={() => navigate(`/apply/${job._id}`)}
                    className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-200"
                  >
                    View & Apply
                    <span className="ml-2">→</span>
                  </button>

                </div>
              ))}

            </div>
          )}

          {/* Footer */}
          <footer className="mt-14 border-t border-slate-200 py-6 text-center">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} PlaceSync. All rights reserved.
            </p>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default Jobs;