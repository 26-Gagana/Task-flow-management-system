// src/components/AnalyticsPage.js
import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend
} from "recharts";

export default function AnalyticsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/analytics/", {
      headers: {
        "Authorization": "Bearer " + localStorage.getItem("access"),
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((d) => setData(d))
      .catch((err) => console.error("Analytics fetch error:", err));
  }, []);

  if (!data) return <p>Loading analytics...</p>;

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Analytics Dashboard</h2>

      {/* 1️⃣ Tasks Completed by Day (Line Chart) */}
      <h4>📅 Tasks Completed by Day</h4>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data.tasks_completed_by_day}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="count" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>

      {/* 2️⃣ Tasks Completed by User (Bar Chart) */}
      <h4>👤 Tasks Completed by User</h4>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data.completed_by_user}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="assignee__username" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>

      {/* 3️⃣ Task Status Distribution (Pie Chart) */}
      <h4>🧩 Task Status Distribution</h4>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data.pie_data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.pie_data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

      {/* 4️⃣ Average Focus Time */}
      <h4>⏱ Average Focus Time</h4>
      <p>
        {data.avg_focus_seconds
          ? `${Math.round(data.avg_focus_seconds / 60)} minutes`
          : "No data"}
      </p>
    </div>
  );
}
