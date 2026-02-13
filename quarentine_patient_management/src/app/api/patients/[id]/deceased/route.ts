import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../../../../lib/db";
import { Patient } from "../../../../../../models/Patient";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const patient = await Patient.findById(id);
  if (!patient) return NextResponse.json({ error: "Not found" }, { status: 404 });
  patient.status = "deceased";
  await patient.save();
  return NextResponse.json(patient);
}
