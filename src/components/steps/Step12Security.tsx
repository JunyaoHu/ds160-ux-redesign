import React from 'react';
import { ShieldAlert, CheckCheck } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, TextAreaField, YesNoToggle } from '../FormControls';
import { SECURITY_BACKGROUND_QUESTIONS } from '../../data/sampleData';
import { t } from '../../i18n/translations';

const CATEGORY_LABELS = {
  health: { en: 'Part 1 · Health & Public Safety', zh: '第一部分 · 健康与公共卫生' },
  criminal: { en: 'Part 2 · Criminal History', zh: '第二部分 · 刑事犯罪记录' },
  security: { en: 'Part 3 · National Security', zh: '第三部分 · 国家安全与反恐' },
  immigration: { en: 'Part 4 · Immigration Compliance', zh: '第四部分 · 移民与签证合规' },
  misc: { en: 'Part 5 · Miscellaneous', zh: '第五部分 · 其他法定事项' },
} as const;

export const Step12Security: React.FC<StepProps> = ({ data, update, lang }) => {
  const categories = ['health', 'criminal', 'security', 'immigration', 'misc'] as const;

  const markAllNo = () => {
    const nextAnswers = { ...data.securityAnswers };
    SECURITY_BACKGROUND_QUESTIONS.forEach((q) => {
      if (!nextAnswers[q.id]) {
        nextAnswers[q.id] = 'NO';
      }
    });
    update('securityAnswers', nextAnswers);
  };

  return (
    <div className="animate-fade-slide">
      <div className="bg-neutral-50 border border-neutral-200 border-l-2 border-l-[#0F2942] p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-[#0F2942] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
            {t(
              lang,
              'Read each statutory question carefully and answer truthfully. Selecting "Yes" does not automatically disqualify you, but requires an explanation.',
              '请仔细阅读每项法定背景调查问题并如实作答。如选择“是”，请在展开框中补充客观说明。'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={markAllNo}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-neutral-100 text-neutral-800 border border-neutral-300 text-xs font-medium shrink-0 transition-colors cursor-pointer"
        >
          <CheckCheck className="w-3.5 h-3.5" />
          {t(lang, 'Mark Unanswered as "No"', '未填项一键设为“否”')}
        </button>
      </div>

      {categories.map((cat) => {
        const items = SECURITY_BACKGROUND_QUESTIONS.filter((q) => q.category === cat);
        return (
          <FormCard
            key={cat}
            title={lang === 'zh' ? CATEGORY_LABELS[cat].zh : CATEGORY_LABELS[cat].en}
          >
            <div className="space-y-3">
              {items.map((q) => (
                <YesNoToggle
                  key={q.id}
                  question={lang === 'zh' ? q.zh : q.en}
                  value={data.securityAnswers[q.id] || ''}
                  onChange={(val) =>
                    update('securityAnswers', { ...data.securityAnswers, [q.id]: val })
                  }
                  lang={lang}
                >
                  <TextAreaField
                    label={t(lang, 'Please Provide Full Explanation', '请详细说明情况')}
                    value={data.securityExplanations[q.id] || ''}
                    onChange={(val) =>
                      update('securityExplanations', { ...data.securityExplanations, [q.id]: val })
                    }
                    required
                  />
                </YesNoToggle>
              ))}
            </div>
          </FormCard>
        );
      })}
    </div>
  );
};
