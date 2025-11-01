"use client";
import React, { useState, useEffect } from "react";
import Header from "../components/Header.jsx";
import StudentActivityTrend from "../components/StudentActivityTrend.jsx";
import MostPracticedSubjects from "../components/MostPracticedSubjects.jsx";
import QuickActions from "../components/QuickActions.jsx";
import TopPerformingStudents from "../components/TopPerformingStudents.jsx";

export default function AdminPage() {
  const [students, setStudents] = useState([]);
  const [progress, setProgress] = useState([]);

  // ✅ Fetch all student data
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch("/api/student");
        const data = await res.json();
        const studentsArray = Array.isArray(data) ? data : data.students;

        console.log("📘 Student data fetched:", studentsArray);
        setStudents(studentsArray || []);
      } catch (err) {
        console.error("Error fetching students:", err);
      }
    };

    fetchStudents();
  }, []);

  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  // ✅ Filter students active today
  const activeStudentsToday = Array.isArray(students)
    ? students.filter((s) => {
        if (!s.Date) return false;

        let studentDate = "";
        if (typeof s.Date === "string") {
          const parts = s.Date.split(/[-/]/);
          if (parts[0].length === 4) studentDate = s.Date; // YYYY-MM-DD
          else studentDate = `${parts[2]}-${parts[1]}-${parts[0]}`; // DD-MM-YYYY → YYYY-MM-DD
        } else if (s.Date?.seconds) {
          studentDate = new Date(s.Date.seconds * 1000)
            .toISOString()
            .split("T")[0];
        }

        return studentDate === today;
      })
    : [];

  const activeToday = activeStudentsToday.length;


// --- use this instead of new Date().toISOString().split("T")[0] ---
const todayIST = new Date().toLocaleDateString("en-CA", {
  timeZone: "Asia/Kolkata",
}); // returns "YYYY-MM-DD" in IST
console.log("📅 today (Asia/Kolkata):", todayIST);
// ✅ Calculate average time spent (based on today's date & active students)
let totalDuration = 0;
let activeCount = 0;

students.forEach((s) => {
  if (!s.Date || !s.Duration) return;

  let studentDate = "";
  if (typeof s.Date === "string") {
    const parts = s.Date.split(/[-/]/);
    if (parts[0].length === 4) studentDate = s.Date; // YYYY-MM-DD
    else studentDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
  } else if (s.Date?.seconds) {
    studentDate = new Date(s.Date.seconds * 1000).toISOString().split("T")[0];
  }

  // ✅ Convert Duration string to minutes (handles formats like "45", "30 min", "1 hr 20 min")
  let durationStr = String(s.Duration).toLowerCase().trim();
  let minutes = 0;

  const hrMatch = durationStr.match(/(\d+)\s*h/);
  const minMatch = durationStr.match(/(\d+)\s*m/);

  if (hrMatch) minutes += parseInt(hrMatch[1]) * 60;
  if (minMatch) minutes += parseInt(minMatch[1]);
  if (!hrMatch && !minMatch) minutes += parseFloat(durationStr) || 0;

  if (studentDate === today && s.StartTime) {
    activeCount++;
    totalDuration += minutes;
    console.log(`⏱ Student ${s.StudentId} | Duration: ${minutes} min`);
  }
});

// ✅ Compute average
const averageMinutes = activeCount > 0 ? totalDuration / activeCount : 0;
const hours = Math.floor(averageMinutes / 60);
const minutes = Math.round(averageMinutes % 60);
const averageTimeSpent = `${hours > 0 ? hours + " hr " : ""}${minutes} min`;

console.log("📅 Today:", today);
console.log("👥 Active students:", activeCount);
console.log("🕒 Total duration (mins):", totalDuration);
console.log("⏰ Average time spent:", averageTimeSpent);



  // ✅ Fetch progress for all students
  useEffect(() => {
    const fetchProgress = async () => {
      if (!students.length) {
        console.log("⏳ Waiting for students to load...");
        return;
      }

      const allProgress = [];

      for (const student of students) {
        try {
          const res = await fetch(`/api/student/${student.StudentId}/progress`);
          if (!res.ok) continue;

          const progress = await res.json();
          if (Array.isArray(progress)) allProgress.push(...progress);
          else if (progress) allProgress.push(progress);
        } catch (err) {
          console.error(`❌ Error fetching progress for ${student.StudentId}:`, err);
        }
      }

      console.log("📗 Combined Progress:", allProgress);
      setProgress(allProgress);
    };

    fetchProgress();
  }, [students]);

  // ✅ Count completed items
  const totalQuizzesCompleted = progress.filter(
    (p) => p.ContentType === "quiz" && p.Score != null
  ).length;

  const totalNotesCompleted = progress.filter(
    (p) => p.ContentType === "note"
  ).length;

  return (
    <div>
      <Header />
      <div className="relative flex flex-row gap-10 ml-14">
        {/* --- Active Students --- */}
        <div className="relative flex mt-24 w-[18rem] h-[8rem] m-4 p-4 border border-gray-300 rounded-lg shadow-md">
          <h2 className="text-black font-roboto text-6xl font-bold text-left">
            {activeToday}
          </h2>
          <span className="text-gray-600 font-roboto text-lg font-medium absolute top-20">
            Total Active Students Today
          </span>
        </div>

        {/* --- Average Time --- */}
        <div className="relative flex mt-24 w-[18rem] h-[8rem] m-4 p-4 border border-gray-300 rounded-lg shadow-md">
          <h2 className="text-black font-roboto text-5xl font-bold text-left ">
            {averageTimeSpent}
          </h2>
          <span className="text-gray-600 font-roboto text-lg font-medium absolute top-20 left-2">
            Average Time Spent per Student
          </span>
        </div>

        {/* --- Total Quizzes --- */}
        <div className="relative flex mt-24 w-[18rem] h-[8rem] m-4 p-4 border border-gray-300 rounded-lg shadow-md">
          <h2 className="text-black font-roboto text-6xl font-bold text-left" data-testid="quizzes-count">
            {totalQuizzesCompleted}
          </h2>
          <span className="text-gray-600 font-roboto text-lg font-medium absolute top-20" data-testid="quizzes-label">
            Total Quizzes Completed Today
          </span>
        </div>

        {/* --- Total Notes --- */}
        <div className="relative flex mt-24 w-[18rem] h-[8rem] m-4 p-4 border border-gray-300 rounded-lg shadow-md">
          <h2 className="text-black font-roboto text-6xl font-bold text-left" data-testid="notes-count">
            {totalNotesCompleted}
          </h2>
          <span className="text-gray-600 font-roboto text-lg font-medium absolute top-20" data-testid="notes-label">
            Total Notes Completed Today
          </span>
        </div>
      </div>

      {/* --- Bottom Section --- */}
      <div className="grid grid-cols-2">
        <div className="ml-16 mt-10 mb-10">
          <StudentActivityTrend />
        </div>
        <div className="ml-14 mt-10">
          <MostPracticedSubjects />
        </div>
        <div className="ml-14 mb-10">
          <TopPerformingStudents />
        </div>
        <div className="ml-14 mb-10">
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
