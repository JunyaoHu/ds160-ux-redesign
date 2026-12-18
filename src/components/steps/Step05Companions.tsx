import React from 'react';
import { Users, Plus, Trash2 } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, SelectField, TextField, YesNoToggle } from '../FormControls';
import { t } from '../../i18n/translations';

export const Step05Companions: React.FC<StepProps> = ({ data, update, lang }) => {
  const addCompanion = () => {
    update('companions', [
      ...data.companions,
      { id: `comp-${Date.now()}`, surnames: '', givenNames: '', relationship: 'FRIEND' },
    ]);
  };

  const removeCompanion = (id: string) => {
    update(
      'companions',
      data.companions.filter((c) => c.id !== id)
    );
  };

  const updateCompanion = (id: string, key: 'surnames' | 'givenNames' | 'relationship', val: string) => {
    update(
      'companions',
      data.companions.map((c) => (c.id === id ? { ...c, [key]: val } : c))
    );
  };

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, 'Travel Companions Information', '同行人员信息')}
        icon={<Users className="w-5 h-5" />}
      >
        <YesNoToggle
          question={t(
            lang,
            'Are there other persons traveling with you?',
            '是否有其他人与您一同赴美？'
          )}
          value={data.travelingWithOthers}
          onChange={(v) => {
            update('travelingWithOthers', v);
            if (v === 'YES' && data.companions.length === 0) {
              update('companions', [
                { id: `comp-${Date.now()}`, surnames: '', givenNames: '', relationship: 'FAMILY' },
              ]);
            }
          }}
          lang={lang}
        >
          <YesNoToggle
            question={t(
              lang,
              'Are you traveling as part of a group or organization?',
              '您是否作为某个团体或组织的一部分（如旅行团、学术代表团）同行？'
            )}
            value={data.travelingAsGroup}
            onChange={(v) => update('travelingAsGroup', v)}
            lang={lang}
          >
            <TextField
              label={t(lang, 'Group / Organization Name', '团体或组织名称')}
              value={data.groupName}
              onChange={(v) => update('groupName', v)}
              uppercase
              required
            />
          </YesNoToggle>

          {data.travelingAsGroup !== 'YES' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t(lang, 'Companion List', '同行人列表')}
                </span>
                <button
                  type="button"
                  onClick={addCompanion}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {t(lang, 'Add Companion', '添加同行人')}
                </button>
              </div>

              {data.companions.map((comp, idx) => (
                <div
                  key={comp.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      {t(lang, `Companion #${idx + 1}`, `同行人 #${idx + 1}`)}
                    </span>
                    {data.companions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeCompanion(comp.id)}
                        className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <TextField
                      label={t(lang, 'Surnames', '姓')}
                      value={comp.surnames}
                      onChange={(v) => updateCompanion(comp.id, 'surnames', v)}
                      uppercase
                      required
                    />
                    <TextField
                      label={t(lang, 'Given Names', '名')}
                      value={comp.givenNames}
                      onChange={(v) => updateCompanion(comp.id, 'givenNames', v)}
                      uppercase
                      required
                    />
                    <SelectField
                      label={t(lang, 'Relationship', '与您的关系')}
                      value={comp.relationship}
                      onChange={(v) => updateCompanion(comp.id, 'relationship', v)}
                      options={[
                        { value: 'SPOUSE', label: t(lang, 'SPOUSE', '配偶') },
                        { value: 'CHILD', label: t(lang, 'CHILD', '子女') },
                        { value: 'PARENT', label: t(lang, 'PARENT', '父母') },
                        { value: 'FRIEND', label: t(lang, 'FRIEND', '朋友') },
                        { value: 'BUSINESS_ASSOCIATE', label: t(lang, 'BUSINESS ASSOCIATE', '商务伙伴/同事') },
                        { value: 'OTHER', label: t(lang, 'OTHER', '其他') },
                      ]}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </YesNoToggle>
      </FormCard>
    </div>
  );
};
