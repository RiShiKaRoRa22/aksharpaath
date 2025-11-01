import { NextResponse } from "next/server";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../../../lib/firebase.js";

// 📘 GET - Fetch all notes
export async function GET() {
  try {
    const querySnapshot = await getDocs(collection(db, "Notes"));
    const notes = querySnapshot.docs.map((doc) => ({
      NotesId: doc.id, // Firestore document ID
      Content: doc.data().Content,
      Title: doc.data().Title,
      SubjectId: doc.data().SubjectId,
      IsCompleted: doc.data().IsCompleted,
      ClassId: doc.data().ClassId,
    }));

    return NextResponse.json(notes);
  } catch (error) {
    console.error("Error fetching notes:", error);
    return NextResponse.json(
      { error: "Failed to fetch notes" },
      { status: 500 }
    );
  }
}

// 📗 POST - Add a new note
export async function POST(req) {
  try {
    const { Title, Content, SubjectId, IsCompleted = false } = await req.json();

    // ✅ Validation
    if (!Title || !Content || !SubjectId) {
      return NextResponse.json(
        { error: "Title, Content, and SubjectId are required" },
        { status: 400 }
      );
    }

    // ✅ Add to Firestore
    const docRef = await addDoc(collection(db, "Notes"), {
      Title,
      Content,
      SubjectId,
      IsCompleted,
    });

    return NextResponse.json({
      success: true,
      id: docRef.id,
      message: "Note added successfully!",
    });
  } catch (error) {
    console.error("Error adding note:", error);
    return NextResponse.json(
      { error: "Failed to add note" },
      { status: 500 }
    );
  }
}
