
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  Sparkles,
  UserRound,
  Building2,
  GraduationCap,
  Mail,
  Phone,
  Globe,
  ArrowLeft,
  Save,
  CheckCircle2,
  Pencil,
} from "lucide-react";
import API_URL from "../../config/api";
function EditRecruiterProfile() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    company: "",
    website: "",
    college: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
       const response = await fetch(`${API_URL}/api/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        setFormData({
          name: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
          designation: data.user.designation || "",
          company: data.user.company || "",
          website: data.user.website || "",
          college: data.user.college || "",
        });
      } catch (err) {
        setError(err.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNavigation = (path) => {
    setIsSidebarOpen(false);
    navigate(path);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/api/auth/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update profile");
      }

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...user,
          ...data.user,
        })
      );

      setSuccess("Your profile has been updated successfully.");

      setTimeout(() => {
        navigate("/recruiter/my");
      }, 1000);
    } catch (err) {
      setError(err.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const navItems = [
    { name: "Dashboard", icon: "⌂", path: "/recruiter/dashboard" },
    { name: "My Jobs", icon: "▤", path: "/recruiter/my-jobs" },
    { name: "Post Jobs", icon: "＋", path: "/recruiter/createjob" },
    { name: "Interviews", icon: "◷", path: "/recruiter/interviews" },
    { name: "Profile", icon: "◉", path: "/recruiter/my" },
  ];

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 sm:rounded-xl sm:py-3 sm:pl-11 sm:pr-4 sm:text-sm";

  const fields = [
    {
      title: "Personal Information",
      description: "Your basic contact and account details.",
      icon: <UserRound size={19} />,
      items: [
        {
          name: "name",
          label: "Full Name",
          placeholder: "Enter your full name",
          icon: <UserRound size={16} />,
        },
        {
          name: "email",
          label: "Email Address",
          placeholder: "Enter your email",
          icon: <Mail size={16} />,
          type: "email",
        },
        {
          name: "phone",
          label: "Phone Number",
          placeholder: "Enter your phone number",
          icon: <Phone size={16} />,
        },
      ],
    },
    {
      title: "Company Information",
      description: "Tell students about your organisation and position.",
      icon: <Building2 size={19} />,
      items: [
        {
          name: "company",
          label: "Company Name",
          placeholder: "Enter company name",
          icon: <Building2 size={16} />,
        },
        {
          name: "designation",
          label: "Your Designation",
          placeholder: "e.g. HR Manager",
          icon: <BriefcaseBusiness size={16} />,
        },
        {
          name: "website",
          label: "Company Website",
          placeholder: "https://www.example.com",
          icon: <Globe size={16} />,
        },
      ],
    },
    {
      title: "Institution Information",
      description: "Your associated institution details.",
      icon: <GraduationCap size={20} />,
      items: [
        {
          name: "college",
          label: "Institution / College",
          placeholder: "Enter institution name",
          icon: <GraduationCap size={16} />,
        },
      ],
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F6F8FF] text-[#17233D]">
      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-[54px] items-center justify-between border-b border-[#E9EDF7] bg-white/95 px-3 shadow-sm backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white">
            <BriefcaseBusiness size={17} />
          </div>

          <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
            Place
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </h1>
        </div>

        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600"
          aria-label="Toggle menu"
        >
          {isSidebarOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </header>

      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Recruiter Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[190px] flex-col overflow-hidden border-r border-[#E9EDF7] bg-white px-2.5 py-2 shadow-[4px_0_25px_rgba(31,54,100,0.08)] transition-transform duration-300 ease-in-out min-[380px]:w-[205px] sm:w-64 sm:px-5 sm:py-4 md:z-30 md:translate-x-0 md:shadow-[4px_0_25px_rgba(31,54,100,0.03)] ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Branding */}
        <div className="mb-5 shrink-0 px-1 sm:mb-9 sm:px-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-100 sm:h-10 sm:w-10 sm:rounded-xl">
              <BriefcaseBusiness size={18} />
            </div>

            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Place
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Sync
              </span>
            </h1>
          </div>

          <div className="mt-2 flex items-center gap-1.5 sm:mt-3 sm:gap-2">
            <span className="rounded-md border border-purple-100 bg-purple-50 px-2 py-0.5 text-[8px] font-black tracking-[0.12em] text-purple-700 sm:px-2.5 sm:py-1 sm:text-[9px]">
              RECRUITER
            </span>

            <span className="text-[9px] font-medium text-slate-400 sm:text-[10px]">
              Hiring workspace
            </span>
          </div>
        </div>

        {/* Navigation Label */}
        <div className="mb-2 shrink-0 px-1 sm:mb-3 sm:px-2">
          <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-slate-400 sm:text-[10px] sm:tracking-[0.2em]">
            Workspace
          </p>
        </div>

        {/* Navigation */}
        <nav className="shrink-0 space-y-1 sm:space-y-2">
          {navItems.map((item) => {
            const isActive = item.path === location.pathname;

            return (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.path)}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] transition sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm ${
                  isActive
                    ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm"
                    : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <span className="w-4 text-center text-sm sm:w-5 sm:text-lg">
                  {item.icon}
                </span>

                <span className="truncate">{item.name}</span>

                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500 sm:h-2 sm:w-2" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto shrink-0 pt-2">
          <div className="rounded-xl border border-purple-100 bg-gradient-to-br from-blue-50 to-purple-50 p-2.5 sm:rounded-2xl sm:p-4">
            <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-white text-purple-600 shadow-sm sm:mb-3 sm:h-9 sm:w-9 sm:rounded-xl">
              <Sparkles size={15} />
            </div>

            <p className="text-[10px] font-bold leading-tight text-[#263858] sm:text-sm">
              Build your dream team
            </p>

            <p className="mt-1 text-[9px] leading-3.5 text-slate-500 sm:mt-2 sm:text-xs sm:leading-5">
              Discover talent and connect with future professionals.
            </p>

            <div className="mt-2 border-t border-purple-100 pt-2 sm:mt-4 sm:pt-3">
              <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400 sm:text-[9px]">
                Your Institution
              </p>

              <p className="mt-0.5 truncate text-[10px] font-semibold text-slate-700 sm:text-sm">
                {formData.college || user?.college || "Your Institution"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-2 flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-500 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 sm:mt-3 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-xs"
          >
            <LogOut size={15} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="relative z-10 min-h-screen px-3 py-5 sm:px-6 sm:py-7 md:ml-64 lg:px-10 lg:py-9">
        <div className="mx-auto max-w-5xl">
          {/* Back Button */}
          <button
            onClick={() => navigate("/recruiter/my")}
            className="mb-5 flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-indigo-600 sm:mb-7 sm:text-sm"
          >
            <ArrowLeft size={16} />
            Back to profile
          </button>

          {/* Page Heading */}
          <div className="mb-6 sm:mb-9">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-[10px] font-semibold text-indigo-600 shadow-sm sm:mb-3 sm:text-xs">
              <Pencil size={13} />
              Account settings
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
              Edit your{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                profile.
              </span>
            </h1>

            <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-6 md:text-base">
              Keep your professional information up to date so students and
              institutions can connect with you.
            </p>
          </div>

          {/* Loading */}
          {loading && (
            <div className="rounded-xl border border-[#E8EDF7] bg-white p-8 text-center shadow-sm sm:rounded-2xl sm:p-12">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600 sm:h-10 sm:w-10" />

              <p className="mt-4 text-xs font-medium text-slate-500 sm:mt-5 sm:text-sm">
                Loading your profile...
              </p>
            </div>
          )}

          {/* Error and Success Messages */}
          {!loading && (
            <>
              {error && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-600 sm:mb-6 sm:px-5 sm:py-4 sm:text-sm">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700 sm:mb-6 sm:items-center sm:px-5 sm:py-4 sm:text-sm">
                  <CheckCircle2 size={18} className="shrink-0" />
                  {success}
                </div>
              )}
            </>
          )}

          {/* Profile Form */}
          {!loading && (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {fields.map((section) => (
                <section
                  key={section.title}
                  className="overflow-hidden rounded-xl border border-[#E8EDF7] bg-white shadow-sm sm:rounded-2xl"
                >
                  {/* Section Header */}
                  <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-4 sm:gap-4 sm:px-7 sm:py-6">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 text-indigo-600 sm:h-11 sm:w-11 sm:rounded-xl">
                      {section.icon}
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-slate-800 sm:text-lg">
                        {section.title}
                      </h2>

                      <p className="mt-0.5 text-[10px] text-slate-400 sm:mt-1 sm:text-xs">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  {/* Section Fields */}
                  <div className="grid gap-4 px-4 py-5 sm:grid-cols-2 sm:gap-6 sm:px-7 sm:py-7">
                    {section.items.map((field) => (
                      <div key={field.name} className="min-w-0 space-y-1.5 sm:space-y-2">
                        <label
                          htmlFor={field.name}
                          className="text-[10px] font-bold text-slate-600 sm:text-xs"
                        >
                          {field.label}
                        </label>

                        <div className="relative">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 sm:left-4">
                            {field.icon}
                          </span>

                          <input
                            id={field.name}
                            type={field.type || "text"}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            className={inputClass}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              {/* Form Actions */}
              <div className="flex flex-col-reverse justify-end gap-2.5 pb-5 pt-1 sm:flex-row sm:gap-3 sm:pb-8 sm:pt-2">
                <button
                  type="button"
                  onClick={() => navigate("/recruiter/my")}
                  className="w-full rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 sm:w-auto sm:rounded-xl sm:px-6 sm:py-3 sm:text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-100 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:rounded-xl sm:px-7 sm:py-3 sm:text-sm"
                >
                  <Save size={16} />
                  {saving ? "Saving changes..." : "Save Changes"}
                </button>
              </div>
            </form>
          )}

          {/* Footer */}
          <footer className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-4 text-[10px] text-slate-400 sm:mt-8 sm:flex-row sm:pt-6 sm:text-xs">
            <p>© PlaceSync · Recruiter Workspace</p>
            <p className="font-medium">Connecting talent with opportunity</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default EditRecruiterProfile;
