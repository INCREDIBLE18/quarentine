import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../../../../lib/db";
import { Patient } from "../../../../../../models/Patient";
import { hasThreeConsecutiveNoFeverDays } from "../../../../../../lib/patientLogic";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await connectDB();
  const patient = await Patient.findById(id);
  if (!patient) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!hasThreeConsecutiveNoFeverDays(patient.temperatures)) {
    return NextResponse.json({ error: "Not eligible for discharge" }, { status: 409 });
  }
  patient.status = "discharged";
  await patient.save();
  return NextResponse.json(patient);
}
