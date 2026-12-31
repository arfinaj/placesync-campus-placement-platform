
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Users,
  Target,
  FileSearch,
  Workflow,
  CalendarDays,
  Video,
  ClipboardCheck,
  BrainCircuit,
  CheckCircle2,
  Sparkles,
  Layers3,
  Network,
  GraduationCap,
  ChartNoAxesCombined,
  Clock3,
  BadgeCheck,
} from "lucide-react";
import Navbar from "../../layouts/Navbar";

function Companies() {
  const capabilities = [
    {
      icon: BriefcaseBusiness,
      number: "01",
      title: "Define the opportunity",
      description:
        "Create structured job listings with clear role descriptions, qualifications, academic requirements and application details.",
      points: [
        "Detailed job descriptions",
        "Custom eligibility requirements",
        "Centralised job management",
      ],
    },
    {
      icon: Target,
      number: "02",
      title: "Focus on relevant talent",
      description:
        "Review applications with the information that matters. Access candidate details and evaluate applicants against the requirements of the role.",
      points: [
        "Structured applicant information",
        "Academic and skill visibility",
        "More organised candidate review",
      ],
    },
    {
      icon: Users,
      number: "03",
      title: "Manage the candidate journey",
      description:
        "Keep applicants organised as they move through the recruitment process, with a dedicated space to review and manage applications.",
      points: [
        "Applicant management",
        "Candidate status updates",
        "Centralised recruitment records",
      ],
    },
    {
      icon: CalendarDays,
      number: "04",
      title: "Coordinate interviews",
      description:
        "Organise interview schedules and manage candidate interview details through a connected recruitment workspace.",
      points: [
        "Interview scheduling",
        "Candidate-specific interview details",
        "Organised interview records",
      ],
    },
  ];

  const advantages = [
    {
      icon: Layers3,
      title: "One Connected Workspace",
      description:
        "Bring job listings, applicants and interview activities together instead of managing information across disconnected tools.",
    },
    {
      icon: BrainCircuit,
      title: "Better Candidate Insights",
      description:
        "Use structured student profiles and resume intelligence to gain a clearer understanding of candidate qualifications.",
    },
    {
      icon: Workflow,
      title: "A Structured Hiring Journey",
      description:
        "Keep recruitment stages organised from the initial job listing through candidate review and interview coordination.",
    },
    {
      icon: Clock3,
      title: "Less Administrative Friction",
      description:
        "Reduce repetitive coordination and information handling through a more organised digital recruitment process.",
    },
  ];

  const hiringStages = [
    {
      icon: FileSearch,
      title: "Discover",
      description: "Review candidate profiles and submitted applications.",
    },
    {
      icon: Target,
      title: "Evaluate",
      description: "Assess applicants against the role requirements.",
    },
    {
      icon: Video,
      title: "Interview",
      description: "Coordinate interview schedules and candidate details.",
    },
    {
      icon: BadgeCheck,
      title: "Conclude",
      description: "Update recruitment outcomes and candidate progress.",
    },
  ];

  const reveal = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.13,
      },
    },
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#F8F9FF] text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <Navbar />
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden px-5 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:px-10 lg:pb-32 lg:pt-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="pointer-events-none absolute -left-40 top-0 h-[350px] w-[350px] rounded-full bg-blue-200/40 blur-[100px] sm:h-[500px] sm:w-[500px] sm:blur-[120px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="pointer-events-none absolute -right-40 bottom-0 h-[350px] w-[350px] rounded-full bg-purple-200/40 blur-[100px] sm:h-[500px] sm:w-[500px] sm:blur-[120px]"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-2 text-xs font-semibold text-blue-700 shadow-sm sm:px-4 sm:text-sm"
              >
                <Building2 size={16} />
                The Recruiter Experience
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="mt-6 text-[2.45rem] font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:mt-8 sm:text-5xl sm:leading-[1.13] md:text-6xl xl:text-7xl"
              >
                Hiring Starts
                <span className="mt-2 block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  With the Right Connection.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-5 max-w-xl text-base leading-7 text-slate-500 sm:mt-8 sm:text-lg sm:leading-8"
              >
                A dedicated digital workspace for campus recruitment.
                Discover talent, manage applications and coordinate
                hiring activities through a more connected approach
                to finding the right candidates.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4"
              >
                <Link
                  to="/register"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-auto sm:px-8 sm:py-4 sm:text-base"
                >
                  Explore PlaceSync
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href="#recruitment"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
                >
                  Explore the Process
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="mt-7 flex flex-col gap-3 text-sm text-slate-500 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3"
              >
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="shrink-0 text-green-500" />
                  Organised hiring
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="shrink-0 text-green-500" />
                  Candidate visibility
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="shrink-0 text-green-500" />
                  Virtual coordination
                </span>
              </motion.div>
            </div>

            {/* RECRUITER DASHBOARD PREVIEW */}
            <motion.div
              initial={{ opacity: 0, x: 65, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto w-full max-w-xl"
            >
              <div className="absolute -inset-3 rounded-[35px] bg-gradient-to-r from-blue-200/60 via-purple-200/60 to-cyan-200/60 blur-2xl sm:-inset-5" />

              <div className="relative rounded-2xl border border-white bg-white p-4 shadow-[0_25px_80px_rgba(79,70,229,0.14)] sm:rounded-3xl sm:p-8">
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-5 sm:pb-6">
                  <div>
                    <p className="text-xs text-slate-400 sm:text-sm">
                      Recruiter workspace
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-slate-800 sm:text-2xl">
                      Hiring Overview
                    </h2>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600 sm:h-12 sm:w-12 sm:rounded-2xl">
                    <Building2 size={23} />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
                  {[
                    {
                      icon: BriefcaseBusiness,
                      title: "Job Management",
                      text: "Publish and organise opportunities",
                      color: "bg-blue-50 text-blue-600",
                    },
                    {
                      icon: Users,
                      title: "Candidate Review",
                      text: "Access applicant information",
                      color: "bg-purple-50 text-purple-600",
                    },
                    {
                      icon: CalendarDays,
                      title: "Interview Planning",
                      text: "Coordinate interview activities",
                      color: "bg-cyan-50 text-cyan-600",
                    },
                    {
                      icon: ClipboardCheck,
                      title: "Application Tracking",
                      text: "Manage candidate progress",
                      color: "bg-green-50 text-green-600",
                    },
                  ].map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 + index * 0.13 }}
                        whileHover={{ y: -5 }}
                        className="rounded-xl border border-slate-100 bg-[#FAFBFF] p-3 sm:rounded-2xl sm:p-4"
                      >
                        <div
                          className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg sm:mb-4 sm:h-10 sm:w-10 sm:rounded-xl ${item.color}`}
                        >
                          <Icon size={19} />
                        </div>

                        <h3 className="text-xs font-bold leading-5 text-slate-800 sm:text-sm">
                          {item.title}
                        </h3>

                        <p className="mt-1.5 text-[11px] leading-4 text-slate-500 sm:mt-2 sm:text-xs sm:leading-5">
                          {item.text}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white sm:mt-6 sm:rounded-2xl sm:p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 sm:h-11 sm:w-11">
                      <BrainCircuit size={22} />
                    </div>

                    <div>
                      <p className="text-sm font-bold sm:text-base">
                        Talent Intelligence
                      </p>
                      <p className="mt-1 text-[11px] leading-4 text-blue-100 sm:text-xs sm:leading-5">
                        Understand candidate profiles with greater clarity.
                      </p>
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4, duration: 0.6 }}
                  className="absolute -right-3 top-24 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl sm:flex lg:-right-4 lg:top-28"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Connected workflow
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Recruitment in one workspace
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ADVANTAGES SECTION */}
        <section className="bg-white px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
              transition={{ duration: 0.7 }}
              className="mx-auto mb-10 max-w-3xl text-center sm:mb-16"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-purple-700 sm:px-4 sm:text-xs">
                <Sparkles size={15} />
                A smarter recruitment experience
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:mt-6 sm:text-4xl md:text-5xl">
                Every Stage.
                <span className="mt-2 block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Better Connected.
                </span>
              </h2>

              <p className="mt-4 text-base leading-7 text-slate-500 sm:mt-5 sm:text-lg sm:leading-8">
                A recruitment process is more than finding applicants.
                It is about making each stage easier to manage and every
                hiring interaction more structured.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
              className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
            >
              {advantages.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    variants={reveal}
                    transition={{ duration: 0.55 }}
                    whileHover={{ y: -8 }}
                    className="group rounded-2xl border border-slate-100 bg-[#FAFBFF] p-5 transition-all duration-300 hover:border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-100/40 sm:rounded-3xl sm:p-7"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600 transition duration-300 group-hover:scale-110 sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
                      <Icon size={25} />
                    </div>

                    <h3 className="text-base font-bold text-slate-800 sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500 sm:mt-3 sm:leading-7">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* RECRUITMENT PROCESS */}
        <section
          id="recruitment"
          className="scroll-mt-24 px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-blue-700 sm:px-4 sm:text-xs">
                  The hiring journey
                </span>

                <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:mt-6 sm:text-4xl md:text-5xl">
                  From Talent Discovery
                  <span className="mt-2 block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    To the Final Decision.
                  </span>
                </h2>

                <p className="mt-5 text-base leading-7 text-slate-500 sm:mt-6 sm:text-lg sm:leading-8">
                  Keep the recruitment journey structured. Review
                  applications, evaluate candidates, coordinate
                  interviews and maintain visibility over hiring
                  progress through one connected process.
                </p>

                <div className="mt-7 space-y-4 sm:mt-8">
                  {[
                    "Clearer visibility into candidate information",
                    "A dedicated workspace for hiring activities",
                    "More organised communication of recruitment progress",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-green-500"
                      />
                      <p className="text-sm font-medium leading-6 text-slate-600">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={stagger}
                className="relative"
              >
                <div className="absolute left-6 top-7 h-[calc(100%-56px)] w-px bg-gradient-to-b from-blue-300 via-purple-300 to-green-300 sm:left-7 sm:top-8 sm:h-[calc(100%-64px)]" />

                <div className="space-y-4 sm:space-y-5">
                  {hiringStages.map((stage, index) => {
                    const Icon = stage.icon;

                    return (
                      <motion.div
                        key={stage.title}
                        variants={reveal}
                        transition={{ duration: 0.55 }}
                        className="relative flex gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:gap-5 sm:rounded-2xl sm:p-5"
                      >
                        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600 sm:h-14 sm:w-14 sm:rounded-2xl">
                          <Icon size={23} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                              {stage.title}
                            </h3>

                            <span className="text-xs font-bold text-slate-300">
                              0{index + 1}
                            </span>
                          </div>

                          <p className="mt-1.5 text-xs leading-5 text-slate-500 sm:mt-2 sm:text-sm sm:leading-6">
                            {stage.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* PLACESYNC ECOSYSTEM */}
        <section className="border-y border-slate-100 bg-white px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mx-auto max-w-3xl text-center"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
                Designed for modern hiring
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:mt-5 sm:text-4xl md:text-5xl">
                Less Fragmentation.
                <span className="mt-2 block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  More Focus on Talent.
                </span>
              </h2>

              <p className="mt-5 text-base leading-7 text-slate-500 sm:mt-6 sm:text-lg sm:leading-8">
                PlaceSync creates a structured connection between
                institutional talent and recruiter workflows,
                giving hiring teams a clearer way to manage campus
                recruitment.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3"
            >
              {[
                {
                  icon: GraduationCap,
                  title: "Institutional Talent",
                  description:
                    "Access structured student profiles and academic information.",
                },
                {
                  icon: Network,
                  title: "Connected Coordination",
                  description:
                    "Work within a placement ecosystem that connects recruiters and placement teams.",
                },
                {
                  icon: ChartNoAxesCombined,
                  title: "Informed Hiring",
                  description:
                    "Use organised candidate and recruitment information to support hiring decisions.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -6 }}
                    className="rounded-2xl bg-[#F8F9FF] p-6 text-center transition hover:shadow-xl hover:shadow-indigo-100/40 sm:rounded-3xl sm:p-8"
                  >
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm sm:mb-5 sm:h-14 sm:w-14 sm:rounded-2xl">
                      <Icon size={25} />
                    </div>

                    <h3 className="text-base font-bold text-slate-800 sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500 sm:mt-3 sm:leading-7">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-12 text-center shadow-2xl shadow-indigo-200 sm:rounded-[32px] sm:px-10 sm:py-16 md:px-16"
          >
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="relative z-10">
              <Sparkles className="mx-auto mb-5 text-cyan-200 sm:mb-6" size={34} />

              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
                A Better Way to Approach Campus Hiring.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:mt-5 sm:text-lg sm:leading-8">
                Explore a connected recruitment workspace designed
                around talent, organisation and meaningful hiring
                decisions.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to="/register"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
                >
                  Get Started
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/features"
                  className="inline-flex w-full items-center justify-center rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
                >
                  Explore Features
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-5 py-7 sm:px-6 sm:py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              <BriefcaseBusiness size={18} />
            </div>

            <span className="text-lg font-extrabold text-slate-800">
              PlaceSync
            </span>
          </Link>

          <p className="text-xs leading-5 text-slate-400 sm:text-sm">
            Connecting talent with opportunity. © {new Date().getFullYear()} PlaceSync.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Companies;
