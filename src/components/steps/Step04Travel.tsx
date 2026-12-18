import React from 'react';
import { Plane, Wallet } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, SelectField, TextField, YesNoToggle } from '../FormControls';
import { VISA_PURPOSES } from '../../data/sampleData';
import { t } from '../../i18n/translations';

export const Step04Travel: React.FC<StepProps> = ({ data, update, lang }) => {
  const selectedPurpose = VISA_PURPOSES.find((p) => p.value === data.purposeOfTrip) || VISA_PURPOSES[0];

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, 'Purpose of Trip & Visa Class', '赴美目的与签证类别')}
        icon={<Plane className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectField
            label={t(lang, 'Purpose of Trip to the U.S.', '赴美主要目的')}
            value={data.purposeOfTrip}
            onChange={(v) => {
              update('purposeOfTrip', v);
              const found = VISA_PURPOSES.find((p) => p.value === v);
              if (found && found.subclasses.length > 0) {
                update('specifyVisaClass', found.subclasses[0].value);
              }
            }}
            required
            options={VISA_PURPOSES.map((p) => ({
              value: p.value,
              label: lang === 'zh' ? p.zh : p.en,
            }))}
          />
          <SelectField
            label={t(lang, 'Specify Visa Category', '具体签证类型')}
            value={data.specifyVisaClass}
            onChange={(v) => update('specifyVisaClass', v)}
            required
            options={selectedPurpose.subclasses.map((sc) => ({
              value: sc.value,
              label: lang === 'zh' ? sc.zh : sc.en,
            }))}
          />
        </div>

        <YesNoToggle
          question={t(
            lang,
            'Have you made specific travel plans?',
            '您是否已经制定了具体的赴美旅行计划？'
          )}
          value={data.specificTravelPlans}
          onChange={(v) => update('specificTravelPlans', v)}
          lang={lang}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TextField
              label={t(lang, 'Intended Date of Arrival', '预计抵达美国日期')}
              type="date"
              value={data.intendedArrivalDate}
              onChange={(v) => update('intendedArrivalDate', v)}
              required
            />
            <TextField
              label={t(lang, 'Intended Length of Stay', '预计停留时长')}
              type="number"
              value={data.intendedLengthOfStay}
              onChange={(v) => update('intendedLengthOfStay', v)}
              placeholder="e.g. 14"
              required
            />
            <SelectField
              label={t(lang, 'Duration Unit', '时长单位')}
              value={data.intendedLengthUnit}
              onChange={(v) => update('intendedLengthUnit', v as typeof data.intendedLengthUnit)}
              options={[
                { value: 'DAYS', label: t(lang, 'Day(s)', '天 (Days)') },
                { value: 'WEEKS', label: t(lang, 'Week(s)', '周 (Weeks)') },
                { value: 'MONTHS', label: t(lang, 'Month(s)', '月 (Months)') },
                { value: 'YEARS', label: t(lang, 'Year(s)', '年 (Years)') },
              ]}
            />
          </div>

          <div className="pt-2 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t(lang, 'Address Where You Will Stay in the U.S.', '在美期间预计居住地址')}
            </p>
            <TextField
              label={t(lang, 'Street Address (Line 1)', '街道地址')}
              value={data.usStayStreet}
              onChange={(v) => update('usStayStreet', v)}
              placeholder="e.g. 2500 CALVERT ST NW"
              uppercase
              required
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <TextField
                label={t(lang, 'City', '城市')}
                value={data.usStayCity}
                onChange={(v) => update('usStayCity', v)}
                uppercase
                required
              />
              <TextField
                label={t(lang, 'State', '州 (State)')}
                value={data.usStayState}
                onChange={(v) => update('usStayState', v)}
                placeholder="e.g. DC / CA / NY"
                uppercase
                required
              />
              <TextField
                label={t(lang, 'ZIP Code', '邮政编码')}
                value={data.usStayZip}
                onChange={(v) => update('usStayZip', v)}
                mono
              />
            </div>
          </div>
        </YesNoToggle>
      </FormCard>

      <FormCard
        title={t(lang, 'Person / Entity Paying for Your Trip', '本次旅行费用支付方')}
        icon={<Wallet className="w-5 h-5" />}
      >
        <SelectField
          label={t(lang, 'Person / Entity Paying for Your Trip', '费用支付方')}
          value={data.tripPayer}
          onChange={(v) => update('tripPayer', v as typeof data.tripPayer)}
          required
          options={[
            { value: 'SELF', label: t(lang, 'SELF', '本人自费 (SELF)') },
            { value: 'OTHER_PERSON', label: t(lang, 'OTHER PERSON', '他人资助 (OTHER PERSON)') },
            { value: 'PRESENT_EMPLOYER', label: t(lang, 'PRESENT EMPLOYER', '当前雇主/单位 (PRESENT EMPLOYER)') },
            { value: 'US_ORG', label: t(lang, 'OTHER COMPANY / ORGANIZATION', '其他公司或美国机构') },
          ]}
        />

        {data.tripPayer && data.tripPayer !== 'SELF' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 animate-fade-slide">
            <TextField
              label={t(lang, 'Name of Person / Company Paying', '支付人或机构名称')}
              value={data.payerName}
              onChange={(v) => update('payerName', v)}
              uppercase
              required
            />
            <TextField
              label={t(lang, 'Relationship to You', '与您的关系')}
              value={data.payerRelationship}
              onChange={(v) => update('payerRelationship', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'Telephone', '联系电话')}
              value={data.payerPhone}
              onChange={(v) => update('payerPhone', v)}
            />
            <TextField
              label={t(lang, 'Email Address', '电子邮箱')}
              type="email"
              value={data.payerEmail}
              onChange={(v) => update('payerEmail', v)}
            />
          </div>
        )}
      </FormCard>
    </div>
  );
};
