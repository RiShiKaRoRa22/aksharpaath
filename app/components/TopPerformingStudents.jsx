"use client";
import React, { useEffect, useState } from "react";

export default function TopPerformingStudents() {
  const [students, setStudents] = useState([]);
  const DEFAULT_TOTAL_MARKS = 10; // ← change to 20 if you prefer

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        // Fetch all students
        const response = await fetch("/api/student");
        const studentsResp = await response.json();
        const studentsArray = Array.isArray(studentsResp)
          ? studentsResp
          : studentsResp.students || studentsResp.data || [];

        // Fetch progress for each student
        const progressData = await Promise.all(
          studentsArray.map(async (student) => {
            // use StudentId or id depending on your API
            const studentId = student.StudentId ?? student.id ?? student.ID;
            const studentName = student.StudentName ?? student.name ?? student.Name ?? "Unknown";

            // fetch progress subcollection
            const res = await fetch(`/api/student/${studentId}/progress`);
            const progress = await res.json();
            const progressArray = Array.isArray(progress) ? progress : progress.progress || [];

            if (!Array.isArray(progressArray) || progressArray.length === 0) {
              return { name: studentName, percentage: 0 };
            }

            // compute percentage for each progress record
            const percentages = progressArray.map((p) => {
              const score = Number(p.Score ?? p.score ?? 0);
              // prefer explicit total fields if present, otherwise fallback to default
              const totalMarks = Number(p.MaxScore ?? p.TotalMarks ?? p.totalMarks ?? DEFAULT_TOTAL_MARKS) || DEFAULT_TOTAL_MARKS;
              return (score / totalMarks) * 100;
            });

            const highestPercentage = Math.max(...percentages, 0);

            return {
              name: studentName,
              percentage: Number(highestPercentage.toFixed(2)),
            };
          })
        );

        // Sort and take top 5
        const sorted = progressData
          .sort((a, b) => b.percentage - a.percentage)
          .slice(0, 5);

        setStudents(sorted);
      } catch (err) {
        console.error("Error fetching student progress:", err);
      }
    };

    fetchStudentData();
  }, []);

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 w-full">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        🏆 Top 5 Performing Students
      </h2>

      <table className="min-w-full">
        <thead>
          <tr className="text-gray-500 text-sm">
            <th className="text-left py-2">Rank</th>
            <th className="text-left py-2">Student Name</th>
            <th className="text-left py-2">Highest Percentage</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student, index) => (
              <tr key={index} className="border-t">
                <td className="py-2">{index + 1}</td>
                <td className="py-2">{student.name}</td>
                <td className="py-2 font-medium text-gray-700">
                  {student.percentage}%
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center py-4 text-gray-500">
                No student data found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
