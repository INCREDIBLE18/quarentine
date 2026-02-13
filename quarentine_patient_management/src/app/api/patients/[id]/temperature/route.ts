import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "../../../../../../lib/db";
import { Patient } from "../../../../../../models/Patient";
import { z } from "zod";

const tempSchema = z.object({
  value: z.number().min(35).max(42),
  date: z.string().datetime(),
});

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const body = await req.json();
  const parse = tempSchema.safeParse(body);
  if (!parse.success) {
    return NextResponse.json({ error: parse.error.flatten() }, { status: 400 });
  }
  const { id } = await params;
  const patient = await Patient.findById(id);
  if (!patient) return NextResponse.json({ error: "Not found" }, { status: 404 });
  // Only 1 temp per day
  if (patient.temperatures.some((t: any) => t.date.toISOString().slice(0, 10) === body.date.slice(0, 10))) {
    return NextResponse.json({ error: "Temperature already recorded for this day" }, { status: 409 });
  }
  patient.temperatures.push({ value: body.value, date: body.date });
  await patient.save();
  return NextResponse.json(patient);
}
