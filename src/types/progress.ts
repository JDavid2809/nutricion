export interface WeightPoint {
  weekLabel: string;
  weightKg: number;
}

export interface GoalMetric {
  id: string;
  label: string;
  currentLabel: string;
  targetLabel: string;
  progressPct: number;
  tone: 'primary' | 'cyan' | 'lime';
}

export interface PatientProgressSummary {
  patientId: string;
  patientName: string;
  goalTitle: string;
  startWeightKg: number;
  currentWeightKg: number;
  targetWeightKg: number;
  weightHistory: WeightPoint[];
  metrics: GoalMetric[];
}
