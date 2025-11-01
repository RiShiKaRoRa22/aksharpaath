import { db } from "../../../../lib/firebase.js";
import { doc, getDoc } from "firebase/firestore";
import { NextResponse } from "next/server";

// 📘 GET - Fetch one student by ID
export async function GET(req, { params }) {
  const { studentId } = params;

  try {
    const studentRef = doc(db, "Students", studentId);
    const snapshot = await getDoc(studentRef);

    if (!snapshot.exists()) {
      return NextResponse.json(
        { success: false, error: "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      student: { id: snapshot.id, ...snapshot.data() },
    });
  } catch (error) {
    console.error("Error fetching student:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}