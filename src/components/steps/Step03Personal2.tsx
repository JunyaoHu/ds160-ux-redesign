import React from 'react';
import { Globe, CreditCard } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, TextField, YesNoToggle } from '../FormControls';
import { t, UI_TEXT } from '../../i18n/translations';

export const Step03Personal2: React.FC<StepProps> = ({ data, update, lang }) => {
  const ui = UI_TEXT[lang];

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, 'Nationality & Residency', '国籍与永久居留权')}
        icon={<Globe className="w-5 h-5" />}
      >
        <TextField
          label={t(lang, 'Country / Region of Origin (Nationality)', '国籍 / 原属国家或地区')}
          value={data.nationality}
          onChange={(v) => update('nationality', v)}
          placeholder="e.g. CHINA"
          uppercase
          required
        />

        <YesNoToggle
          question={t(
            lang,
            'Do you hold or have you held any nationality other than the one indicated above?',
            '您目前或曾经是否持有上述国籍以外的其他国家/地区国籍？'
          )}
          value={data.otherNationality}
          onChange={(v) => update('otherNationality', v)}
          lang={lang}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label={t(lang, 'Other Country/Region of Nationality', '其他国籍国家/地区')}
              value={data.otherNationalityCountry}
              onChange={(v) => update('otherNationalityCountry', v)}
              uppercase
              required
            />
            <TextField
              label={t(lang, 'Passport Number (if applicable)', '该国护照号码（如有）')}
              value={data.otherNationalityPassport}
              onChange={(v) => update('otherNationalityPassport', v)}
              uppercase
              mono
            />
          </div>
        </YesNoToggle>

        <YesNoToggle
          question={t(
            lang,
            'Are you a permanent resident of a country/region other than your country/region of origin?',
            '您是否是除原国籍以外其他国家/地区的永久居民（如绿卡/枫叶卡等）？'
          )}
          value={data.permanentResidentOther}
          onChange={(v) => update('permanentResidentOther', v)}
          lang={lang}
        >
          <TextField
            label={t(lang, 'Country / Region of Permanent Residence', '永久居留国家/地区')}
            value={data.permanentResidentCountry}
            onChange={(v) => update('permanentResidentCountry', v)}
            uppercase
            required
          />
        </YesNoToggle>
      </FormCard>

      <FormCard
        title={t(lang, 'Identification Numbers', '国家身份识别号码')}
        icon={<CreditCard className="w-5 h-5" />}
      >
        <TextField
          label={t(lang, 'National Identification Number', '身份证号码 (National ID)')}
          value={data.nationalId}
          onChange={(v) => update('nationalId', v)}
          placeholder="e.g. 11010820020518321X"
          uppercase
          mono
          required
          naLabel={ui.dna}
          naChecked={data.nationalIdNA}
          onNaChange={(c) => update('nationalIdNA', c)}
          hint={t(
            lang,
            'For Chinese citizens, enter your 18-digit Resident Identity Card number.',
            '中国大陆居民请填写 18 位居民身份证号码。'
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={t(lang, 'U.S. Social Security Number', '美国社会安全号 (SSN)')}
            value={data.usSsn}
            onChange={(v) => update('usSsn', v)}
            placeholder="XXX-XX-XXXX"
            mono
            naLabel={ui.dna}
            naChecked={data.usSsnNA}
            onNaChange={(c) => update('usSsnNA', c)}
          />
          <TextField
            label={t(lang, 'U.S. Taxpayer ID Number', '美国纳税人识别号 (ITIN)')}
            value={data.usTaxId}
            onChange={(v) => update('usTaxId', v)}
            placeholder="9XX-XX-XXXX"
            mono
            naLabel={ui.dna}
            naChecked={data.usTaxIdNA}
            onNaChange={(c) => update('usTaxIdNA', c)}
          />
        </div>
      </FormCard>
    </div>
  );
};
