
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  GraduationCap,
  BriefcaseBusiness,
  Users,
  CheckCircle2,
  Building2,
  User,
  Mail,
  Lock,
  ArrowRight
} from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Student",
    college: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const colleges = [
    "Lords Institute of Engineering & Technology",
    "Malla Reddy Engineering College",
    "CMR College of Engineering & Technology",
    "Vardhaman College of Engineering",
    "Gokaraju Rangaraju Institute of Engineering and Technology",
    "Muffakham Jah College of Engineering and Technology",
    "Vasavi College of Engineering",
    "Chaitanya Bharathi Institute of Technology",
    "JNTU Hyderabad",
    "Other"
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRoleChange = (role) => {
    setFormData({
      ...formData,
      role
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (!formData.college) {
      setError("Please select your college.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: formData.fullName,
            email: formData.email,
            password: formData.password,
            role: formData.role,
            college: formData.college
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      if (!data.token || !data.user) {
        throw new Error("Registration response is missing account details.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (formData.role === "Student") {
        navigate("/student/dashboard");
      } else if (formData.role === "Recruiter") {
        navigate("/recruiter/dashboard");
      } else if (formData.role === "TPO") {
        navigate("/tpo/dashboard");
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    {
      value: "Student",
      title: "Student",
      description: "Explore jobs and grow your career",
      icon: GraduationCap,
      color: "blue"
    },
    {
      value: "Recruiter",
      title: "Recruiter",
      description: "Find and hire talented candidates",
      icon: BriefcaseBusiness,
      color: "purple"
    },
    {
      value: "TPO",
      title: "Placement Coordinator",
      description: "Manage campus placement activities",
      icon: Users,
      color: "cyan"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f7f8ff] flex items-center justify-center px-5 py-12 relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-[110px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-[110px]" />

      <div className="relative z-10 w-full max-w-7xl grid lg:grid-cols-2 gap-12 items-center">

        {/* Left section */}
        <div className="hidden lg:flex flex-col justify-center px-8">

          <div className="inline-flex items-center gap-2 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-200">
              <GraduationCap className="text-white" size={27} />
            </div>

            <span className="text-3xl font-extrabold tracking-tight text-gray-900">
              Place<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500">Sync</span>
            </span>
          </div>

          <p className="text-sm font-bold tracking-[0.2em] text-blue-600 uppercase mb-5">
            Your career journey starts here
          </p>

          <h1 className="text-5xl xl:text-6xl font-extrabold leading-tight text-gray-900">
            Connect.
            <br />
            Discover.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500">
              Get Placed.
            </span>
          </h1>

          <p className="text-gray-500 text-lg leading-8 mt-7 max-w-lg">
            One platform bringing students, recruiters and placement
            coordinators together to make campus placements smarter.
          </p>

          <div className="mt-12 space-y-5">

            {[
              "Discover opportunities that match your skills",
              "Connect students with leading recruiters",
              "Simplify and manage campus placements"
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <CheckCircle2 size={18} className="text-blue-600" />
                </div>
                <span className="text-gray-600 font-medium">{item}</span>
              </div>
            ))}

          </div>

          <div className="mt-14 p-6 rounded-3xl bg-white/80 border border-white shadow-xl shadow-blue-100/50 max-w-md">
            <p className="text-gray-700 font-semibold text-lg">
              "Your next opportunity begins with one step."
            </p>
            <p className="text-sm text-gray-400 mt-2">
              Welcome to a smarter placement experience.
            </p>
          </div>

        </div>

        {/* Right section - Registration form */}
        <div className="w-full max-w-xl mx-auto">

          <div className="bg-white rounded-[32px] shadow-2xl shadow-indigo-100/70 border border-gray-100 p-7 sm:p-10">

            {/* Mobile logo */}
            <div className="lg:hidden flex justify-center items-center gap-2 mb-8">
              <GraduationCap className="text-blue-600" size={30} />
              <span className="text-2xl font-extrabold text-gray-900">
                Place<span className="text-blue-600">Sync</span>
              </span>
            </div>

            <div className="mb-8">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-3">
                Create your account
              </p>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                Get started today
              </h2>

              <p className="text-gray-500 mt-3">
                Join PlaceSync and be part of a smarter placement ecosystem.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Full name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 outline-none transition focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 outline-none transition focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                  />
                </div>
              </div>

              {/* College dropdown */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your College
                </label>

                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={19} />

                  <select
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-700 outline-none transition focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-50 appearance-none cursor-pointer"
                  >
                    <option value="">Select your college</option>

                    {colleges.map((college) => (
                      <option key={college} value={college}>
                        {college}
                      </option>
                    ))}
                  </select>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  Select the institution associated with your account.
                </p>
              </div>

              {/* Role selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  I am registering as
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                  {roles.map((role) => {
                    const Icon = role.icon;
                    const selected = formData.role === role.value;

                    return (
                      <button
                        type="button"
                        key={role.value}
                        onClick={() => handleRoleChange(role.value)}
                        className={`relative text-left p-4 rounded-2xl border-2 transition-all duration-200 ${
                          selected
                            ? "border-blue-500 bg-blue-50 shadow-md shadow-blue-100"
                            : "border-gray-100 bg-gray-50 hover:border-blue-200 hover:bg-blue-50/50"
                        }`}
                      >
                        {selected && (
                          <CheckCircle2
                            size={17}
                            className="absolute top-3 right-3 text-blue-600"
                          />
                        )}

                        <Icon
                          size={25}
                          className={selected ? "text-blue-600" : "text-gray-400"}
                        />

                        <p className={`font-bold text-sm mt-3 ${
                          selected ? "text-blue-700" : "text-gray-800"
                        }`}>
                          {role.title}
                        </p>

                        <p className="text-xs text-gray-500 mt-1 leading-5">
                          {role.description}
                        </p>
                      </button>
                    );
                  })}

                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    minLength={6}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 outline-none transition focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                  />
                </div>
              </div>

              {/* Confirm password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter your password"
                    required
                    minLength={6}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 outline-none transition focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                  />
                </div>
              </div>

              {/* Error message */}
              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium">
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl text-white font-bold text-base bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && <ArrowRight size={19} />}
              </button>

            </form>

            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <p className="text-gray-500 text-sm">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-blue-600 hover:text-purple-600 transition"
                >
                  Sign in
                </Link>
              </p>
            </div>

          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            © 2026 PlaceSync. All rights reserved.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Register;
