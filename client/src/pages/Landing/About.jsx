
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Code2,
  Network,
  Sparkles,
  Users,
  Workflow,
  Puzzle,
  ArrowRight,
} from "lucide-react";
import Navbar from "../../layouts/Navbar";

function About() {
  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  const sections = [
    {
      icon: Users,
      title: "Three connected roles",
      description:
        "Dedicated spaces for students, recruiters and placement coordinators, with access based on their responsibilities.",
    },
    {
      icon: Workflow,
      title: "One recruitment workflow",
      description:
        "Job postings, applications, eligibility review and interview coordination brought into a structured process.",
    },
    {
      icon: Network,
      title: "Centralised coordination",
      description:
        "A shared platform designed to make placement information easier to manage, access and follow.",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#F8F9FF] text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <Navbar />
      </header>

      <main>
        {/* ADMINISTRATIVE CHALLENGE */}
        <section className="relative overflow-hidden px-5 py-16 sm:px-6 sm:py-20 lg:py-24">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-200/30 blur-3xl sm:h-96 sm:w-96" />

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="relative mx-auto max-w-4xl text-center"
          >
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600 shadow-sm sm:px-4 sm:text-xs">
              <Sparkles size={14} />
              The story behind PlaceSync
            </div>

            <h1 className="mt-7 text-[2rem] font-extrabold leading-[1.2] tracking-tight text-slate-950 sm:text-4xl md:text-5xl lg:text-6xl">
              A Real Administrative
              <span className="mt-2 block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Challenge.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
  Campus placements involve multiple stakeholders, requirements and
  recruitment activities. PlaceSync was born from the idea of bringing
  these processes together through one organised platform.
</p>
          </motion.div>
        </section>

        {/* PROJECT CONTRIBUTOR */}
        <section className="border-y border-indigo-100 bg-white px-5 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
            {/* PROFILE CARD */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="relative"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600 sm:mb-6 sm:px-4 sm:text-xs">
                <Code2 size={14} />
                Project Contributor
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-indigo-100/80 bg-gradient-to-br from-white via-[#F8F9FF] to-[#EEF0FF] p-6 text-slate-800 shadow-[0_20px_50px_rgba(79,70,229,0.10)] sm:rounded-[2rem] sm:p-9">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-200/30 blur-3xl" />

                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-indigo-100 bg-gradient-to-br from-white to-indigo-50 text-indigo-600 shadow-sm sm:h-16 sm:w-16 sm:rounded-2xl">
                    <Puzzle size={30} strokeWidth={1.7} />
                  </div>

                  <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-500 sm:mt-10 sm:text-xs">
                    PlaceSync · Major Project
                  </p>

                  <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:mt-4 sm:text-5xl">
                    Arfina J<span className="text-indigo-500">.</span>
                  </h2>

                  <p className="mt-3 text-xs font-medium text-slate-500 sm:mt-4 sm:text-sm">
                    Computer Science &amp; Engineering
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ABOUT THE CONTRIBUTOR */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                The thought process behind PlaceSync.
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-500 sm:mt-6 sm:text-base sm:leading-8">
                Seeing these challenges firsthand at my college, I wanted to
                create a system that brought everyone onto the same page,
                rather than having placement activities managed in disconnected
                ways.
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                While planning the platform, I made deliberate choices about
                how each role should interact with it, what information should
                be easy to access, and how the overall experience should feel.
                I focused on keeping the interface clean, the navigation
                straightforward and the features relevant to the actual
                placement process.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ONE PLATFORM */}
        <section className="px-5 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mb-9 text-center sm:mb-12"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600 sm:text-xs">
                The PlaceSync approach
              </p>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                One Platform. Three Perspectives.
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                Each role has a dedicated space, while all placement
                activities remain part of one connected system.
              </p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
              {sections.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: index * 0.12 }}
                    className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 sm:rounded-3xl sm:p-7"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 text-indigo-600 sm:h-14 sm:w-14 sm:rounded-2xl">
                      <Icon size={24} />
                    </div>

                    <h3 className="mt-5 text-base font-extrabold text-slate-900 sm:mt-6 sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-500 sm:leading-7">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-9 text-center sm:mt-12">
              <Link
                to="/features"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 sm:w-auto"
              >
                Explore platform features
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-5 py-7 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <Link to="/" className="text-xl font-extrabold text-slate-900">
            Place
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </Link>

          <p className="text-xs leading-5 text-slate-400">
            © {new Date().getFullYear()} PlaceSync. Campus placement management.
          </p>

          <Link
            to="/"
            className="text-xs font-semibold text-slate-500 transition hover:text-indigo-600"
          >
            Back to Home
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default About;
