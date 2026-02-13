export type TemperatureRecord = {
  date: string;
  value: number;
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  roomNumber: number;
  status: "under-treatment" | "ready-for-discharge" | "discharged" | "deceased";
  temperatures: TemperatureRecord[];
  doctorVisitedToday: boolean;
  admittedDate: string;
};
