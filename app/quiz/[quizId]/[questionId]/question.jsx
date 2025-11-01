"use client";
import React from "react";

export default function QuestionsSidebar({
  quizId,
  questions,
  currentIndex,
  setCurrentIndex,
}) {
  return (
    <div className="relative left-2 top-24 w-[16rem] h-screen overflow-y-auto bg-white shadow-md border-r-2 border-gray-300 pt-4">
      <h1 className="font-roboto text-xl font-bold text-black pl-4">
        Questions
      </h1>
      <div className="mt-2">
        {questions.map((q, index) => (
          <button
            key={q.QuestionId}
            onClick={() => setCurrentIndex(index)}
            className={`w-[14rem] h-[3rem] ml-4 font-roboto text-lg font-medium text-[#686565] text-left pl-4 rounded-lg ${
              index === currentIndex
                ? "bg-[#FFE5F3] border-l-4 border-pink-500"
                : "bg-white hover:bg-[#FFE5F3]"
            }`}
          >
            Question {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
