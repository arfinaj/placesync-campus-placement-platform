
import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/applications/my-applications",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Error loading applications");
          return;
        }

        setApplications(data.applications || []);
      } catch (error) {
        console.error(error);
        setError("Unable to load applications");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getStatusStyle = (status) => {
    const value = String(status || "").toLowerCase();

    if (value.includes("shortlist")) {
      return "bg-amber-50 text-amber-600 border-amber-100";
    }

    if (value.includes("interview")) {
      return "bg-purple-50 text-purple-600 border-purple-100";
    }

    if (value.includes("select")) {
      return "bg-emerald-50 text-emerald-600 border-emerald-100";
    }

    if (value.includes("reject")) {
      return "bg-red-50 text-red-600 border-red-100";
    }

    if (value.includes("applied")) {
      return "bg-blue-50 text-blue-600 border-blue-100";
    }

    return "bg-slate-100 text-slate-500 border-slate-200";
  };

  const filteredApplications = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return applications;

    return applications.filter((application) =>
      [
        application.job?.title,
        application.job?.company,
        application.job?.location,
        application.status,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        )
    );
  }, [applications, search]);

  const getCount = (status) =>
    applications.filter((application) =>
      String(application.status || "")
        .toLowerCase()
        .includes(status)
    ).length;

  const stats = [
    {
      label: "Total Applications",
      value: applications.length,
      icon: "▤",
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Applied",
      value: getCount("applied"),
      icon: "◷",
      color: "bg-cyan-50 text-cyan-600",
    },
    {
      label: "Shortlisted",
      value: getCount("shortlist"),
      icon: "✧",
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Selected",
      value: getCount("select"),
      icon: "✓",
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  const formatDate = (date) => {
    if (!date || isNaN(new Date(date).getTime())) {
      return "Not available";
    }

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="text-sm font-medium text-slate-500">
            Loading your applications...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F8FF] text-slate-800">

      {/* Sidebar */}
     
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
            const isActive = item.path === "/student/my-applications";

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
          <header className="mb-9">

            <p className="mb-3 text-sm font-semibold tracking-wider text-blue-600">
              STUDENT PORTAL / MY APPLICATIONS
            </p>

            <h2 className="text-4xl font-extrabold tracking-tight">
              Track Your{" "}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                Progress.
              </span>
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
              Keep track of your applications, monitor recruitment progress,
              and stay updated on your career opportunities.
            </p>

          </header>

          {/* Statistics */}
          {!error && (
            <div className="mb-9 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100/50"
                >

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-sm font-medium text-slate-400">
                        {stat.label}
                      </p>

                      <h3 className="mt-3 text-3xl font-extrabold text-slate-800">
                        {stat.value}
                      </h3>
                    </div>

                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-bold ${stat.color}`}>
                      {stat.icon}
                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Empty State */}
          {!error && applications.length === 0 && (
            <div className="rounded-3xl border border-slate-100 bg-white px-6 py-16 text-center shadow-sm">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl text-blue-600">
                ▤
              </div>

              <h3 className="text-xl font-bold text-slate-800">
                Your journey starts here!
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
                You haven't applied for any jobs yet. Explore available
                opportunities and submit your first application.
              </p>

              <button
                onClick={() => navigate("/student/jobs")}
                className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:-translate-y-0.5"
              >
                Explore Jobs →
              </button>

            </div>
          )}

          {/* Applications Section */}
          {!error && applications.length > 0 && (
            <>

              <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    Your Applications
                  </h3>

                  <p className="mt-1 text-sm text-slate-400">
                    {applications.length} application{applications.length !== 1 ? "s" : ""} submitted
                  </p>
                </div>

                {/* Search */}
                <div className="relative w-full sm:max-w-sm">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                    ⌕
                  </span>

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search company, role, status..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                  />

                </div>

              </div>

              {/* No Search Results */}
              {filteredApplications.length === 0 && (
                <div className="rounded-3xl border border-slate-100 bg-white px-6 py-14 text-center shadow-sm">

                  <h3 className="text-lg font-bold text-slate-800">
                    No matching applications
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Try a different company, role, or status.
                  </p>

                  <button
                    onClick={() => setSearch("")}
                    className="mt-5 rounded-xl bg-blue-50 px-5 py-2.5 text-sm font-semibold text-blue-600 hover:bg-blue-100"
                  >
                    Clear Search
                  </button>

                </div>
              )}

              {/* Application Cards */}
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                {filteredApplications.map((application) => (

                  <div
                    key={application._id}
                    className="group flex flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50"
                  >

                    {/* Company */}
                    <div className="mb-6 flex items-start justify-between gap-3">

                      <div>
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 text-xl font-bold text-blue-600">
                          {(application.job?.company || "J").charAt(0).toUpperCase()}
                        </div>

                        <p className="text-sm font-semibold text-blue-600">
                          {application.job?.company || "Company"}
                        </p>

                        <h3 className="mt-1 text-xl font-bold text-slate-800 transition group-hover:text-blue-600">
                          {application.job?.title || "Job Position"}
                        </h3>
                      </div>

                      <span className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-400">
                        #{String(application._id).slice(-5)}
                      </span>

                    </div>

                    {/* Job Information */}
                    <div className="space-y-4 rounded-2xl bg-slate-50/80 p-4">

                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-slate-400">Location</span>

                        <span className="text-right font-medium text-slate-700">
                          {application.job?.location || "Not specified"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-slate-400">Job Type</span>

                        <span className="text-right font-medium text-slate-700">
                          {application.job?.jobType || "Not specified"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-slate-400">Salary</span>

                        <span className="text-right font-medium text-slate-700">
                          {application.job?.salary || "Not specified"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-slate-400">Applied On</span>

                        <span className="text-right font-medium text-slate-700">
                          {formatDate(application.createdAt)}
                        </span>
                      </div>

                    </div>

                    {/* Status */}
                    <div className="mt-6">

                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                        Application Status
                      </p>

                      <span
                        className={`inline-flex rounded-full border px-4 py-2 text-xs font-semibold ${getStatusStyle(application.status)}`}
                      >
                        {application.status || "Pending"}
                      </span>

                    </div>

                    {/* Deadline */}
                    <div className="mt-5 border-t border-slate-100 pt-5">

                      <p className="text-xs font-medium text-slate-400">
                        Application Deadline
                      </p>

                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {formatDate(application.job?.deadline)}
                      </p>

                    </div>

                    {/* View Details */}
                    <button
                      onClick={() =>
                        navigate(`/applications/${application._id}`)
                      }
                      className="mt-6 w-full rounded-xl border border-blue-100 bg-blue-50 px-4 py-3.5 text-sm font-semibold text-blue-600 transition hover:border-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white"
                    >
                      View Application Details →
                    </button>

                  </div>

                ))}

              </div>

            </>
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

export default MyApplications;
