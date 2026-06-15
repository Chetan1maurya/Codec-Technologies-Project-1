import React, { useContext, useEffect, useRef, useState } from "react";
import { InterviewContext } from "../interview.context.jsx";
import { useInterview } from "../hooks/useInterview.js";
import { useNavigate } from "react-router";

const InterviewPanel = () => {
  const navigate = useNavigate();
  const { interview } = useContext(InterviewContext);
  //   console.log("Interview me ye hai ",interview)
  const { topic, timeLimit, questionCount, saveInterviewResponse, loading } =
    useInterview();
  // 15 minutes default
  const [timeLeft, setTimeLeft] = useState(timeLimit * 60);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    if (interview?.length) {
      setAnswers(
        interview.map((q) => ({
          question: q.question,
          difficulty: q.difficulty,
          answer: "",
        })),
      );
    }
  }, [interview]);
  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#0d1117] text-white">
        <h1 className="text-2xl font-bold">Loading your interview plan...</h1>
      </main>
    );
  }
  const timerRef = useRef(null);
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleAnswerChange = (index, value) => {
    setAnswers((prev) =>
      prev.map((item, i) => (i === index ? { ...item, answer: value } : item)),
    );
  };

  const handleSubmitInterview = async () => {
    setSubmitModalOpen(false);
    clearInterval(timerRef.current);
    try {
      await saveInterviewResponse({ answers, topic, timeLimit, questionCount });
    } catch (err) {
      console.log(err);
    }
    navigate("/home");
  };

  return (
    <main className="min-h-screen bg-[#0d1117] text-white px-6 py-10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold">Mock Interview on {topic}</h1>

            <p className="mt-2 text-slate-400">
              Answer all questions before submitting.
            </p>
          </div>

          <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-6 py-3">
            <p className="text-sm text-red-300">Time Remaining</p>

            <h2 className="text-3xl font-bold text-red-400">
              {formatTime(timeLeft)}
            </h2>
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {interview?.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-[#161b24] p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Question {index + 1}</h2>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    item.difficulty === "easy"
                      ? "bg-green-500/20 text-green-400"
                      : item.difficulty === "medium"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {item.difficulty}
                </span>
              </div>

              <p className="mb-4 text-slate-200">{item.question}</p>

              <textarea
                value={answers[index]?.answer || ""}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                placeholder="Write your answer here..."
                className="min-h-40 w-full rounded-xl border border-white/10 bg-[#1c2333] p-4 text-white outline-none focus:border-cyan-400"
              />
            </div>
          ))}
        </div>

        {/* Submit */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setSubmitModalOpen(true)}
            className="rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-10 py-4 text-lg font-bold text-black transition hover:scale-105"
          >
            Submit Interview
          </button>
        </div>
        {submitModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#161b24] p-6 shadow-2xl">
              {/* Header */}
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-white">
                  Submit Interview?
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  Once submitted, you won't be able to modify your answers.
                </p>
              </div>

              {/* Warning */}
              <div className="mb-6 rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4">
                <p className="text-sm text-yellow-300">
                  Please make sure you've answered all questions before
                  submitting.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setSubmitModalOpen(false)}
                  className="flex-1 rounded-xl border border-white/10 py-3 font-medium text-slate-300 transition hover:bg-white/5"
                >
                  Continue Interview
                </button>

                <button
                  onClick={handleSubmitInterview}
                  className="flex-1 rounded-xl bg-linear-to-r from-red-500 to-red-600 py-3 font-semibold text-white transition hover:scale-[1.02]"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default InterviewPanel;
