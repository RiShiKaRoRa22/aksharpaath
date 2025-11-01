"use client";
import React, { useState } from "react";
import { PlusCircle, Upload, Layers, X } from "lucide-react";
import { db, storage } from "../../lib/firebase.js"; // make sure these are exported
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function QuickActions() {
  const [activeModal, setActiveModal] = useState(null);
  const [noteFile, setNoteFile] = useState(null);
  const [flashcard, setFlashcard] = useState({ question: "", answer: "" });
  const [quiz, setQuiz] = useState({ title: "", questions: [] });
  const [questionInput, setQuestionInput] = useState({ question: "", options: ["", "", "", ""], correct: 0 });

  const actions = [
    { label: "Add New Quiz", icon: <PlusCircle className="w-5 h-5" />, onClick: () => setActiveModal("quiz") },
    { label: "Upload Notes", icon: <Upload className="w-5 h-5" />, onClick: () => setActiveModal("notes") },
    { label: "Add Flashcards", icon: <Layers className="w-5 h-5" />, onClick: () => setActiveModal("flashcard") },
  ];

  // -------------------------------
  // ✅ UPLOAD NOTES
  // -------------------------------
  const handleUploadNotes = async () => {
    if (!noteFile) return alert("Please select a file!");

    const fileRef = ref(storage, `notes/${noteFile.name}`);
    await uploadBytes(fileRef, noteFile);
    const fileURL = await getDownloadURL(fileRef);

    await addDoc(collection(db, "Notes"), {
      name: noteFile.name,
      url: fileURL,
      uploadedAt: new Date().toISOString(),
    });

    alert("📚 Note uploaded successfully!");
    setNoteFile(null);
    setActiveModal(null);
  };

  // -------------------------------
  // ✅ ADD FLASHCARD
  // -------------------------------
  const handleAddFlashcard = async () => {
    if (!flashcard.question || !flashcard.answer)
      return alert("Please enter both question and answer!");

    await addDoc(collection(db, "Flashcards"), {
      question: flashcard.question,
      answer: flashcard.answer,
      createdAt: new Date().toISOString(),
    });

    alert("🃏 Flashcard added!");
    setFlashcard({ question: "", answer: "" });
    setActiveModal(null);
  };

  // -------------------------------
  // ✅ ADD QUIZ
  // -------------------------------
  const handleAddQuestion = () => {
    if (!questionInput.question) return alert("Enter a question!");
    const newQuestions = [...quiz.questions, questionInput];
    setQuiz({ ...quiz, questions: newQuestions });
    setQuestionInput({ question: "", options: ["", "", "", ""], correct: 0 });
  };

  const handleSaveQuiz = async () => {
    if (!quiz.title || quiz.questions.length === 0)
      return alert("Please add a title and at least one question!");

    await addDoc(collection(db, "Quizzes"), {
      title: quiz.title,
      questions: quiz.questions,
      createdAt: new Date().toISOString(),
    });

    alert("🎯 Quiz added successfully!");
    setQuiz({ title: "", questions: [] });
    setActiveModal(null);
  };

  // -------------------------------
  // UI
  // -------------------------------
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md">
      <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.onClick}
            className="flex items-center justify-center gap-2 bg-gray-50 border border-gray-200 rounded-xl py-3 hover:bg-gray-100 transition"
          >
            {action.icon}
            <span className="text-sm font-medium">{action.label}</span>
          </button>
        ))}
      </div>

      {/* ✅ NOTES MODAL */}
      {activeModal === "notes" && (
        <Modal title="Upload Notes" onClose={() => setActiveModal(null)}>
          <input 
            type="file" 
            data-testid="file-upload-input"
            aria-label="Upload file"
            onChange={(e) => setNoteFile(e.target.files[0])} 
          />
          <button onClick={handleUploadNotes} className="btn-primary mt-3">Upload</button>
        </Modal>
      )}

      {/* ✅ FLASHCARD MODAL */}
      {activeModal === "flashcard" && (
        <Modal title="Add Flashcard" onClose={() => setActiveModal(null)}>
          <input
            type="text"
            placeholder="Question"
            className="input"
            value={flashcard.question}
            onChange={(e) => setFlashcard({ ...flashcard, question: e.target.value })}
          />
          <textarea
            placeholder="Answer"
            className="input mt-2"
            value={flashcard.answer}
            onChange={(e) => setFlashcard({ ...flashcard, answer: e.target.value })}
          />
          <button onClick={handleAddFlashcard} className="btn-primary mt-3">Save</button>
        </Modal>
      )}

      {/* ✅ QUIZ MODAL */}
      {activeModal === "quiz" && (
        <Modal title="Add New Quiz" onClose={() => setActiveModal(null)}>
          <input
            type="text"
            placeholder="Quiz Title"
            className="input"
            value={quiz.title}
            onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
          />

          <div className="mt-3">
            <input
              type="text"
              placeholder="Question"
              className="input"
              value={questionInput.question}
              onChange={(e) => setQuestionInput({ ...questionInput, question: e.target.value })}
            />
            {questionInput.options.map((opt, i) => (
              <input
                key={i}
                type="text"
                placeholder={`Option ${i + 1}`}
                className="input mt-2"
                value={opt}
                onChange={(e) => {
                  const newOptions = [...questionInput.options];
                  newOptions[i] = e.target.value;
                  setQuestionInput({ ...questionInput, options: newOptions });
                }}
              />
            ))}
            <select
              className="input mt-2"
              value={questionInput.correct}
              onChange={(e) => setQuestionInput({ ...questionInput, correct: parseInt(e.target.value) })}
            >
              <option value={0}>Correct Option: 1</option>
              <option value={1}>Correct Option: 2</option>
              <option value={2}>Correct Option: 3</option>
              <option value={3}>Correct Option: 4</option>
            </select>
            <button onClick={handleAddQuestion} className="btn-secondary mt-3">Add Question</button>
          </div>

          <button onClick={handleSaveQuiz} className="btn-primary mt-4 w-full">Save Quiz</button>
        </Modal>
      )}
    </div>
  );
}

// 🧩 Modal Component
function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative">
        <button onClick={onClose} className="absolute right-3 top-3 text-gray-500 hover:text-black">
          <X size={18} />
        </button>
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        {children}
      </div>
    </div>
  );
}
