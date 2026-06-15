import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useInterview } from "../hooks/useInterview.js";
import { useNavigate } from "react-router";

const InterviewResponse = () => {
  const { interviewResponseId } = useParams();
  const navigate = useNavigate();
  const { interviewResponse, generateInterviewResponseById, loading } =
    useInterview();

  useEffect(() => {
    if (interviewResponseId) {
      generateInterviewResponseById(interviewResponseId);
    }
  }, [interviewResponseId]);
  const handleHome = () => {
    navigate("/home");
  };
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  if (!interviewResponse) {
    return (
      <div className="flex min-h-screen items-center justify-center text-white">
        Interview not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0f19] px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-6 rounded-2xl border border-white/10 bg-[#161b24] p-6 shadow-lg md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">
              {interviewResponse?.topic}
            </h1>

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-cyan-400">
                Questions: {interviewResponse?.questionCount || 0}
              </span>

              <span className="rounded-full bg-purple-500/10 px-4 py-2 text-purple-400">
                {new Date(interviewResponse.createdAt).toLocaleDateString()}
              </span>

              <span className="rounded-full bg-orange-500/10 px-4 py-2 text-orange-400">
                {interviewResponse?.timeLimit} min
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="text-right">
              <p className="text-sm text-slate-400">Total Score</p>

              <p
                className={`text-3xl font-bold ${
                  interviewResponse?.totalScore >= 80
                    ? "text-green-400"
                    : interviewResponse?.totalScore >= 50
                      ? "text-yellow-400"
                      : "text-red-400"
                }`}
              >
                {interviewResponse?.totalScore}
              </p>
            </div>

            <button
              onClick={handleHome}
              className="rounded-lg bg-cyan-500 px-5 py-2 font-medium text-white transition hover:bg-cyan-600"
            >
              Home
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {interviewResponse.responses?.map((response, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-[#161b24] p-6"
            >
              <h2 className="mb-3 text-lg font-semibold text-cyan-400">
                Question {index + 1}
              </h2>

              <div className="mb-4">
                <p className="mb-2 font-medium text-slate-300">Question</p>

                <p className="rounded-lg bg-[#1f2633] p-4">
                  {response.question}
                </p>
              </div>

              <div className="mb-4">
                <p className="mb-2 font-medium text-slate-300">Your Answer</p>

                <p className="rounded-lg bg-[#1f2633] p-4 whitespace-pre-wrap">
                  {response.userResponse}
                </p>
              </div>

              <div className="mb-4">
                <p className="mb-2 font-medium text-slate-300">Score</p>

                <span
                  className={`inline-block rounded-md px-3 py-1 font-semibold ${
                    response.score >= 8
                      ? "bg-green-500/20 text-green-400"
                      : response.score >= 5
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {response.score}/10
                </span>
              </div>

              <div>
                <p className="mb-2 font-medium text-slate-300">Feedback</p>

                <p className="rounded-lg bg-[#1f2633] p-4 text-slate-300">
                  {response.feedback}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InterviewResponse;
