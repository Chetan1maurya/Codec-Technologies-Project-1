import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b0f19] px-4 text-white">
      <div className="max-w-md text-center">
        <h1 className="mb-4 text-7xl font-bold text-red-500">
          Oops!
        </h1>

        <h2 className="mb-3 text-3xl font-semibold">
          Something went wrong
        </h2>

        <p className="mb-8 text-slate-400">
          An unexpected error occurred while rendering this page.
        </p>

        <button
          onClick={() => navigate("/home")}
          className="rounded-xl bg-cyan-500 px-6 py-3 font-medium text-white transition hover:bg-cyan-600"
        >
          Go Home
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;