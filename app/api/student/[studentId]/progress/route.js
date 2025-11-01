import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../../../lib/firebase.js";

export async function GET(req, { params }) {
  const { studentId } = params;

  try {
    const querySnapshot = await getDocs(collection(db, `Students/${studentId}/Progress`));

    const progress = querySnapshot.docs.map((doc) => ({
      ProgressId: doc.id, // Firestore doc ID (optional but useful)
      ContentId: doc.data().ContentId,
      ContentType: doc.data().ContentType,
      Score: doc.data().Score,
    }));

    return NextResponse.json(progress);
  } catch (error) {
    console.error("Error fetching progress:", error);
    return NextResponse.json(
      { error: "Failed to fetch progress" },
      { status: 500 }
    );
  }
}
