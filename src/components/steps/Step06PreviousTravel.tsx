import React from 'react';
import { History, Plus, Trash2 } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, SelectField, TextAreaField, TextField, YesNoToggle } from '../FormControls';
import { t } from '../../i18n/translations';

export const Step06PreviousTravel: React.FC<StepProps> = ({ data, update, lang }) => {
  const addVisit = () => {
    update('previousVisits', [
      ...data.previousVisits,
      { id: `vis-${Date.now()}`, arrivalDate: '', lengthOfStay: '', unit: 'DAYS' },
    ]);
  };

  const removeVisit = (id: string) => {
    update(
      'previousVisits',
      data.previousVisits.filter((v) => v.id !== id)
    );
  };

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, 'Previous U.S. Visits & Visas', '既往赴美与签证历史')}
        icon={<History className="w-5 h-5" />}
      >
        <YesNoToggle
          question={t(lang, 'Have you ever been in the U.S.?', '您以前是否去过美国？')}
          value={data.everInUS}
          onChange={(v) => {
            update('everInUS', v);
            if (v === 'YES' && data.previousVisits.length === 0) {
              addVisit();
            }
          }}
          lang={lang}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t(lang, 'Previous U.S. Visits (Last 5)', '既往赴美记录（最近 5 次）')}
              </span>
              <button
                type="button"
                onClick={addVisit}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {t(lang, 'Add Visit', '添加记录')}
              </button>
            </div>
            {data.previousVisits.map((vis) => (
              <div
                key={vis.id}
                className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-white p-3.5 rounded-xl border border-slate-200 relative"
              >
                <TextField
                  label={t(lang, 'Date Arrived', '入境日期')}
                  type="date"
                  value={vis.arrivalDate}
                  onChange={(val) =>
                    update(
                      'previousVisits',
                      data.previousVisits.map((item) =>
                        item.id === vis.id ? { ...item, arrivalDate: val } : item
                      )
                    )
                  }
                />
                <TextField
                  label={t(lang, 'Length of Stay', '停留时长')}
                  type="number"
                  value={vis.lengthOfStay}
                  onChange={(val) =>
                    update(
                      'previousVisits',
                      data.previousVisits.map((item) =>
                        item.id === vis.id ? { ...item, lengthOfStay: val } : item
                      )
                    )
                  }
                />
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <SelectField
                      label={t(lang, 'Unit', '单位')}
                      value={vis.unit}
                      onChange={(val) =>
                        update(
                          'previousVisits',
                          data.previousVisits.map((item) =>
                            item.id === vis.id
                              ? { ...item, unit: val as typeof vis.unit }
                              : item
                          )
                        )
                      }
                      options={[
                        { value: 'DAYS', label: t(lang, 'Days', '天') },
                        { value: 'WEEKS', label: t(lang, 'Weeks', '周') },
                        { value: 'MONTHS', label: t(lang, 'Months', '月') },
                        { value: 'YEARS', label: t(lang, 'Years', '年') },
                      ]}
                    />
                  </div>
                  {data.previousVisits.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeVisit(vis.id)}
                      className="mb-2 text-rose-500 hover:text-rose-700 p-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </YesNoToggle>

        <YesNoToggle
          question={t(lang, 'Have you ever been issued a U.S. Visa?', '您是否曾获得过美国签证？')}
          value={data.everIssuedVisa}
          onChange={(v) => update('everIssuedVisa', v)}
          lang={lang}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label={t(lang, 'Date Last Visa Was Issued', '上次签发日期')}
              type="date"
              value={data.lastVisaDate}
              onChange={(v) => update('lastVisaDate', v)}
            />
            <TextField
              label={t(lang, 'Visa Number', '签证号码 (红色8位数字)')}
              value={data.lastVisaNumber}
              onChange={(v) => update('lastVisaNumber', v)}
              mono
              uppercase
            />
          </div>
          <YesNoToggle
            question={t(lang, 'Are you applying for the same type of visa?', '您本次申请的是否为同一类型的签证？')}
            value={data.sameTypeVisa}
            onChange={(v) => update('sameTypeVisa', v)}
            lang={lang}
          />
          <YesNoToggle
            question={t(lang, 'Have you been ten-printed?', '您是否曾采集过十指指纹？')}
            value={data.tenPrinted}
            onChange={(v) => update('tenPrinted', v)}
            lang={lang}
          />
        </YesNoToggle>

        <YesNoToggle
          question={t(
            lang,
            'Have you ever been refused a U.S. Visa, or been refused admission to the United States, or withdrawn your application for admission at the port of entry?',
            '您是否曾被拒签过美国签证、被拒绝入境美国，或在入境口岸撤回入境申请？'
          )}
          value={data.everRefusedVisa}
          onChange={(v) => update('everRefusedVisa', v)}
          lang={lang}
        >
          <TextAreaField
            label={t(lang, 'Please Explain', '请说明具体情况')}
            value={data.refusedExplanation}
            onChange={(v) => update('refusedExplanation', v)}
            required
          />
        </YesNoToggle>

        <YesNoToggle
          question={t(
            lang,
            'Has anyone ever filed an immigrant petition on your behalf with the United States Citizenship and Immigration Services?',
            '是否曾有人代表您向美国公民及移民服务局 (USCIS) 提交过移民申请？'
          )}
          value={data.immigrantPetitionFiled}
          onChange={(v) => update('immigrantPetitionFiled', v)}
          lang={lang}
        >
          <TextAreaField
            label={t(lang, 'Please Explain', '请说明具体情况')}
            value={data.immigrantPetitionExplanation}
            onChange={(v) => update('immigrantPetitionExplanation', v)}
            required
          />
        </YesNoToggle>
      </FormCard>
    </div>
  );
};
