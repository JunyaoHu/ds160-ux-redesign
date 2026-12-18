import React from 'react';
import { Building2 } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, SelectField, TextField } from '../FormControls';
import { t, UI_TEXT } from '../../i18n/translations';

export const Step09USContact: React.FC<StepProps> = ({ data, update, lang }) => {
  const ui = UI_TEXT[lang];

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, 'U.S. Point of Contact', '在美联系人或机构信息')}
        subtitle={t(
          lang,
          'For tourism, you may enter your hotel name and address; for students, your school DSO/official.',
          '旅游签证可填写预订的酒店名称与地址；学生签证可填写学校国际学生办公室 (DSO) 联系人。'
        )}
        icon={<Building2 className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={t(lang, 'Contact Person Name', '联系人姓名')}
            value={data.usContactName}
            onChange={(v) => update('usContactName', v)}
            uppercase
            naLabel={ui.dk}
            naChecked={data.usContactNameDK}
            onNaChange={(c) => update('usContactNameDK', c)}
          />
          <TextField
            label={t(lang, 'Organization Name', '机构 / 酒店 / 学校名称')}
            value={data.usContactOrg}
            onChange={(v) => update('usContactOrg', v)}
            uppercase
            naLabel={ui.dk}
            naChecked={data.usContactOrgDK}
            onNaChange={(c) => update('usContactOrgDK', c)}
          />
        </div>

        <SelectField
          label={t(lang, 'Relationship to You', '与您的关系')}
          value={data.usContactRelationship}
          onChange={(v) => update('usContactRelationship', v)}
          required
          options={[
            { value: 'HOTEL', label: t(lang, 'HOTEL / OTHER', '酒店 / 其他') },
            { value: 'RELATIVE', label: t(lang, 'RELATIVE', '亲属') },
            { value: 'FRIEND', label: t(lang, 'FRIEND', '朋友') },
            { value: 'BUSINESS_ASSOCIATE', label: t(lang, 'BUSINESS ASSOCIATE', '商务伙伴') },
            { value: 'EMPLOYER', label: t(lang, 'EMPLOYER', '雇主') },
            { value: 'SCHOOL_OFFICIAL', label: t(lang, 'SCHOOL OFFICIAL', '学校教职人员') },
          ]}
        />

        <TextField
          label={t(lang, 'U.S. Street Address', '美国街道地址')}
          value={data.usContactStreet}
          onChange={(v) => update('usContactStreet', v)}
          uppercase
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label={t(lang, 'City', '城市')}
            value={data.usContactCity}
            onChange={(v) => update('usContactCity', v)}
            uppercase
            required
          />
          <TextField
            label={t(lang, 'State', '州 (State)')}
            value={data.usContactState}
            onChange={(v) => update('usContactState', v)}
            uppercase
            required
          />
          <TextField
            label={t(lang, 'ZIP Code', '邮政编码')}
            value={data.usContactZip}
            onChange={(v) => update('usContactZip', v)}
            mono
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={t(lang, 'Phone Number', '联系电话')}
            value={data.usContactPhone}
            onChange={(v) => update('usContactPhone', v)}
            mono
            required
          />
          <TextField
            label={t(lang, 'Email Address', '电子邮箱')}
            type="email"
            value={data.usContactEmail}
            onChange={(v) => update('usContactEmail', v)}
          />
        </div>
      </FormCard>
    </div>
  );
};
