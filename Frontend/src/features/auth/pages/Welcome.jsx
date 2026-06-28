import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: "📄",
      title: "Resume Analysis",
      desc: "AI reads your resume and matches it instantly.",
    },
    {
      icon: "🎯",
      title: "Skill Gap Report",
      desc: "Know exactly what skills you're missing.",
    },
    {
      icon: "📅",
      title: "Prep Plan",
      desc: "Day-by-day preparation roadmap.",
    },
    {
      icon: "💬",
      title: "Practice Questions",
      desc: "Get tailored interview questions.",
    },
    {
      icon: "🎤",
      title: "Take Interview",
      desc: "Practice AI-generated interviews with real-world questions and receive instant feedback.",
    },
    {
      icon:  "👋",
      title: "Improve Learning",
      desc: "This helps students to learn about any topic in depth.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden  bg-black text-white">
      <div className="fixed -top-6 -left-10 h-125 w-125 rounded-full bg-blue-500 blur-[200px] opacity-30 pointer-events-none" />
      {/* Hero Section */}
      <main className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-8 flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-indigo-400 animate-pulse"></span>
          AI-Powered Interview Preparation
        </div>

        <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
          Land Your Dream Job
          <br />
          <span className="bg-linear-to-r from-pink-500 to-indigo-500 bg-clip-text text-transparent">
            With Confidence
          </span>
        </h1>

        <p className="mt-8 max-w-3xl text-lg text-slate-300 md:text-xl">
          Upload your resume, paste the job description, and get a personalized
          interview report with skill gap analysis, practice questions, and a
          day-by-day prep plan.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button
            onClick={() => navigate("/register")}
            className="rounded-xl bg-indigo-600 px-8 py-4 font-semibold transition duration-300 hover:bg-indigo-500"
          >
            Start for free →
          </button>

          <button
            onClick={() => navigate("/login")}
            className="rounded-xl border border-slate-700 px-8 py-4 font-semibold transition duration-300 hover:bg-slate-900"
          >
            I already have an account
          </button>
        </div>
      </main>

      {/* Features */}
      <div className="mb-7 flex justify-center">
        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-cyan-400">
          Features
        </span>
      </div>
      <section className="relative z-10 mx-auto grid grid-cols-1 max-w-7xl gap-8 px-6 pb-24 md:grid-cols-2 lg:grid-cols-3">

        {features.map((feature) => (
          <div
            key={feature.title}
            className="
        group relative overflow-hidden
        rounded-3xl
        border border-white/10
        bg-linear-to-br from-slate-900/90 to-slate-950/90
        p-6
        backdrop-blur-xl
        shadow-[0_0_30px_rgba(0,0,0,0.3)]
        transition-all duration-500
        hover:-translate-y-3
        hover:border-cyan-400/40
        hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]
      "
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
            </div>

            {/* Icon */}
            <div
              className="
          mb-5 flex h-16 w-16 items-center justify-center
          rounded-2xl
          bg-linear-to-br from-cyan-500/20 to-blue-500/20
          text-3xl
          transition-transform duration-500
          group-hover:scale-110
          group-hover:rotate-6
        "
            >
              {feature.icon}
            </div>

            {/* Title */}
            <h3 className="mb-3 text-xl font-bold text-white">
              {feature.title}
            </h3>

            {/* Description */}
            <p className="leading-relaxed text-slate-400">{feature.desc}</p>

            {/* Bottom Accent Line */}
            <div
              className="
          mt-6 h-1 w-0 rounded-full
          bg-linear-to-r from-cyan-400 to-blue-500
          transition-all duration-500
          group-hover:w-full
        "
            />
          </div>
        ))}
      </section>

      {/* Footer CTA */}
      <section className="relative z-10 px-6 py-20 text-center">
        <h2 className="mb-8 text-4xl font-bold">
          Ready to ace your next interview?
        </h2>

        <button
          onClick={() => navigate("/register")}
          className="rounded-xl bg-indigo-600 px-8 py-4 font-semibold transition duration-300 hover:bg-indigo-500"
        >
          Create free account →
        </button>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        © 2026 PrepAI · Built by Chetan Maurya
      </footer>
    </div>
  );
};

export default Home;
