import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/auth/me",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        setProfile(data.user);
      } catch (err) {
        setError(err.message || "Error loading profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navItems = [
    { label: "Dashboard", path: "/student/dashboard" },
    { label: "Explore Jobs", path: "/student/jobs" },
    { label: "Applications", path: "/student/my-applications" },
    { label: "Resume Intelligence", path: "/student/analyze-resume" },
    { label: "My Profile", path: "/student/me" },
  ];

  const skills = Array.isArray(profile?.skills)
    ? profile.skills
    : typeof profile?.skills === "string"
      ? profile.skills.split(",").map((s) => s.trim()).filter(Boolean)
      : [];

  const InfoCard = ({ label, value }) => (
    <div className="rounded-2xl border border-slate-100 bg-[#FAFBFF] p-5 transition hover:border-indigo-200 hover:shadow-md">
      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <p className="break-words font-semibold text-slate-800">
        {value || "Not provided"}
      </p>
    </div>
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="font-medium text-slate-500">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF] p-6">
        <div className="max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-xl">
          <h2 className="text-2xl font-bold text-slate-800">
            Unable to load profile
          </h2>
          <p className="mt-3 text-sm text-red-500">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-semibold text-white"
          >
            Try Again
          </button>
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
            const isActive = item.path === "/student/me";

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
      <main className="px-5 py-8 sm:px-8 lg:ml-64 lg:px-10">

        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-9">
            <p className="text-sm font-medium text-slate-400">
              Student Portal / My Profile
            </p>

            <h2 className="mt-2 text-4xl font-extrabold tracking-tight">
              My Profile
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 bg-clip-text text-transparent">
                .
              </span>
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Your personal space to showcase your academic and professional journey.
            </p>
          </div>

          {/* Profile Banner */}
          <section className="relative mb-8 overflow-hidden rounded-[28px] bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-8 text-white shadow-xl shadow-indigo-200 sm:p-10">

            <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

            <div className="relative flex flex-col items-center gap-6 sm:flex-row">

              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[28px] border border-white/30 bg-white/20 text-4xl font-extrabold shadow-inner">
                {profile?.name?.charAt(0)?.toUpperCase() || "S"}
              </div>

              <div className="min-w-0">
                <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-xs font-semibold">
                  ✨ Your PlaceSync Profile
                </span>

                <h3 className="mt-4 break-words text-3xl font-extrabold sm:text-4xl">
                  {profile?.name || "Student"}
                </h3>

                <p className="mt-2 break-all text-sm text-blue-100">
                  {profile?.email || "Email not provided"}
                </p>

                <span className="mt-4 inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold">
                  {profile?.role || "Student"}
                </span>
              </div>
            </div>
          </section>

          {/* Personal Information */}
          <section className="mb-7 rounded-[26px] border border-slate-100 bg-white p-7 shadow-[0_8px_35px_rgba(60,72,120,0.05)]">

            <div className="mb-7">
              <h3 className="text-xl font-bold text-slate-800">
                Personal Information
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Your basic account details
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard label="Full Name" value={profile?.name} />
              <InfoCard label="Email Address" value={profile?.email} />
              <InfoCard label="Phone Number" value={profile?.phone} />
              <InfoCard label="Account Role" value={profile?.role} />
            </div>
          </section>

          {/* Academic Information */}
          <section className="mb-7 rounded-[26px] border border-slate-100 bg-white p-7 shadow-[0_8px_35px_rgba(60,72,120,0.05)]">

            <div className="mb-7">
              <h3 className="text-xl font-bold text-slate-800">
                Academic Information
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Your educational background
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard label="College" value={profile?.college} />
              <InfoCard label="Roll Number" value={profile?.rollNumber} />
              <InfoCard label="Branch" value={profile?.branch} />
              <InfoCard label="CGPA" value={profile?.cgpa} />
              <InfoCard label="Graduation Year" value={profile?.graduationYear} />
            </div>
          </section>

          {/* Professional Information */}
          <section className="rounded-[26px] border border-slate-100 bg-white p-7 shadow-[0_8px_35px_rgba(60,72,120,0.05)]">

            <div className="mb-7">
              <h3 className="text-xl font-bold text-slate-800">
                Professional Information
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Your skills and professional presence
              </p>
            </div>

            <div className="mb-8">
              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                Technical Skills
              </p>

              <div className="flex flex-wrap gap-3">
                {skills.length > 0 ? (
                  skills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="rounded-xl border border-indigo-100 bg-gradient-to-r from-blue-50 to-violet-50 px-4 py-2.5 text-sm font-semibold text-indigo-700"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-400">
                    No skills added yet.
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl border border-slate-100 bg-[#FAFBFF] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  GitHub
                </p>

                {profile?.github ? (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 block break-all text-sm font-semibold text-indigo-600 hover:text-violet-600"
                  >
                    {profile.github}
                  </a>
                ) : (
                  <p className="mt-3 text-sm text-slate-400">Not provided</p>
                )}
              </div>

              <div className="rounded-2xl border border-slate-100 bg-[#FAFBFF] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  LinkedIn
                </p>

                {profile?.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 block break-all text-sm font-semibold text-indigo-600 hover:text-violet-600"
                  >
                    {profile.linkedin}
                  </a>
                ) : (
                  <p className="mt-3 text-sm text-slate-400">Not provided</p>
                )}
              </div>

            </div>
          </section>
          

          {/* Bottom CTA */}
          <section className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[26px] border border-indigo-100 bg-gradient-to-r from-indigo-50 via-blue-50 to-purple-50 p-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-bold text-indigo-700">
                ✨ Ready for your next opportunity?
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Explore opportunities and take your next career step.
              </p>
            </div>

            <button
              onClick={() => navigate("/student/jobs")}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1"
            >
              Explore Jobs →
            </button>
          </section>

          <footer className="py-8 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} PlaceSync. Empowering your placement journey.
          </footer>

        </div>
      </main>
    </div>
  );
}

export default MyProfile;