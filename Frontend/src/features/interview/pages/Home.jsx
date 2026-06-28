import React, { useState, useRef, useEffect } from "react";
import { useInterview } from "../hooks/useInterview.js";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth.js";

const Home = () => {
  const { handleLogout } = useAuth();
  const {
    loading,
    generateReport,
    reports,
    interviewResponses,
    generateInterview,
    topic,
    setTopic,
    timeLimit,
    setTimeLimit,
    questionCount,
    setQuestionCount,
  } = useInterview();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [resumeName, setResumeName] = useState("");
  const [interviewModalOpen, setInterviewModalOpen] = useState(false);
  const { user } = useAuth();
  const resumeInputRef = useRef();
  const navigate = useNavigate();
  let file = null;
  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0];
    const data = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile,
    });
    navigate(`/interview/${data._id}`);
  };

  const handleInterview = async () => {
    try {
      const data = await generateInterview({
        topic,
        questionCount,
        timeLimit,
      });
      navigate("/interviewPanel");
    } catch (error) {
      navigate("/error", {
        state: {
          message:
            error?.response?.data?.message ||
            error?.message ||
            "Something went wrong",
        },
      });
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#0d1117] text-white">
        <h1 className="text-2xl font-bold">Loading your interview plan...</h1>
      </main>
    );
  }
  return (
    <main className="min-h-screen w-full bg-[#0d1117] text-[#e6edf3] flex flex-col items-center px-6 pb-12">
      <nav className="relative mt-5 flex h-10 w-full items-center justify-end">
        <div
          className="h-7 w-7 cursor-pointer flex justify-center items-center rounded-full bg-white text-black"
          onClick={() => setIsProfileOpen((prev) => !prev)}
        >
          {user?.username[0]}
        </div>

        {isProfileOpen && (
          <div className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 shadow-[0_0_30px_rgba(34,211,238,0.12)] backdrop-blur-xl">
            {/* User */}
            <div className="border-b border-white/10 px-5 py-4">
              <h1 className="truncate text-lg font-semibold text-white">
                {user?.username}
              </h1>
            </div>

            {/* Menu */}
            <div className="flex flex-col p-2">
              <button
                className="
          flex w-full items-center gap-3 rounded-xl
          px-4 py-3 text-left text-slate-200
          transition-all duration-300
          hover:bg-cyan-500/10 hover:text-cyan-400
        "
            onClick={() => setInterviewModalOpen(true)}  >
                🎤
                <span>Take an Interview</span>
              </button>

              <button
                className="
          flex w-full items-center gap-3 rounded-xl
          px-4 py-3 text-left text-red-400
          transition-all duration-300
          hover:bg-red-500/10
        "
                onClick={handleLogout}
              >
                🚪
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </nav>
      {/* ── Hero ── */}
      <section className="w-full max-w-250 text-center mb-10">
        <span className="inline-block text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#4fa8f5] bg-[rgba(79,168,245,0.1)] border border-[rgba(79,168,245,0.2)] rounded-full px-4 py-1 mb-4">
          AI-Powered Interview Prep
        </span>
        <h1 className="text-[clamp(2rem,5vw,3rem)] font-extrabold leading-tight tracking-[-0.03em]">
          Analyze your resume{" "}
          <em className="not-italic text-[#4fa8f5]">with AI</em>
          <br />
        </h1>
        <h1>{user?.username}</h1>
        <p className="max-w-120 mx-auto text-[#6e7f97] leading-7">
          Paste a job description and your background
        </p>
      </section>

      {/* ── Main Card ── */}
      <section className="w-full max-w-250 min-h-130 flex flex-col md:flex-row bg-[#161b24] border border-white/10 rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5)] mb-10">
        {/* Left — Job Description */}
        <div className="w-full md:w-1/2 bg-[#161b24] flex flex-col gap-5 p-8">
          <div className="flex flex-col gap-1">
            <span className="text-[0.65rem] uppercase tracking-[0.14em] text-[#6e7f97] font-bold">
              Step 01
            </span>
            <label className="text-base font-semibold" htmlFor="jobDescription">
              Job Description
            </label>
            <p className="text-xs text-[#6e7f97] leading-5">
              Paste the full job posting from LinkedIn, Indeed, etc.
            </p>
          </div>
          <textarea
            className="flex-1 min-h-85 w-full rounded-[10px] border border-white/10 bg-white/3 p-4 text-sm leading-7 outline-none focus:border-[#4fa8f5]/40"
            onChange={(e) => {
              setJobDescription(e.target.value);
            }}
            name="jobDescription"
            id="jobDescription"
            placeholder="Enter job description here..."
          />
        </div>

        {/* Divider */}
        <div className="hidden md:flex w-px bg-white/10 items-center justify-center shrink-0 z-10 ">
          <span className="z-22 w-7 h-7 rounded-full border border-white/10 bg-[#161b24] text-[#6e7f97] flex items-center justify-center text-xs">
            ✦
          </span>
        </div>

        {/* Right — Your Profile */}
        <div className="w-full md:w-1/2 bg-[#1c2333] flex flex-col gap-5 p-8">
          <div className="flex flex-col gap-1">
            <span className="text-[0.65rem] uppercase tracking-[0.14em] text-[#6e7f97] font-bold">
              Step 02
            </span>
            <label className="text-base font-semibold">Your Profile</label>
            <p className="text-xs text-[#6e7f97] leading-5">
              Add your resume and/or a short self description.
            </p>
          </div>

          {/* Resume Upload */}
          <div className="flex flex-col gap-2">
            <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
              Resume{" "}
              <small className="text-[0.7rem] italic text-[#6e7f97]">
                Use resume and self description together for best results
              </small>
            </p>
            <input
              ref={resumeInputRef}
              hidden
              type="file"
              name="resume"
              id="resume"
              accept=".pdf"
              onChange={(e) => {
                file = e.target.files[0];
                if (file) {
                  setResumeName(file.name);
                }
              }}
            />
            <label
              className="inline-flex items-center gap-3 rounded-[10px] border border-dashed border-white/10 bg-white/3 px-4 py-3 text-sm text-[#6e7f97] cursor-pointer transition hover:bg-[rgba(79,168,245,0.1)] hover:text-[#4fa8f5] hover:border-[#4fa8f5]/30"
              htmlFor="resume"
            >
              <span className="text-[#4fa8f5] font-bold">↑</span>
              {resumeName || "Upload Resume"}
            </label>
          </div>

          {/* Self Description */}
          <div className="flex flex-col gap-2">
            <label htmlFor="selfDescription">Self Description</label>
            <textarea
              className="min-h-30 w-full rounded-[10px] border border-white/10 bg-white/3 p-4 text-sm leading-7 outline-none focus:border-[#4fa8f5]/40"
              onChange={(e) => {
                setSelfDescription(e.target.value);
              }}
              name="selfDescription"
              id="selfDescription"
              placeholder="Enter about yourself..."
            />
          </div>

          {/* Submit */}
          <button
            onClick={handleGenerateReport}
            className="mt-auto w-full rounded-[10px] bg-[#4fa8f5] px-6 py-3 font-bold text-[#08111d] transition hover:brightness-110 hover:shadow-[0_0_28px_rgba(79,168,245,0.3)]"
          >
            Generate Interview Report →
          </button>
        </div>
      </section>

      {/* Recent Reports List */}
      {reports.length > 0 && (
        <section className="w-full max-w-250 mt-10">
          <h2 className="text-2xl font-bold mb-5">My Recent Interview Plans</h2>
          <ul className="flex flex-col gap-4">
            {reports.map((report) => (
              <li
                key={report._id}
                className="cursor-pointer rounded-xl border border-white/10 bg-[#161b24] p-5 transition hover:border-[#4fa8f5]/40"
                onClick={() => navigate(`/interview/${report._id}`)}
              >
                <h3>{report.title || "Untitled Position"}</h3>
                <p className="text-sm text-[#6e7f97]">
                  Generated on {new Date(report.createdAt).toLocaleDateString()}
                </p>
                <p
                  className={`font-semibold mt-2 ${
                    report.matchScore >= 80
                      ? "text-green-400"
                      : report.matchScore >= 60
                        ? "text-yellow-400"
                        : "text-red-400"
                  }`}
                >
                  Match Score: {report.matchScore}%
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-20"
        onClick={() => setInterviewModalOpen(true)}
      >
        Take an Interview...
      </button>
      {interviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#161b24] p-6 shadow-2xl">
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Create Interview
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Configure your mock interview session
                </p>
              </div>

              <button
                onClick={() => setInterviewModalOpen(false)}
                className="text-slate-400 transition hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Topic */}
            <div className="mb-5">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Interview Topic
              </label>

              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                type="text"
                placeholder="e.g. React Developer, DSA, System Design"
                className="w-full rounded-xl border border-white/10 bg-[#1c2333] px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              />
            </div>

            {/* Questions */}
            <div className="mb-5">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Number of Questions
              </label>

              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-[#1c2333] px-4 py-3 text-white outline-none focus:border-cyan-400"
              >
                <option>5</option>
                <option>10</option>
                <option>15</option>
                <option>20</option>
              </select>
            </div>

            {/* Time */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Time Limit
              </label>

              <select
                value={timeLimit}
                onChange={(e) => setTimeLimit(Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-[#1c2333] px-4 py-3 text-white outline-none focus:border-cyan-400"
              >
                <option>5 Minutes</option>
                <option>10 Minutes</option>
                <option>15 Minutes</option>
                <option>20 Minutes</option>
                <option>30 Minutes</option>
              </select>
            </div>

            {/* Footer */}
            <div className="flex gap-3">
              <button
                onClick={() => setInterviewModalOpen(false)}
                className="flex-1 rounded-xl border border-white/10 py-3 text-slate-300 transition hover:bg-white/5"
              >
                Cancel
              </button>

              <button
                className="flex-1 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 py-3 font-semibold text-black transition hover:scale-[1.02]"
                onClick={handleInterview}
              >
                Start Interview
              </button>
            </div>
          </div>
        </div>
      )}

      {interviewResponses.length > 0 && (
        <section className="mt-10 w-full max-w-250">
          <h2 className="mb-5 text-2xl font-bold">My Recent Interviews</h2>

          <ul className="flex flex-col gap-4">
            {interviewResponses.map((interview) => (
              <li
                key={interview._id}
                className="cursor-pointer rounded-xl border border-white/10 bg-[#161b24] p-5 transition hover:border-cyan-400/40"
                onClick={() => navigate(`/interview-history/${interview._id}`)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">
                    {interview.topic || "Interview"}
                  </h3>

                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-400">
                    Score {interview.totalScore || 0}
                  </span>
                </div>

                <p className="mt-2 text-sm text-[#6e7f97]">
                  {new Date(interview.createdAt).toLocaleDateString()}
                </p>

                <p className="mt-2 text-sm text-[#9db1cc]">
                  {interview.responses?.length || 0} Questions
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="mt-10 text-center text-sm text-[#6e7f97]">
        <p>© 2026 PrepAI · Built with ♥ for job seekers</p>
      </footer>
    </main>
  );
};

export default Home;
