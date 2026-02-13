import mongoose, { Schema, Document, Model } from "mongoose";

export interface TemperatureRecord {
  date: Date;
  value: number;
}

export type Patient = {
  name: string;
  age: number;
  roomNumber: number;
  admittedDate: string | Date;
  status: "under-treatment" | "ready-for-discharge" | "discharged" | "deceased";
  temperatures: TemperatureRecord[];
  doctorVisitedToday: boolean;
};

export interface PatientDocument extends Document, Patient {}

const TemperatureSchema = new Schema<TemperatureRecord>({
  date: { type: Date, required: true },
  value: { type: Number, required: true },
});

const PatientSchema = new Schema<PatientDocument>({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  roomNumber: { type: Number, required: true },
  admittedDate: { type: Date, required: true },
  status: {
    type: String,
    enum: ["under-treatment", "ready-for-discharge", "discharged", "deceased"],
    required: true,
  },
  temperatures: { type: [TemperatureSchema], default: [] },
  doctorVisitedToday: { type: Boolean, default: false },
}, { timestamps: true });

export const Patient: Model<PatientDocument> =
  mongoose.models.Patient || mongoose.model<PatientDocument>("Patient", PatientSchema);
