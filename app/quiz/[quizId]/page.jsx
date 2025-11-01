"use client";
import React, { useState, useEffect, use } from "react";
import Header from "../../components/Header.jsx";
import QuestionsSidebar from "./[questionId]/question.jsx"; // ✅ correct path to question component
import { doc, collection, setDoc } from "firebase/firestore";
import { db } from "../../../lib/firebase.js"; // ✅ correct path from app/quiz/[quizId]
import { useAuth } from "../../context/AuthProvider.js"; // ✅ correct path to access app/context

export default function QuizPage({ params }) {
  const { quizId } = use(params);
  const { student } = useAuth();

  const [questions, setQuestions] = useState([]);
  const [options, setOptions] = useState([]);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [qqRes, qRes, oRes] = await Promise.all([
          fetch("/api/quizQuestion"),
          fetch("/api/question"),
          fetch("/api/option"),
        ]);

        const [qqData, qData, oData] = await Promise.all([
          qqRes.json(),
          qRes.json(),
          oRes.json(),
        ]);

        console.log("✅ Raw data fetched:");
      console.log("QuizQuestions:", qqData);
      console.log("Questions:", qData);
      console.log("Options:", oData);
      

        setQuizQuestions(qqData);
        setQuestions(qData);
        setOptions(oData);

        
      } catch (err) {
        console.error("Error fetching quiz data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
  console.log("🧠 Updated Questions:", questions);
  console.log("🧠 Updated QuizQuestions:", quizQuestions);
  console.log("🧠 Updated Options:", options);
}, [questions, quizQuestions, options]);


  if (loading) return <p className="text-center mt-20">Loading...</p>;

  // ✅ Map quizId to its questions
  // Filter quiz questions for the current quiz
const mappedQuestionIds = quizQuestions
  .filter((qq) => String(qq.QuizId).startsWith(String(quizId))) // handles "quiz_1_1" etc.
  .map((qq) => String(qq.QuestionId)); // normalize to string

console.log("🧩 Mapped IDs for quiz:", quizId, mappedQuestionIds);

// Filter only the matching questions
const filteredQuestions = questions.filter((q) =>
  mappedQuestionIds.includes(String(q.QuestionId))
);

console.log("🧠 Filtered Questions:", filteredQuestions);

  console.log("🧠 Filtered Questions:", filteredQuestions);

  console.log("🗃️ All question IDs:", questions.map((q) => q.QuestionId));
console.log("🎯 Mapped IDs from quizQuestions:", mappedQuestionIds);



  const questionsWithOptions = filteredQuestions.map((q) => ({
  ...q,
  options: options.filter((o) => String(o.QuestionId) === String(q.QuestionId)),
}));

console.log("🧩 Questions with options:", questionsWithOptions);


  const currentQuestion = questionsWithOptions[currentQuestionIndex];

  const handleOptionSelect = (questionId, option) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleSubmit = async () => {
    let newScore = 0;
    for (const question of questionsWithOptions) {
      const selected = selectedOptions[question.QuestionId];
      if (selected && selected.IsCorrect) newScore += 1;
    }

    setScore(newScore);
    setQuizCompleted(true);

    if (!student || !student.StudentId) {
      console.warn("⚠️ No logged-in student found — skipping Firestore update");
      return;
    }

    try {
      await setDoc(
        doc(collection(db, "students", student.StudentId, "progress"), quizId),
        {
          score: newScore,
          quizId,
          timestamp: new Date(),
        }
      );
      console.log(`✅ Score updated for ${student.StudentName}`);
    } catch (error) {
      console.error("❌ Error saving score:", error);
    }
  };

  if (quizCompleted)
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-3xl font-bold text-green-600">
          Quiz Completed 🎉
        </h1>
        <p className="text-xl mt-2">
          Your score: {score} / {questionsWithOptions.length}
        </p>
      </div>
    );

  return (
    <div className="flex">
      <Header />

      {/* ✅ Sidebar */}
      <QuestionsSidebar
        quizId={quizId}
        questions={questionsWithOptions}
        currentIndex={currentQuestionIndex}
        setCurrentIndex={setCurrentQuestionIndex}
      />

      {/* ✅ Main Content */}
      <div className="flex-1 p-6 mt-20">
        {currentQuestion ? (
          <div key={currentQuestion.QuestionId}>
            <h2 className="text-xl font-semibold mb-4">
              Q{currentQuestionIndex + 1}. {currentQuestion.QuestionText}
            </h2>

            {currentQuestion.options.map((opt) => (
              <button
                key={opt.OptionId}
                onClick={() =>
                  handleOptionSelect(currentQuestion.QuestionId, opt)
                }
                className={`block w-full text-left border p-2 my-2 rounded-md hover:bg-blue-50 ${
                  selectedOptions[currentQuestion.QuestionId]?.OptionId ===
                  opt.OptionId
                    ? "bg-blue-200 border-blue-400"
                    : "border-gray-300"
                }`}
              >
                {opt.Option}
              </button>
            ))}
          </div>
        ) : (
          <p>No questions found for this quiz.</p>
        )}

        {/* ✅ Navigation Buttons */}
        <div className="mt-6 flex justify-between">
          <button
            disabled={currentQuestionIndex === 0}
            onClick={() =>
              setCurrentQuestionIndex((prev) => Math.max(prev - 1, 0))
            }
            className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
          >
            Previous
          </button>

          <button
            onClick={() =>
              currentQuestionIndex === questionsWithOptions.length - 1
                ? handleSubmit()
                : setCurrentQuestionIndex((prev) => prev + 1)
            }
            className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            {currentQuestionIndex === questionsWithOptions.length - 1
              ? "Submit"
              : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
