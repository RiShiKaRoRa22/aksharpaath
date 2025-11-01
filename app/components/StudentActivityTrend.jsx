
"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function StudentActivityTrend() {
  const [activityData, setActivityData] = useState([]);

 useEffect(() => {
  const fetchActivityData = async () => {
    console.log("🚀 Starting API fetch...");

    try {
      const res = await fetch("/api/student");
      console.log("📡 Response status:", res.status);

      const text = await res.text();
      console.log("📦 Raw API text:", text);

      // Try parsing JSON safely
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        console.error("❌ Failed to parse JSON:", err);
        return;
      }

      console.log("✅ Parsed data:", data);

      // Handle possible data structures
      const students = data.students || data.data || data || [];

      if (!Array.isArray(students) || students.length === 0) {
        console.warn("⚠️ No student data found in API response");
        return;
      }

      // Count how many were active per date
      const dateCount = {};
      students.forEach(student => {
        const date = student.Date || student.date;
        if (date) {
          if (!dateCount[date]) dateCount[date] = 0;
          dateCount[date]++;
        }
      });

      const formattedData = Object.entries(dateCount).map(([date, count]) => ({
        day: date,
        activity: count,
      }));

      console.log("📊 Formatted data ready:", formattedData);
      setActivityData(formattedData);
    } catch (error) {
      console.error("💥 Error fetching student activity:", error);
    }
  };

  fetchActivityData();
}, []);

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-[100rem] h-[24rem] max-w-xl">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        Student Activity Trend
      </h2>

      {activityData.length > 0 ? (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={activityData}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="day" tick={{ fill: "#6b7280" }} />
            <YAxis tick={{ fill: "#6b7280" }} allowDecimals={false} />
            <Tooltip cursor={{ fill: "rgba(0,0,0,0.05)" }} />
            <Bar
              dataKey="activity"
              fill="#60a5fa"
              radius={[8, 8, 0, 0]}
              barSize={35}
            />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-gray-500 text-sm">No student activity yet</p>
      )}
    </div>
  );
}
