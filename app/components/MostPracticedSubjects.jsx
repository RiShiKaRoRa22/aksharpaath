"use client";

import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function MostPracticedSubjects() {
  const [subjectData, setSubjectData] = useState([]);

  const COLORS = ["#60a5fa", "#fbbf24", "#34d399", "#f87171", "#facc15"];

  const SUBJECT_NAMES = {
    1: "Mathematics",
    2: "Science",
    3: "English",
    4: "Social Studies",
    5: "Computer Science"
  };

  useEffect(() => {
    const fetchSubjectData = async () => {
      try {
        const [quizRes, notesRes] = await Promise.all([
          fetch("/api/quiz"),
          fetch("/api/notes"),
        ]);

        const [quizData, notesData] = await Promise.all([
          quizRes.json(),
          notesRes.json(),
        ]);

        console.log("📘 quizData:", quizData);
        console.log("📗 notesData:", notesData);

        const quizArray = Array.isArray(quizData.quizzes) ? quizData.quizzes : quizData;
        const notesArray = Array.isArray(notesData.notes) ? notesData.notes : notesData;

        const allSubjects = [];

        quizArray.forEach(q => q.SubjectId && allSubjects.push(q.SubjectId));
        notesArray.forEach(n => n.SubjectId && allSubjects.push(n.SubjectId));

        console.log("📚 All Subjects:", allSubjects);

        const subjectCount = {};
        allSubjects.forEach(sub => {
          subjectCount[sub] = (subjectCount[sub] || 0) + 1;
        });

        console.log("📊 Subject Count:", subjectCount);

        // ✅ Convert SubjectId numbers to readable names
        const formatted = Object.entries(subjectCount).map(([subjectId, count]) => ({
          name: SUBJECT_NAMES[subjectId] || `Subject ${subjectId}`,
          value: count,
        }));

        setSubjectData(formatted);
      } catch (error) {
        console.error("Error fetching subject data:", error);
      }
    };

    fetchSubjectData();
  }, []);

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md w-[60rem] h-[24rem] max-w-md">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">Most Practiced Subjects</h2>

      {subjectData.length > 0 ? (
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={subjectData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              nameKey="name"
              label
            >
              {subjectData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="middle" align="right" layout="vertical" />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <p className="text-gray-500 text-sm">No data available yet</p>
      )}
    </div>
  );
}
