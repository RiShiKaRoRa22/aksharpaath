import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../lib/firebase.js";

export async function GET() {
    try{
        const querySnapshot = await getDocs(collection(db, "QuizQuestion"));
        const quizQuestion = querySnapshot.docs.map((doc) => ({
            QuizId: doc.id,   // Firestore document ID
            QuestionId: doc.data().QuestionId,
           
        }));
        return NextResponse.json(quizQuestion);
    }catch (error) {
    console.error("Error fetching flashcards:", error);
    return NextResponse.json({ error: "Failed to fetch flashcards" }, { status: 500 });
  }
}
