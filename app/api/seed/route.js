import { seedFirestore } from "@/lib/seedData";

export async function GET() {
  await seedFirestore();
  return Response.json({ message: "Data seeded successfully!" });
}
