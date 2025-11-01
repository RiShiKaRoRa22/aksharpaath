import { NextResponse } from "next/server";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../../../lib/firebase.js";

// 📘 GET - Fetch all questions
export async function GET() {
  try {
    const querySnapshot = await getDocs(collection(db, "Questions"));
    const questions = querySnapshot.docs.map((doc) => ({
      QuestionId: doc.id, // Firestore document ID
      QuestionText: doc.data().QuestionText,
      QuizId: doc.data().QuizId,
    }));

    return NextResponse.json(questions);
  } catch (error) {
    console.error("Error fetching questions:", error);
    return NextResponse.json(
      { error: "Failed to fetch questions" },
      { status: 500 }
    );
  }
}

// 📗 POST - Add a new question
export async function POST(req) {
  try {
    const { QuestionText, QuizId } = await req.json();

    // ✅ Validation
    if (!QuestionText || !QuizId) {
      return NextResponse.json(
        { error: "Both QuestionText and QuizId are required" },
        { status: 400 }
      );
    }

    // ✅ Add question to Firestore
    const docRef = await addDoc(collection(db, "Questions"), {
      QuestionText,
      QuizId,
    });

    return NextResponse.json({
      success: true,
      id: docRef.id,
      message: "Question added successfully!",
    });
  } catch (error) {
    console.error("Error adding question:", error);
    return NextResponse.json(
      { error: "Failed to add question" },
      { status: 500 }
    );
  }
}
