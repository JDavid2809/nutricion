import { StatusDot } from '../../../components/ui/StatusDot';
import type { NutritionalAssessment } from '../../../types/assessment';
import { calculateBmi, getBmiClassification } from '../utils/bmi';

interface AssessmentSpecCardProps {
  assessment: NutritionalAssessment;
}

/** Spacious floating evaluation card with refined weight scale and 3 clean columns. */
export const AssessmentSpecCard: React.FC<AssessmentSpecCardProps> = ({ assessment }) => {
  const bmi = calculateBmi(assessment.weightKg, assessment.heightCm);
  const classification = getBmiClassification(bmi);

  return (
    <article className="surface-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="m-0 text-sm font-bold text-ink">{assessment.patientName}</h3>
          <p className="m-0 mt-0.5 text-xs text-ink-muted">{assessment.goal}</p>
        </div>
        <StatusDot label={`IMC ${bmi.toFixed(1)} · ${classification.category}`} tone={classification.tone} />
      </div>

      <div className="mt-4 flex items-baseline justify-between border-b border-hairline pb-4">
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono text-[24px] leading-none font-medium text-ink tabular-nums">
            {assessment.weightKg.toFixed(1)}
          </span>
          <span className="text-xs font-medium text-ink-muted">kg</span>
        </div>
        <span className="text-[11px] font-medium text-ink-muted">{assessment.date}</span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        <div>
          <span className="block text-[11px] text-ink-muted">% Grasa</span>
          <strong className="mt-0.5 block font-mono text-sm font-medium text-secondary tabular-nums">
            {assessment.bodyFatPct}%
          </strong>
        </div>
        <div className="border-x border-hairline">
          <span className="block text-[11px] text-ink-muted">Cintura</span>
          <strong className="mt-0.5 block font-mono text-sm font-medium text-ink tabular-nums">
            {assessment.waistCm} cm
          </strong>
        </div>
        <div>
          <span className="block text-[11px] text-ink-muted">Meta diaria</span>
          <strong className="mt-0.5 block font-mono text-sm font-medium text-primary tabular-nums">
            {assessment.targetCalories}
          </strong>
        </div>
      </div>
    </article>
  );
};
