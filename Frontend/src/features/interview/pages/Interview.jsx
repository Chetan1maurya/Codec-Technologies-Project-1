import React, { useState, useEffect } from "react";
import { useInterview } from "../hooks/useInterview.js";
import { useNavigate, useParams } from "react-router";

const NAV_ITEMS = [
  {
    id: "technical",
    label: "Technical Questions",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: "behavioral",
    label: "Behavioral Questions",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: "roadmap",
    label: "Road Map",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="3 11 22 2 13 21 11 13 3 11" />
      </svg>
    ),
  },
];

// ── Sub-components ────────────────────────────────────────────────────────────
const QuestionCard = ({ item, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-start gap-4 p-5 text-left"
      >
        <div className="rounded-lg bg-cyan-500 px-3 py-2 font-bold text-black">
          Q{index + 1}
        </div>

        <div className="flex-1">
          <h3 className="font-medium">
            {item.question}
          </h3>
        </div>

        <div
          className={`transition ${
            open ? "rotate-180" : ""
          }`}
        >
          ▼
        </div>
      </button>

      {open && (
        <div className="border-t border-slate-800 p-5">

          <div className="mb-5">
            <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-400">
              Intention
            </span>

            <p className="mt-3 text-slate-300">
              {item.intention}
            </p>
          </div>

          <div>
            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
              Model Answer
            </span>

            <p className="mt-3 whitespace-pre-wrap text-slate-300">
              {item.answer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const RoadMapDay = ({ day }) => (
  <div className="roadmap-day">
    <div className="roadmap-day__header">
      <span className="roadmap-day__badge">Day {day.day}</span>
      <h3 className="roadmap-day__focus">{day.focus}</h3>
    </div>
    <ul className="roadmap-day__tasks">
      {day.tasks.map((task, i) => (
        <li key={i}>
          <span className="roadmap-day__bullet" />
          {task}
        </li>
      ))}
    </ul>
  </div>
);

// ── Main Component ────────────────────────────────────────────────────────────
const Interview = () => {
  const [activeNav, setActiveNav] = useState("technical");
  const { report, getReportById, loading, getResumePdf } = useInterview();
  const { interviewId } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    }
  }, [interviewId]);

  if (loading || !report) {
    return (
      <main className="loading-screen">
        <h1>Loading your interview plan...</h1>
      </main>
    );
  }

  const scoreColor =
    report.matchScore >= 80
      ? "score--high"
      : report.matchScore >= 60
        ? "score--mid"
        : "score--low";

  return (
  <div className="min-h-screen bg-slate-950 text-white">
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">

      {/* Sidebar */}
      <aside className="w-full flex flex-col items-start border-b border-slate-800 p-6 lg:w-64 lg:border-b-0 lg:border-r">
        <h1 className="mb-8 text-2xl font-bold">
          Interview Report by <span className="text-cyan-400">AI</span>
        </h1>

        <div className="space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition
                ${
                  activeNav === item.id
                    ? "bg-cyan-500 text-black"
                    : "bg-slate-900 text-slate-300 hover:bg-slate-800"
                }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => navigate("/home")}
          className="mt-8 w-full rounded-xl bg-pink-500 px-4 py-3 font-semibold text-black hover:bg-pink-400"
        >
          ← Back Home
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8">

        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            {report.title}
          </h1>

          <p className="mt-2 text-slate-400">
            Personalized interview preparation report
          </p>
        </div>

        {/* Technical */}
        {activeNav === "technical" && (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Technical Questions
              </h2>

              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm">
                {report.technicalQuestions.length} Questions
              </span>
            </div>

            <div className="space-y-4">
              {report.technicalQuestions.map((q, i) => (
                <QuestionCard
                  key={i}
                  item={q}
                  index={i}
                />
              ))}
            </div>
          </>
        )}

        {/* Behavioral */}
        {activeNav === "behavioral" && (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Behavioral Questions
              </h2>

              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm">
                {report.behavioralQuestions.length} Questions
              </span>
            </div>

            <div className="space-y-4">
              {report.behavioralQuestions.map((q, i) => (
                <QuestionCard
                  key={i}
                  item={q}
                  index={i}
                />
              ))}
            </div>
          </>
        )}

        {/* Roadmap */}
        {activeNav === "roadmap" && (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Preparation Roadmap
              </h2>

              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm">
                {report.preparationPlan.length} Days
              </span>
            </div>

            <div className="space-y-6">
              {report.preparationPlan.map((day) => (
                <div
                  key={day.day}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 font-bold text-black">
                      {day.day}
                    </div>

                    <div>
                      <p className="text-sm text-slate-400">
                        Day {day.day}
                      </p>

                      <h3 className="font-semibold">
                        {day.focus}
                      </h3>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {day.tasks.map((task, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-slate-300"
                      >
                        <span className="mt-2 h-2 w-2 rounded-full bg-cyan-400" />
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Right Sidebar */}
      <aside className="w-full border-t border-slate-800 p-6 lg:w-80 lg:border-l lg:border-t-0">

        {/* Score */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">
            Match Score
          </p>

          <h2 className="mt-3 text-5xl font-bold text-cyan-400">
            {report.matchScore}%
          </h2>

          <div className="mt-5 h-3 rounded-full bg-slate-800">
            <div
              className={`h-3 rounded-full ${
                report.matchScore >= 80
                  ? "bg-green-500"
                  : report.matchScore >= 60
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
              style={{
                width: `${report.matchScore}%`,
              }}
            />
          </div>

          <p className="mt-3 text-sm text-slate-400">
            Match between your profile and role.
          </p>
        </div>

        {/* Skill Gaps */}
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="font-semibold">
            Skill Gaps
          </h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {report.skillGaps.map((gap, i) => (
              <span
                key={i}
                className={`rounded-full px-3 py-1 text-sm
                  ${
                    gap.severity === "high"
                      ? "bg-red-500/10 text-red-400"
                      : gap.severity === "medium"
                      ? "bg-yellow-500/10 text-yellow-400"
                      : "bg-green-500/10 text-green-400"
                  }`}
              >
                {gap.skill}
              </span>
            ))}
          </div>
        </div>

      </aside>
    </div>
  </div>
);
};

export default Interview;


0209837586