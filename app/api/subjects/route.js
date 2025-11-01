import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../lib/firebase.js";

export async function GET() {
    try{
        const querySnapshot = await getDocs(collection(db, "Subjects"));
        const subjects = querySnapshot.docs.map((doc) => ({
            SubjectId: doc.id,   // Firestore document ID
            SubjectName: doc.data().SubjectName,
        }));
        return NextResponse.json(subjects);
    }catch (error) {
    console.error("Error fetching flashcards:", error);
    return NextResponse.json({ error: "Failed to fetch flashcards" }, { status: 500 });
  }
}
