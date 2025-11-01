import { NextResponse } from "next/server";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../../../lib/firebase.js";

// 📘 GET - Fetch all options
export async function GET() {
  try {
    const querySnapshot = await getDocs(collection(db, "Options"));
    const options = querySnapshot.docs.map((doc) => ({
      OptionId: doc.id, // Firestore document ID
      Option: doc.data().Option,
      QuestionId: doc.data().QuestionId,
      IsCorrect: doc.data().IsCorrect,
    }));

    return NextResponse.json(options);
  } catch (error) {
    console.error("Error fetching options:", error);
    return NextResponse.json(
      { error: "Failed to fetch options" },
      { status: 500 }
    );
  }
}

// 📗 POST - Add a new option
export async function POST(req) {
  try {
    const { Option, QuestionId, IsCorrect = false } = await req.json();

    // ✅ Basic validation
    if (!Option || !QuestionId) {
      return NextResponse.json(
        { error: "Option and QuestionId are required" },
        { status: 400 }
      );
    }

    // ✅ Add new option to Firestore
    const docRef = await addDoc(collection(db, "Options"), {
      Option,
      QuestionId,
      IsCorrect,
    });

    return NextResponse.json({
      success: true,
      id: docRef.id,
      message: "Option added successfully!",
    });
  } catch (error) {
    console.error("Error adding option:", error);
    return NextResponse.json(
      { error: "Failed to add option" },
      { status: 500 }
    );
  }
}
