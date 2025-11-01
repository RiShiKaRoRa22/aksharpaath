import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../lib/firebase.js";

export async function GET() {
  try {
    const querySnapshot = await getDocs(collection(db, "Students"));
    const students = querySnapshot.docs.map((doc) => ({
      StudentId: doc.data().StudentId,
      StudentName: doc.data().StudentName,
      ClassId: doc.data().ClassId,
      Duration: doc.data().Duration,
      StartTime: doc.data().StartTime,
      EndTime: doc.data().EndTime,
      Password: doc.data().Password,
      Date: doc.data().Date,
    }));

    return NextResponse.json(students);
  } catch (error) {
    console.error("Error fetching students:", error);
    return NextResponse.json(
      { error: "Failed to fetch students" },
      { status: 500 }
    );
  }
}
