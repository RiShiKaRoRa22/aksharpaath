import { NextResponse } from "next/server";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../../../lib/firebase.js";

// 📘 GET - Fetch all quizzes
export async function GET() {
  try {
    const querySnapshot = await getDocs(collection(db, "Quizzes"));
    const quizzes = querySnapshot.docs.map((doc) => ({
      QuizId: doc.id, // Firestore document ID
      QuizName: doc.data().QuizName,
      SubjectId: doc.data().SubjectId,
      ClassId: doc.data().ClassId,
    }));

    return NextResponse.json(quizzes);
  } catch (error) {
    console.error("Error fetching quizzes:", error);
    return NextResponse.json(
      { error: "Failed to fetch quizzes" },
      { status: 500 }
    );
  }
}

// 📗 POST - Add a new quiz
export async function POST(req) {
  try {
    const { QuizTitle, SubjectId, IsCompleted = false } = await req.json();

    // ✅ Validate required fields
    if (!QuizTitle || !SubjectId) {
      return NextResponse.json(
        { error: "QuizTitle and SubjectId are required" },
        { status: 400 }
      );
    }

    // ✅ Add quiz to Firestore
    const docRef = await addDoc(collection(db, "Quizzes"), {
      QuizTitle,
      SubjectId,
      IsCompleted,
    });

    return NextResponse.json({
      success: true,
      id: docRef.id,
      message: "Quiz added successfully!",
    });
  } catch (error) {
    console.error("Error adding quiz:", error);
    return NextResponse.json(
      { error: "Failed to add quiz" },
      { status: 500 }
    );
  }
}
