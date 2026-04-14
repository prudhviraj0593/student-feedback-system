import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Charts() {
  const feedback =
    JSON.parse(localStorage.getItem("feedback")) || [];

  const data = feedback.map((f, index) => ({
    name: `Course ${index + 1}`,
    rating: f.rating,
  }));

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="rating" fill="#6366F1" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}