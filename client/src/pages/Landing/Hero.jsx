
import {
  ArrowRight,
  Briefcase,
  Users,
  Building2,
  Sparkles,
  FileText,
  ShieldCheck,
  BarChart3,
  Target,
  GraduationCap,
  ClipboardCheck,
  Zap,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  const features = [
    {
      icon: GraduationCap,
      title: "Student Management",
      description:
        "Manage student profiles, academic details, skills and placement readiness from one centralised platform.",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Briefcase,
      title: "Smart Job Opportunities",
      description:
        "Discover job openings, explore company opportunities and keep track of applications effortlessly.",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: Sparkles,
      title: "AI Resume Analysis",
      description:
        "Analyse resumes with AI-powered ATS scoring, identify skill gaps and receive actionable suggestions.",
      color: "bg-cyan-100 text-cyan-600",
    },
    {
      icon: Target,
      title: "Smart Eligibility Filtering",
      description:
        "Automatically identify eligible students based on CGPA, branch and company-specific requirements.",
      color: "bg-pink-100 text-pink-600",
    },
    {
      icon: Building2,
      title: "Recruiter Management",
      description:
        "Give recruiters a dedicated platform to manage job postings and connect with suitable candidates.",
      color: "bg-orange-100 text-orange-600",
    },
    {
      icon: BarChart3,
      title: "Placement Analytics",
      description:
        "Monitor applications, placement progress and recruitment activities through organised dashboards.",
      color: "bg-green-100 text-green-600",
    },
  ];

  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="overflow-hidden bg-[#F8F9FF] text-slate-800">

      {/* HERO SECTION */}

      <section className="relative flex min-h-screen items-center">

        {/* Background Decorations */}

        <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-200/40 blur-[120px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-purple-200/50 blur-[120px]" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10">

          {/* LEFT CONTENT */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
              <Sparkles size={16} className="text-blue-600" />
              <span className="text-sm font-semibold text-slate-600">
                Smarter Campus Placement Management
              </span>
            </div>

            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
              Welcome to PlaceSync
            </p>

            <h1 className="text-5xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl xl:text-7xl">
              Transform Your

              <span className="mt-2 block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                Campus Placements.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-500">
              One intelligent platform connecting students, recruiters
              and placement officers. Simplify recruitment, analyse
              resumes with AI and make every placement decision smarter.
            </p>

            {/* ACTION BUTTONS */}

            <div className="mt-10 flex flex-wrap items-center gap-4">

              <Link
                to="/register"
                className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Get Started
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/login"
                className="rounded-xl border border-slate-200 bg-white px-8 py-4 font-semibold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600"
              >
                Login
              </Link>

            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-500" />
                AI-powered insights
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-500" />
                Centralised platform
              </span>
            </div>
          </motion.div>

          {/* RIGHT DASHBOARD PREVIEW */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xl"
          >

            {/* Decorative Glow */}

            <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-r from-blue-200/60 via-purple-200/60 to-cyan-200/60 blur-2xl" />

            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-3xl border border-white bg-white/90 p-6 shadow-[0_25px_80px_rgba(79,70,229,0.12)] backdrop-blur-xl sm:p-8"
            >

              {/* Dashboard Header */}

              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    Your placement workspace
                  </p>

                  <h2 className="mt-1 text-2xl font-extrabold text-slate-800">
                    PlaceSync
                  </h2>
                </div>

                <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-bold text-green-600">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                  Connected
                </div>
              </div>

              {/* Dashboard Stats */}

              <div className="grid grid-cols-3 gap-3">

                <div className="rounded-2xl bg-blue-50 p-4">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                    <Users size={19} />
                  </div>

                  <p className="text-xs font-medium text-slate-500">
                    Students
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold text-slate-800">
                    2450+
                  </h3>
                </div>

                <div className="rounded-2xl bg-purple-50 p-4">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                    <Building2 size={19} />
                  </div>

                  <p className="text-xs font-medium text-slate-500">
                    Companies
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold text-slate-800">
                    180+
                  </h3>
                </div>

                <div className="rounded-2xl bg-cyan-50 p-4">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600">
                    <Briefcase size={19} />
                  </div>

                  <p className="text-xs font-medium text-slate-500">
                    Drives
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold text-slate-800">
                    42
                  </h3>
                </div>

              </div>

              {/* Placement Progress */}

              <div className="mt-7 rounded-2xl border border-slate-100 bg-slate-50 p-5">

                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-800">
                      Placement Overview
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Sample dashboard preview
                    </p>
                  </div>

                  <TrendingUp className="text-blue-600" size={22} />
                </div>

                <div className="mb-6">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-slate-600">
                      Overall Progress
                    </span>
                    <span className="font-bold text-blue-600">72%</span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "72%" }}
                      transition={{ duration: 1.3, delay: 0.7 }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400"
                    />
                  </div>
                </div>

                <div className="space-y-5">

                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-slate-500">
                        Eligible Students
                      </span>
                      <span className="font-semibold text-slate-700">
                        1850
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full w-[80%] rounded-full bg-blue-500" />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-slate-500">
                        Applications
                      </span>
                      <span className="font-semibold text-slate-700">
                        1325
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full w-[65%] rounded-full bg-cyan-500" />
                    </div>
                  </div>

                </div>
              </div>

              {/* AI Feature Highlight */}

              <div className="mt-5 flex items-center gap-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20">
                  <Sparkles size={22} />
                </div>

                <div>
                  <p className="font-bold">
                    AI Resume Intelligence
                  </p>
                  <p className="mt-1 text-xs text-blue-100">
                    Smarter resumes. Better opportunities.
                  </p>
                </div>

                <ArrowRight className="ml-auto shrink-0" size={20} />
              </div>

            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* FEATURES SECTION */}

      <section
        id="features"
        className="relative scroll-mt-10 bg-white px-6 py-24 lg:px-10"
      >

        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-600">
              <Zap size={16} />
              Everything in one place
            </div>

            <h2 className="text-4xl font-extrabold tracking-tight text-slate-800 sm:text-5xl">
              Everything You Need for

              <span className="mt-2 block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                Smarter Placements
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-500">
              From student registration to final placement tracking,
              PlaceSync brings every part of the campus recruitment
              journey together.
            </p>
          </motion.div>

          {/* Feature Cards */}

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -7 }}
                  className="group rounded-3xl border border-slate-100 bg-[#FAFBFF] p-8 shadow-sm transition-all duration-300 hover:border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-100/50"
                >

                  <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color}`}>
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 transition-colors group-hover:text-blue-600">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-500">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue-600">
                    Built for better placements
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* HOW IT HELPS SECTION */}

      <section className="bg-[#F5F7FF] px-6 py-24 lg:px-10">

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              One connected ecosystem
            </p>

            <h2 className="text-4xl font-extrabold leading-tight text-slate-800 sm:text-5xl">
              Bringing Every Placement Stakeholder Together.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-500">
              PlaceSync simplifies communication and coordination
              between students, recruiters and placement officers
              through a unified digital experience.
            </p>

            <Link
              to="/signup"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1"
            >
              Join PlaceSync
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {[
              {
                icon: Users,
                title: "For Students",
                text: "Explore opportunities and track your placement journey.",
              },
              {
                icon: Building2,
                title: "For Recruiters",
                text: "Find suitable candidates and manage recruitment.",
              },
              {
                icon: ShieldCheck,
                title: "For Placement Officers",
                text: "Coordinate placement activities from one dashboard.",
              },
              {
                icon: ClipboardCheck,
                title: "For Better Decisions",
                text: "Use organised data and AI insights to work smarter.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-white bg-white p-6 shadow-sm"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={23} />
                  </div>

                  <h3 className="font-bold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="px-6 py-20 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-16 text-center shadow-2xl shadow-indigo-200 sm:px-16">

          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

          <div className="relative z-10">
            <Sparkles className="mx-auto mb-6 text-cyan-200" size={34} />

            <h2 className="text-3xl font-extrabold text-white sm:text-5xl">
              Ready to Transform Your Placement Journey?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
              Step into a smarter, more connected campus placement
              experience with PlaceSync.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <Link
                to="/signup"
                className="inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Get Started
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/login"
                className="rounded-xl border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Login
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-slate-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              <Briefcase size={18} />
            </div>

            <span className="text-lg font-extrabold text-slate-800">
              PlaceSync
            </span>
          </div>

          <p className="text-center text-sm text-slate-400">
            Connecting talent with opportunity. © {new Date().getFullYear()} PlaceSync.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default Hero;
