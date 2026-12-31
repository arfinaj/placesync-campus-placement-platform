
import {
  ArrowRight,
  Briefcase,
  Users,
  Building2,
  Sparkles,
  ShieldCheck,
  Target,
  GraduationCap,
  ClipboardCheck,
  Zap,
  CheckCircle2,
  BrainCircuit,
  Video,
  Rocket,
  Globe,
  Network,
  FileCheck2,
  Workflow,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  const features = [
    {
      icon: GraduationCap,
      title: "Centralised Student Profiles",
      description:
        "Bring academic records, technical skills, achievements and career information together in one digital student profile.",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Briefcase,
      title: "Smart Job Opportunities",
      description:
        "Discover relevant job openings, explore company opportunities and manage applications through one platform.",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: BrainCircuit,
      title: "AI Resume Intelligence",
      description:
        "Evaluate resumes with AI-powered ATS scoring, identify skill gaps and receive personalised improvement suggestions.",
      color: "bg-cyan-100 text-cyan-600",
    },
    {
      icon: Target,
      title: "Automated Eligibility Checks",
      description:
        "Identify eligible candidates using company requirements, academic performance, branches and placement criteria.",
      color: "bg-pink-100 text-pink-600",
    },
    {
      icon: Video,
      title: "Virtual Recruitment Management",
      description:
        "Coordinate online recruitment rounds, interview schedules and virtual hiring activities through one platform.",
      color: "bg-orange-100 text-orange-600",
    },
    {
      icon: Workflow,
      title: "Automated Recruitment Workflow",
      description:
        "Streamline hiring with organised applications, candidate shortlisting, interview coordination and digital selection updates.",
      color: "bg-green-100 text-green-600",
    },
  ];

  const stakeholders = [
    {
      icon: Users,
      title: "For Students",
      text: "Discover opportunities, showcase your potential and stay updated throughout your placement journey.",
    },
    {
      icon: Building2,
      title: "For Recruiters",
      text: "Discover suitable talent, manage candidates and streamline your virtual hiring process.",
    },
    {
      icon: ShieldCheck,
      title: "For Placement Officers",
      text: "Oversee recruitment activities, coordinate stakeholders and manage placement operations digitally.",
    },
    {
      icon: ClipboardCheck,
      title: "For Better Decisions",
      text: "Use structured student information and automated processes to make recruitment more efficient.",
    },
  ];

  const workflowSteps = [
    {
      number: "01",
      title: "Application Received",
      description: "Student submits an application",
      icon: FileCheck2,
      color: "bg-blue-50 text-blue-600",
    },
    {
      number: "02",
      title: "Candidate Shortlisted",
      description: "Recruiter reviews the application",
      icon: Target,
      color: "bg-purple-50 text-purple-600",
    },
    {
      number: "03",
      title: "Interview Scheduled",
      description: "Virtual interview details shared",
      icon: Video,
      color: "bg-cyan-50 text-cyan-600",
    },
    {
      number: "04",
      title: "Selection Updated",
      description: "Candidate receives status update",
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
  ];

  const reveal = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  return (
    <div className="overflow-hidden bg-[#F8F9FF] text-slate-800">
      {/* HERO SECTION */}
      <section className="relative flex min-h-screen items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-200/40 blur-[120px]"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-purple-200/50 blur-[120px]"
        />

        <motion.div
          initial={{ opacity: 0, rotate: -20, scale: 0.7 }}
          animate={{ opacity: 0.6, rotate: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="pointer-events-none absolute right-[12%] top-24 hidden h-16 w-16 rounded-2xl border border-blue-200/60 bg-white/40 backdrop-blur-md lg:block"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="pointer-events-none absolute bottom-24 left-[8%] hidden h-12 w-12 rounded-full border border-purple-200/70 bg-purple-100/30 lg:block"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 sm:gap-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:px-10">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div
              variants={reveal}
              transition={{ duration: 0.7 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-2 shadow-sm sm:mb-7 sm:px-4"
            >
              <Sparkles size={15} className="shrink-0 text-blue-600" />

              <span className="text-xs font-semibold text-slate-600 sm:text-sm">
                The Future of Campus Recruitment Is Digital
              </span>

              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-500" />
            </motion.div>

            <motion.p
              variants={reveal}
              transition={{ duration: 0.7 }}
              className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-blue-600 sm:mb-5 sm:text-sm sm:tracking-[0.25em]"
            >
              Welcome to PlaceSync
            </motion.p>

            <motion.h1
              variants={reveal}
              transition={{ duration: 0.8 }}
              className="text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Your Campus.
              <span className="mt-2 block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                Connected to Opportunity.
              </span>
            </motion.h1>

            <motion.p
              variants={reveal}
              transition={{ duration: 0.8 }}
              className="mt-6 max-w-xl text-base leading-7 text-slate-500 sm:mt-8 sm:text-lg sm:leading-8"
            >
              A smarter digital ecosystem for campus placements. Bring
              students, recruiters and placement officers together to
              simplify hiring, discover talent and transform recruitment
              into a seamless experience.
            </motion.p>

            <motion.div
              variants={reveal}
              transition={{ duration: 0.8 }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4"
            >
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:gap-3 sm:px-8 sm:py-4 sm:text-base"
              >
                Get Started

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <button
                onClick={() =>
                  document.getElementById("features")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600 sm:px-8 sm:py-4 sm:text-base"
              >
                Explore Features
              </button>
            </motion.div>

            <motion.div
              variants={reveal}
              transition={{ duration: 0.8 }}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-slate-500 sm:mt-8 sm:gap-x-6 sm:text-sm"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0 text-green-500" />
                AI-powered insights
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0 text-green-500" />
                Virtual recruitment
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0 text-green-500" />
                One connected platform
              </span>
            </motion.div>
          </motion.div>

          {/* PLACEMENT DASHBOARD PREVIEW */}
          <motion.div
            initial={{ opacity: 0, x: 65, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: 0.9,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-r from-blue-200/60 via-purple-200/60 to-cyan-200/60 blur-2xl" />

            <div className="relative rounded-3xl border border-white bg-white/95 p-5 shadow-[0_25px_80px_rgba(79,70,229,0.14)] backdrop-blur-xl sm:p-8">

              <div className="mb-6 flex items-center justify-between sm:mb-8">
                <div>
                  <p className="text-xs font-medium text-slate-400 sm:text-sm">
                    Your placement workspace
                  </p>

                  <h2 className="mt-1 text-xl font-extrabold text-slate-800 sm:text-2xl">
                    PlaceSync
                  </h2>
                </div>

                <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-[10px] font-bold text-green-600 sm:text-xs">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                  Connected
                </div>
              </div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="grid grid-cols-3 gap-2 sm:gap-3"
              >
                {[
                  {
                    label: "Student Profiles",
                    icon: Users,
                    color: "bg-blue-50",
                    iconColor: "text-blue-600",
                  },
                  {
                    label: "Job Listings",
                    icon: Briefcase,
                    color: "bg-purple-50",
                    iconColor: "text-purple-600",
                  },
                  {
                    label: "Virtual Interviews",
                    icon: Video,
                    color: "bg-cyan-50",
                    iconColor: "text-cyan-600",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.label}
                      variants={reveal}
                      transition={{ duration: 0.55 }}
                      whileHover={{ y: -5, scale: 1.03 }}
                      className={`rounded-2xl ${item.color} p-3 sm:p-4`}
                    >
                      <div
                        className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white sm:h-10 sm:w-10 ${item.iconColor}`}
                      >
                        <Icon size={19} />
                      </div>

                      <p className="text-[11px] font-bold leading-4 text-slate-600 sm:text-xs sm:leading-5">
                        {item.label}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>

              <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:mt-7 sm:p-5">

                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                      Recruitment Workflow
                    </h3>

                    <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                      From application to final selection
                    </p>
                  </div>

                  <Workflow className="text-blue-600" size={21} />
                </div>

                <div className="space-y-4">
                  {workflowSteps.map((step, index) => {
                    const Icon = step.icon;

                    return (
                      <motion.div
                        key={step.number}
                        initial={{ opacity: 0, x: -18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.9 + index * 0.16,
                          duration: 0.5,
                        }}
                        className="relative flex items-center gap-3"
                      >
                        {index !== workflowSteps.length - 1 && (
                          <div className="absolute left-5 top-12 h-7 w-px bg-slate-200" />
                        )}

                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${step.color}`}
                        >
                          <Icon size={18} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-slate-700 sm:text-sm">
                            {step.title}
                          </p>

                          <p className="mt-0.5 text-[10px] text-slate-400 sm:text-xs">
                            {step.description}
                          </p>
                        </div>

                        <span className="text-[10px] font-bold text-slate-300 sm:text-xs">
                          {step.number}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.6 }}
                className="mt-5 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-3.5 text-white sm:gap-4 sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 sm:h-11 sm:w-11">
                  <Sparkles size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold sm:text-base">
                    AI Resume Intelligence
                  </p>

                  <p className="mt-1 text-[10px] text-blue-100 sm:text-xs">
                    Discover potential. Match the right talent.
                  </p>
                </div>

                <ArrowRight className="ml-auto shrink-0" size={19} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 25, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: 1.8, duration: 0.6 }}
                whileHover={{ scale: 1.04 }}
                className="absolute -right-5 top-32 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl sm:flex"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <CheckCircle2 size={21} />
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Application Updated
                  </p>

                  <p className="text-[10px] text-slate-400">
                    Status updated successfully
                  </p>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        className="relative scroll-mt-10 bg-white px-5 py-16 sm:px-6 sm:py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={reveal}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-xs font-semibold text-purple-600 sm:text-sm">
              <Zap size={15} />
              Everything. Connected.
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
              Recruitment, Reimagined.
              <span className="mt-2 block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                From Start to Selection.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500 sm:mt-6 sm:text-lg sm:leading-8">
              Every stage of campus hiring deserves a smarter approach.
              PlaceSync brings recruitment, student management and
              placement operations into one seamless digital experience.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3"
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  variants={reveal}
                  transition={{ duration: 0.55 }}
                  whileHover={{
                    y: -9,
                    transition: { duration: 0.25 },
                  }}
                  className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-[#FAFBFF] p-6 shadow-sm transition-all duration-300 hover:border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-100/50 sm:p-8"
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-100/0 transition-all duration-500 group-hover:bg-blue-100/70" />

                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.1 }}
                    className={`relative mb-5 flex h-12 w-12 items-center justify-center rounded-2xl sm:mb-6 sm:h-14 sm:w-14 ${feature.color}`}
                  >
                    <Icon size={25} />
                  </motion.div>

                  <h3 className="relative text-lg font-bold text-slate-800 transition-colors group-hover:text-blue-600 sm:text-xl">
                    {feature.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-6 text-slate-500 sm:mt-4 sm:text-base sm:leading-7">
                    {feature.description}
                  </p>

                  <div className="relative mt-5 flex items-center gap-2 text-xs font-semibold text-blue-600 sm:mt-6 sm:text-sm">
                    Built for smarter hiring

                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-2"
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* STAKEHOLDERS SECTION */}
      <section className="relative overflow-hidden bg-[#F5F7FF] px-5 py-16 sm:px-6 sm:py-24 lg:px-10">

        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-purple-200/30 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
              One connected ecosystem
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-slate-800 sm:text-4xl lg:text-5xl">
              Three Stakeholders.
              <span className="mt-2 block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                One Powerful Platform.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-500 sm:mt-6 sm:text-lg sm:leading-8">
              No disconnected workflows. No scattered information.
              PlaceSync creates a shared digital environment where
              students, recruiters and placement officers work together
              throughout the hiring journey.
            </p>

            <Link
              to="/register"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:shadow-xl sm:mt-8 sm:px-7 sm:py-4 sm:text-base"
            >
              Become a Part of PlaceSync
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid gap-4 sm:grid-cols-2 sm:gap-5"
          >
            {stakeholders.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={reveal}
                  transition={{ duration: 0.55 }}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-white bg-white p-5 shadow-sm transition-shadow hover:shadow-xl hover:shadow-blue-100/50 sm:p-6"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:h-11 sm:w-11">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CONNECTED ECOSYSTEM SECTION */}
      <section className="bg-white px-5 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center sm:mb-14"
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
              A smarter way forward
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
              Everything Works Better
              <span className="mt-2 block bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
                When It's Connected.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid gap-5 md:grid-cols-3 sm:gap-6"
          >
            {[
              {
                icon: Network,
                title: "Connected Workflows",
                text: "Bring every stakeholder and recruitment activity into one organised digital environment.",
              },
              {
                icon: Globe,
                title: "Virtual First",
                text: "Support modern online recruitment with accessible digital processes and coordinated hiring activities.",
              },
              {
                icon: Rocket,
                title: "Built for Growth",
                text: "Create a scalable placement ecosystem that evolves with students, institutions and recruiters.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={reveal}
                  transition={{ duration: 0.55 }}
                  whileHover={{ y: -7 }}
                  className="rounded-3xl border border-slate-100 bg-[#FAFBFF] p-6 text-center transition-shadow hover:shadow-xl hover:shadow-indigo-100/50 sm:p-8"
                >
                  <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 text-blue-600 sm:h-14 sm:w-14">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-800 sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="px-5 py-16 sm:px-6 sm:py-20 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-12 text-center shadow-2xl shadow-indigo-200 sm:rounded-[32px] sm:px-16 sm:py-16"
        >

          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: [0.1, 0.25, 0.1], scale: [1, 1.15, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 4, repeat: Infinity }}
            className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.2, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-cyan-300 blur-3xl"
          />

          <div className="relative z-10">

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 180, damping: 12 }}
            >
              <Sparkles className="mx-auto mb-5 text-cyan-200 sm:mb-6" size={34} />
            </motion.div>

            <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              The Future of Placements Starts Here.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:mt-5 sm:text-lg sm:leading-8">
              Connect with opportunities, discover talent and experience
              a smarter approach to campus recruitment with PlaceSync.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-9 sm:gap-4">

              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50 sm:gap-3 sm:px-8 sm:py-4 sm:text-base"
              >
                Get Started

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/login"
                className="rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:px-8 sm:py-4 sm:text-base"
              >
                Login
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-5 py-7 sm:px-6 sm:py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              <Briefcase size={18} />
            </div>

            <span className="text-lg font-extrabold text-slate-800">
              PlaceSync
            </span>
          </div>

          <p className="text-center text-xs text-slate-400 sm:text-sm">
            Connecting talent with opportunity. © {new Date().getFullYear()} PlaceSync.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Hero;
