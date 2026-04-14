import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="w-64 bg-indigo-900 text-white min-h-screen p-6">
      <h1 className="text-2xl mb-10 font-bold">EduInsight</h1>

      <button
        onClick={() => navigate("/")}
        className="mt-10 bg-red-500 px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}