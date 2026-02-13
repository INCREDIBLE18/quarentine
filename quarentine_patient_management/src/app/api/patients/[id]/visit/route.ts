import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../../../../lib/db";
import { Patient } from "../../../../../../models/Patient";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const patient = await Patient.findById(id);
  if (!patient) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const today = new Date().toISOString().slice(0, 10);
  const hasTempToday = patient.temperatures.some((t: any) => t.date.toISOString().slice(0, 10) === today);
  if (!hasTempToday) {
    return NextResponse.json({ error: "No temperature recorded today" }, { status: 409 });
  }
  patient.doctorVisitedToday = true;
  await patient.save();
  return NextResponse.json(patient);
}
