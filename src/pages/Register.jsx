import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "student",
  });

  const handleRegister = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const newUser = {
      ...form,
      id: Date.now(),
      enrolledCourses: form.role === "student" ? [] : null,
    };

    localStorage.setItem("users", JSON.stringify([...users, newUser]));
    alert("Registered Successfully!");
    navigate("/");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-600">
      <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl w-96 text-white">
        <h2 className="text-3xl mb-6 text-center">Register</h2>

        <input
          placeholder="Username"
          className="w-full p-3 mb-4 rounded-xl bg-white/20"
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded-xl bg-white/20"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <select
          className="w-full p-3 mb-6 rounded-xl bg-white/20"
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="student" className="text-black">Student</option>
          <option value="admin" className="text-black">Admin</option>
        </select>

        <button
          onClick={handleRegister}
          className="w-full bg-indigo-600 py-3 rounded-xl"
        >
          Register
        </button>
      </div>
    </div>
  );
}