import { NextResponse } from "next/server";
import { collection,  getDocs } from "firebase/firestore";
import { db } from "../../../lib/firebase.js";

// 📘 GET - Fetch all flashcards
export async function GET() {
  try {
    const querySnapshot = await getDocs(collection(db, "Flashcards"));
    const flashcards = querySnapshot.docs.map((doc) => ({
      FlashcardId: doc.id, // Firestore document ID
      Content: doc.data().Content,
      IsCompleted: doc.data().IsCompleted,
      ClassId: doc.data().ClassId,
    }));

    return NextResponse.json(flashcards);
  } catch (error) {
    console.error("Error fetching flashcards:", error);
    return NextResponse.json(
      { error: "Failed to fetch flashcards" },
      { status: 500 }
    );
  }
}
