import React from 'react';
import { User, Calendar } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, SelectField, TextField, YesNoToggle } from '../FormControls';
import { t, UI_TEXT } from '../../i18n/translations';

export const Step02Personal1: React.FC<StepProps> = ({ data, update, lang }) => {
  const ui = UI_TEXT[lang];

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, 'Full Legal Name', '法定姓名信息')}
        subtitle={t(
          lang,
          'Enter your name exactly as it appears in your passport.',
          '请严格按照护照上的拼写输入您的姓氏和名字（拼音/英文大写）。'
        )}
        icon={<User className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={t(lang, 'Surnames (Family Name)', '姓 (Surnames)')}
            value={data.surnames}
            onChange={(v) => update('surnames', v)}
            placeholder="e.g. LIN"
            uppercase
            required
            hint={t(lang, 'Include all surnames as listed in passport.', '请填写护照上的所有姓氏拼音。')}
          />
          <TextField
            label={t(lang, 'Given Names (First & Middle)', '名 (Given Names)')}
            value={data.givenNames}
            onChange={(v) => update('givenNames', v)}
            placeholder="e.g. ZHIYUAN"
            uppercase
            required
          />
        </div>

        <TextField
          label={t(lang, 'Full Name in Native Alphabet', '母语全名（中文姓名）')}
          value={data.fullNameNative}
          onChange={(v) => update('fullNameNative', v)}
          placeholder="例如：林致远"
          naLabel={ui.dna}
          naChecked={data.fullNameNativeNA}
          onNaChange={(c) => update('fullNameNativeNA', c)}
        />

        <YesNoToggle
          question={t(
            lang,
            'Have you ever used other names (i.e., maiden, religious, professional, alias, etc.)?',
            '您是否曾使用过其他姓名（如曾用名、婚前姓、宗教名、别名等）？'
          )}
          value={data.otherNamesUsed}
          onChange={(v) => update('otherNamesUsed', v)}
          lang={lang}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label={t(lang, 'Other Surnames Used', '曾用姓')}
              value={data.otherSurnames}
              onChange={(v) => update('otherSurnames', v)}
              uppercase
              required
            />
            <TextField
              label={t(lang, 'Other Given Names Used', '曾用名')}
              value={data.otherGivenNames}
              onChange={(v) => update('otherGivenNames', v)}
              uppercase
              required
            />
          </div>
        </YesNoToggle>

        <YesNoToggle
          question={t(
            lang,
            'Do you have a telecode that represents your name?',
            '您是否有代表您姓名的电报码（中文电码）？'
          )}
          hint={t(
            lang,
            'Chinese applicants typically select Yes and enter the 4-digit Chinese Commercial Code for each character.',
            '中国大陆申请人通常选择“是”，并填写对应汉字的 4 位标准中文电码。'
          )}
          value={data.telecodeName}
          onChange={(v) => update('telecodeName', v)}
          lang={lang}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label={t(lang, 'Telecode Surnames', '姓氏电报码')}
              value={data.telecodeSurnames}
              onChange={(v) => update('telecodeSurnames', v)}
              placeholder="e.g. 2651"
              mono
              required
            />
            <TextField
              label={t(lang, 'Telecode Given Names', '名字电报码')}
              value={data.telecodeGivenNames}
              onChange={(v) => update('telecodeGivenNames', v)}
              placeholder="e.g. 5268 6678"
              mono
              required
            />
          </div>
        </YesNoToggle>
      </FormCard>

      <FormCard
        title={t(lang, 'Demographics & Birth Information', '性别、婚姻状况与出生信息')}
        icon={<Calendar className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SelectField
            label={t(lang, 'Sex', '性别')}
            value={data.sex}
            onChange={(v) => update('sex', v as 'MALE' | 'FEMALE' | '')}
            required
            options={[
              { value: 'MALE', label: t(lang, 'MALE', '男 (MALE)') },
              { value: 'FEMALE', label: t(lang, 'FEMALE', '女 (FEMALE)') },
            ]}
          />
          <SelectField
            label={t(lang, 'Marital Status', '婚姻状况')}
            value={data.maritalStatus}
            onChange={(v) => update('maritalStatus', v as typeof data.maritalStatus)}
            required
            options={[
              { value: 'SINGLE', label: t(lang, 'SINGLE', '未婚 (SINGLE)') },
              { value: 'MARRIED', label: t(lang, 'MARRIED', '已婚 (MARRIED)') },
              { value: 'DIVORCED', label: t(lang, 'DIVORCED', '离异 (DIVORCED)') },
              { value: 'WIDOWED', label: t(lang, 'WIDOWED', '丧偶 (WIDOWED)') },
              { value: 'SEPARATED', label: t(lang, 'SEPARATED', '分居 (SEPARATED)') },
            ]}
          />
          <TextField
            label={t(lang, 'Date of Birth', '出生日期')}
            type="date"
            value={data.dob}
            onChange={(v) => update('dob', v)}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label={t(lang, 'Birth City', '出生城市')}
            value={data.birthCity}
            onChange={(v) => update('birthCity', v)}
            placeholder="e.g. BEIJING"
            uppercase
            required
          />
          <TextField
            label={t(lang, 'Birth State / Province', '出生省/州')}
            value={data.birthState}
            onChange={(v) => update('birthState', v)}
            placeholder="e.g. BEIJING"
            uppercase
            naLabel={ui.dna}
            naChecked={data.birthStateNA}
            onNaChange={(c) => update('birthStateNA', c)}
          />
          <TextField
            label={t(lang, 'Birth Country / Region', '出生国家/地区')}
            value={data.birthCountry}
            onChange={(v) => update('birthCountry', v)}
            placeholder="e.g. CHINA"
            uppercase
            required
          />
        </div>
      </FormCard>
    </div>
  );
};
