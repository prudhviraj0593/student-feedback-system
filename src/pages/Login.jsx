import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password &&
        u.role === role
    );

    if (!user) {
      alert("Invalid Credentials");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    navigate(role === "student" ? "/student" : "/admin");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-600">
      <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl w-96 text-white">

        <h2 className="text-3xl mb-6 text-center font-bold">
          EduInsight Login
        </h2>

        <input
          placeholder="Username"
          className="w-full p-3 mb-4 rounded-xl bg-white/20"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded-xl bg-white/20"
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          className="w-full p-3 mb-6 rounded-xl bg-white/20"
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="student" className="text-black">Student</option>
          <option value="admin" className="text-black">Admin</option>
        </select>

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 py-3 rounded-xl"
        >
          Login
        </button>

        <p className="mt-4 text-center">
          Don't have account?{" "}
          <Link to="/register" className="text-cyan-300">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}