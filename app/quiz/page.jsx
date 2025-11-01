"use client";
import React, {useState,useEffect} from 'react';
import Header from '../components/Header.jsx';
import SubjectsSidebar from '../components/SubjectsSidebar.jsx';
import QuizComponent from '../components/QuizComponent.jsx';
import { useAuth } from "../context/AuthProvider.js";

export default function Quiz(){
    const[quizzes,setQuizzes] = useState([]);
    const[selectedSubject,setSelectedSubject] = useState(0);
    const { student } = useAuth();

    useEffect(() => {
        fetch("/api/quiz")
        .then((response) => response.json())
        .then((data) => setQuizzes(data))
        .catch((error) => console.error("Error fetching notes:", error));

    })

    let filteredQuiz = quizzes;

  if (student) {
    filteredQuiz = quizzes.filter(
      (quiz) => Number(quiz.ClassId) === Number(student.ClassId)
    );

    if (selectedSubject) {
      filteredQuiz = filteredQuiz.filter(
        (quiz) => Number(quiz.SubjectId) === Number(selectedSubject)
      );
    }
  }
    console.log("Filtered Quiz:", filteredQuiz);

    return(
        <div className="relative bg-white">
            <Header/>
            <div className="h-screen">
               <SubjectsSidebar onSubjectSelect={(subjectId) => setSelectedSubject(subjectId)} />
            </div>
            <h1 className="absolute left-72 top-24 text-black font-roboto text-3xl font-bold tracking-wide text-left">Practice Test</h1>
            <h3 className="absolute left-72 top-33 text-[#686565] font-roboto text-lg font-medium tracking-normal text-left">Test yourself with subject-wise quizzes.</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-8 absolute top-42 left-72  h-[34rem] scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 overflow-y-auto p-4 ">
            {filteredQuiz.map((quiz) => (
                   <QuizComponent
                    title={quiz.QuizName}
                    subjectId={quiz.SubjectId}
                    quizId={quiz.QuizId}
                    key={quiz.QuizId}
                   />

            ))}
            </div>

        </div>
    );
}