import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../../lib/db";
import { Patient } from "../../../../models/Patient";
import { z } from "zod";

const patientSchema = z.object({
  name: z.string(),
  age: z.number().int().min(0),
  roomNumber: z.number().int().min(1),
  admittedDate: z.string().datetime(),
  status: z.enum(["under-treatment", "ready-for-discharge", "discharged", "deceased"]),
  temperatures: z.array(z.object({ date: z.string().datetime(), value: z.number() })),
  doctorVisitedToday: z.boolean(),
});

export async function GET() {
  await connectDB();
  const patients = await Patient.find().lean();
  return NextResponse.json(patients);
}

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const parse = patientSchema.safeParse(body);
  if (!parse.success) {
    return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });
  }
  // Room capacity and duplicate room check
  const count = await Patient.countDocuments({ status: { $ne: "discharged" } });
  if (count >= 74) {
    return NextResponse.json({ error: "Room capacity full" }, { status: 409 });
  }
  const exists = await Patient.findOne({ roomNumber: body.roomNumber, status: { $ne: "discharged" } });
  if (exists) {
    return NextResponse.json({ error: "Room number already occupied" }, { status: 409 });
  }
  const patient = await Patient.create(body);
  return NextResponse.json(patient, { status: 201 });
}
