import React from 'react';
import { HeartHandshake } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, SelectField, TextField, YesNoToggle } from '../FormControls';
import { t, UI_TEXT } from '../../i18n/translations';

export const Step10Family: React.FC<StepProps> = ({ data, update, lang }) => {
  const ui = UI_TEXT[lang];

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, "Father's Information", '父亲信息')}
        icon={<HeartHandshake className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label={t(lang, "Father's Surnames", '父亲姓氏')}
            value={data.fatherSurnames}
            onChange={(v) => update('fatherSurnames', v)}
            uppercase
            required
          />
          <TextField
            label={t(lang, "Father's Given Names", '父亲名字')}
            value={data.fatherGivenNames}
            onChange={(v) => update('fatherGivenNames', v)}
            uppercase
            required
          />
          <TextField
            label={t(lang, 'Date of Birth', '出生日期')}
            type="date"
            value={data.fatherDob}
            onChange={(v) => update('fatherDob', v)}
            naLabel={ui.dk}
            naChecked={data.fatherDobDK}
            onNaChange={(c) => update('fatherDobDK', c)}
          />
        </div>

        <YesNoToggle
          question={t(lang, 'Is your father in the U.S.?', '您的父亲目前是否在美国？')}
          value={data.fatherInUS}
          onChange={(v) => update('fatherInUS', v)}
          lang={lang}
        >
          <SelectField
            label={t(lang, "Father's U.S. Status", '父亲在美身份状态')}
            value={data.fatherUSStatus}
            onChange={(v) => update('fatherUSStatus', v)}
            options={[
              { value: 'US_CITIZEN', label: t(lang, 'U.S. CITIZEN', '美国公民') },
              { value: 'LPR', label: t(lang, 'U.S. LEGAL PERMANENT RESIDENT (LPR)', '美国永久居民 (绿卡)') },
              { value: 'NONIMMIGRANT', label: t(lang, 'NONIMMIGRANT', '非移民签证持有者') },
              { value: 'OTHER', label: t(lang, 'OTHER / DO NOT KNOW', '其他 / 不清楚') },
            ]}
          />
        </YesNoToggle>
      </FormCard>

      <FormCard
        title={t(lang, "Mother's Information", '母亲信息')}
        icon={<HeartHandshake className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label={t(lang, "Mother's Surnames", '母亲姓氏')}
            value={data.motherSurnames}
            onChange={(v) => update('motherSurnames', v)}
            uppercase
            required
          />
          <TextField
            label={t(lang, "Mother's Given Names", '母亲名字')}
            value={data.motherGivenNames}
            onChange={(v) => update('motherGivenNames', v)}
            uppercase
            required
          />
          <TextField
            label={t(lang, 'Date of Birth', '出生日期')}
            type="date"
            value={data.motherDob}
            onChange={(v) => update('motherDob', v)}
            naLabel={ui.dk}
            naChecked={data.motherDobDK}
            onNaChange={(c) => update('motherDobDK', c)}
          />
        </div>

        <YesNoToggle
          question={t(lang, 'Is your mother in the U.S.?', '您的母亲目前是否在美国？')}
          value={data.motherInUS}
          onChange={(v) => update('motherInUS', v)}
          lang={lang}
        >
          <SelectField
            label={t(lang, "Mother's U.S. Status", '母亲在美身份状态')}
            value={data.motherUSStatus}
            onChange={(v) => update('motherUSStatus', v)}
            options={[
              { value: 'US_CITIZEN', label: t(lang, 'U.S. CITIZEN', '美国公民') },
              { value: 'LPR', label: t(lang, 'U.S. LEGAL PERMANENT RESIDENT (LPR)', '美国永久居民 (绿卡)') },
              { value: 'NONIMMIGRANT', label: t(lang, 'NONIMMIGRANT', '非移民签证持有者') },
              { value: 'OTHER', label: t(lang, 'OTHER / DO NOT KNOW', '其他 / 不清楚') },
            ]}
          />
        </YesNoToggle>
      </FormCard>

      <FormCard title={t(lang, 'Immediate Relatives in the U.S.', '在美直系亲属')}>
        <YesNoToggle
          question={t(
            lang,
            'Do you have any immediate relatives, not including parents, in the United States? (Spouse, Fiancé, Child, Sibling)',
            '除父母外，您在美国是否有直系亲属？（如配偶、未婚夫/妻、子女、兄弟姐妹）'
          )}
          value={data.immediateRelativesInUS}
          onChange={(v) => update('immediateRelativesInUS', v)}
          lang={lang}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TextField
              label={t(lang, 'Relative Full Name', '亲属姓名')}
              value={data.relativeInUSName}
              onChange={(v) => update('relativeInUSName', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'Relationship', '关系')}
              value={data.relativeInUSRelationship}
              onChange={(v) => update('relativeInUSRelationship', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'U.S. Status', '在美身份')}
              value={data.relativeInUSStatus}
              onChange={(v) => update('relativeInUSStatus', v)}
              uppercase
            />
          </div>
        </YesNoToggle>
      </FormCard>

      {data.maritalStatus === 'MARRIED' && (
        <FormCard title={t(lang, "Spouse's Information", '配偶信息')}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TextField
              label={t(lang, "Spouse's Surnames", '配偶姓氏')}
              value={data.spouseSurnames}
              onChange={(v) => update('spouseSurnames', v)}
              uppercase
              required
            />
            <TextField
              label={t(lang, "Spouse's Given Names", '配偶名字')}
              value={data.spouseGivenNames}
              onChange={(v) => update('spouseGivenNames', v)}
              uppercase
              required
            />
            <TextField
              label={t(lang, 'Date of Birth', '出生日期')}
              type="date"
              value={data.spouseDob}
              onChange={(v) => update('spouseDob', v)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TextField
              label={t(lang, 'Nationality', '国籍')}
              value={data.spouseNationality}
              onChange={(v) => update('spouseNationality', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'Birth City', '出生城市')}
              value={data.spouseBirthCity}
              onChange={(v) => update('spouseBirthCity', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'Birth Country', '出生国家')}
              value={data.spouseBirthCountry}
              onChange={(v) => update('spouseBirthCountry', v)}
              uppercase
            />
          </div>
        </FormCard>
      )}
    </div>
  );
};
