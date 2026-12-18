import React from 'react';
import { BookOpen } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, SelectField, TextAreaField, TextField, YesNoToggle } from '../FormControls';
import { t, UI_TEXT } from '../../i18n/translations';

export const Step08Passport: React.FC<StepProps> = ({ data, update, lang }) => {
  const ui = UI_TEXT[lang];

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, 'Passport / Travel Document Details', '护照 / 旅行证件详情')}
        icon={<BookOpen className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectField
            label={t(lang, 'Passport / Travel Document Type', '护照/旅行证件类型')}
            value={data.passportType}
            onChange={(v) => update('passportType', v as typeof data.passportType)}
            required
            options={[
              { value: 'REGULAR', label: t(lang, 'REGULAR', '普通护照 (REGULAR)') },
              { value: 'OFFICIAL', label: t(lang, 'OFFICIAL', '公务护照 (OFFICIAL)') },
              { value: 'DIPLOMATIC', label: t(lang, 'DIPLOMATIC', '外交护照 (DIPLOMATIC)') },
              { value: 'OTHER', label: t(lang, 'OTHER', '其他旅行证件 (OTHER)') },
            ]}
          />
          <TextField
            label={t(lang, 'Passport / Travel Document Number', '护照号码')}
            value={data.passportNumber}
            onChange={(v) => update('passportNumber', v)}
            placeholder="e.g. EJ8294105"
            uppercase
            mono
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={t(lang, 'Passport Book Number', '护照本编号 (Book Number)')}
            value={data.passportBookNumber}
            onChange={(v) => update('passportBookNumber', v)}
            mono
            naLabel={ui.dna}
            naChecked={data.passportBookNumberNA}
            onNaChange={(c) => update('passportBookNumberNA', c)}
            hint={t(
              lang,
              'Chinese passports generally do not have a Passport Book Number — check "Does Not Apply".',
              '中国护照通常没有单独的护照本编号 (Book Number)，勾选“不适用”即可。'
            )}
          />
          <TextField
            label={t(lang, 'Country / Authority that Issued Passport', '护照签发国家/机构')}
            value={data.passportIssuingCountry}
            onChange={(v) => update('passportIssuingCountry', v)}
            uppercase
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label={t(lang, 'Where Issued — City', '签发城市')}
            value={data.passportIssuedCity}
            onChange={(v) => update('passportIssuedCity', v)}
            uppercase
            required
          />
          <TextField
            label={t(lang, 'Where Issued — State / Province', '签发省/州')}
            value={data.passportIssuedState}
            onChange={(v) => update('passportIssuedState', v)}
            uppercase
          />
          <TextField
            label={t(lang, 'Where Issued — Country', '签发国家')}
            value={data.passportIssuedCountry}
            onChange={(v) => update('passportIssuedCountry', v)}
            uppercase
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={t(lang, 'Issuance Date', '签发日期')}
            type="date"
            value={data.passportIssueDate}
            onChange={(v) => update('passportIssueDate', v)}
            required
          />
          <TextField
            label={t(lang, 'Expiration Date', '有效期至')}
            type="date"
            value={data.passportExpiryDate}
            onChange={(v) => update('passportExpiryDate', v)}
            required
          />
        </div>

        <YesNoToggle
          question={t(
            lang,
            'Have you ever lost a passport or had one stolen?',
            '您是否曾经遗失过护照或护照曾被盗？'
          )}
          value={data.passportLostOrStolen}
          onChange={(v) => update('passportLostOrStolen', v)}
          lang={lang}
        >
          <TextAreaField
            label={t(lang, 'Lost/Stolen Passport Number & Explanation', '请说明遗失/被盗护照号及经过')}
            value={data.passportLostExplanation}
            onChange={(v) => update('passportLostExplanation', v)}
            required
          />
        </YesNoToggle>
      </FormCard>
    </div>
  );
};
