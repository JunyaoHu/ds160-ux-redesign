import type { DS160Data, Language, StepId } from '../../types/ds160';

export interface StepProps {
  data: DS160Data;
  update: <K extends keyof DS160Data>(field: K, value: DS160Data[K]) => void;
  lang: Language;
  onJumpToStep?: (stepId: StepId) => void;
}
