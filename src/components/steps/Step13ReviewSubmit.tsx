import React, { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  FileCheck2,
  Printer,
  Download,
  RotateCcw,
  QrCode,
  ShieldCheck,
  AlertCircle,
  Landmark,
} from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, TextField, YesNoToggle } from '../FormControls';
import type { StepId } from '../../types/ds160';
import { EMBASSY_LOCATIONS } from '../../data/sampleData';
import { t } from '../../i18n/translations';

export const Step13ReviewSubmit: React.FC<StepProps> = ({
  data,
  update,
  lang,
  onJumpToStep,
}) => {
  const [errorMsg, setErrorMsg] = useState('');

  const embassyObj = EMBASSY_LOCATIONS.find((e) => e.value === data.location);
  const embassyLabel = embassyObj ? (lang === 'zh' ? embassyObj.zh : embassyObj.en) : data.location;

  const handleSubmit = () => {
    if (!data.signPassportNumber.trim()) {
      setErrorMsg(
        t(lang, 'Please enter your Passport Number to sign electronically.', '请输入您的护照号码以完成电子签名。')
      );
      return;
    }
    if (
      data.passportNumber &&
      data.signPassportNumber.trim().toUpperCase() !== data.passportNumber.trim().toUpperCase()
    ) {
      setErrorMsg(
        t(
          lang,
          'Entered Passport Number does not match Step 08 Passport Information.',
          '输入的护照号码与第 08 步填写的护照号码不一致。'
        )
      );
      return;
    }
    if (!data.signCertified) {
      setErrorMsg(
        t(lang, 'Please check the certification statement before submitting.', '提交前请勾选下方的真实性声明确认框。')
      );
      return;
    }
    setErrorMsg('');
    update('submitted', true);
    update('submittedAt', new Date().toISOString());
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DS160-${data.applicationId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (data.submitted) {
    return (
      <div className="animate-fade-slide">
        <div className="bg-white border border-neutral-300 overflow-hidden print-only-card">
          {/* Official Consular Header */}
          <div className="bg-[#0F2942] px-6 py-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-sm bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                <Landmark className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-widest text-slate-300 font-semibold">
                  {t(lang, 'U.S. Department of State · Nonimmigrant Visa', '美国非移民签证电子申请系统 · 官方确认单样式')}
                </div>
                <h2 className="text-lg sm:text-xl font-bold mt-0.5 tracking-tight">
                  {t(lang, 'DS-160 CONFIRMATION RECEIPT', 'DS-160 电子签证申请确认页')}
                </h2>
              </div>
            </div>
            <div className="text-left sm:text-right border-t sm:border-t-0 border-white/15 pt-3 sm:pt-0">
              <div className="text-[11px] uppercase tracking-wider text-slate-300">
                {t(lang, 'Confirmation No.', '确认编号')}
              </div>
              <div className="text-2xl font-mono font-bold tracking-wider text-white">
                {data.applicationId}
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <InfoItem
                  label={t(lang, 'Applicant Surname, Given Name', '申请人英文姓名')}
                  value={`${data.surnames || '—'}, ${data.givenNames || '—'}`}
                />
                <InfoItem
                  label={t(lang, 'Full Name in Native Alphabet', '母语姓名')}
                  value={data.fullNameNativeNA ? 'N/A' : data.fullNameNative || '—'}
                />
                <InfoItem
                  label={t(lang, 'Passport / Travel Document No.', '护照号码')}
                  value={data.passportNumber || '—'}
                  mono
                />
                <InfoItem
                  label={t(lang, 'Visa Classification', '签证类别')}
                  value={data.specifyVisaClass || data.purposeOfTrip || '—'}
                />
                <InfoItem
                  label={t(lang, 'U.S. Embassy / Consulate', '面签使领馆')}
                  value={embassyLabel}
                />
                <InfoItem
                  label={t(lang, 'Date & Time Submitted', '电子签名提交时间')}
                  value={new Date(data.submittedAt || Date.now()).toLocaleString()}
                />
              </div>

              {/* Consular 2D Barcode / QR */}
              <div className="rounded-sm border border-slate-300 bg-slate-50 p-5 flex flex-col items-center justify-center text-center">
                <QrCode className="w-24 h-24 text-slate-900 stroke-[1.5]" />
                <span className="mt-2 font-mono text-xs font-bold text-slate-900 tracking-widest">
                  *{data.applicationId}*
                </span>
                <span className="text-[11px] text-slate-500 mt-1">
                  {t(lang, 'CEAC 2D Barcode Verification', '领事电子核验二维条码')}
                </span>
              </div>
            </div>

            <div className="rounded-sm bg-slate-50 border-l-4 border-l-[#112E51] border border-slate-300 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong className="text-slate-950 block mb-1">
                {t(lang, 'IMPORTANT INSTRUCTIONS:', '重要提示：')}
              </strong>
              {t(
                lang,
                'Print this confirmation page and bring it to your visa interview along with your valid passport and appointment confirmation letter. You do not need to print the full application.',
                '请打印或保存本确认页，并在前往美国大使馆/总领事馆面谈时携带本确认页、有效护照及面谈预约确认信，无需打印整份申请表。'
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 no-print">
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#112E51] hover:bg-slate-900 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  {t(lang, 'Print Confirmation', '打印确认页')}
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  {t(lang, 'Export Data (JSON)', '导出申请数据 JSON')}
                </button>
              </div>
              <button
                type="button"
                onClick={() => update('submitted', false)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm text-xs font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t(lang, 'Return to Edit', '返回继续修改')}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const summarySections: {
    stepId: StepId;
    title: string;
    rows: { label: string; value: string }[];
  }[] = [
    {
      stepId: 'getting_started',
      title: t(lang, '01 · Location & Photo', '01 · 面签地点与照片'),
      rows: [
        { label: t(lang, 'Application ID', '申请编号'), value: data.applicationId },
        { label: t(lang, 'Location', '使领馆'), value: embassyLabel },
        {
          label: t(lang, 'Digital Photo', '签证照片'),
          value: data.photoUploaded ? t(lang, 'Verified', '已上传并核验') : t(lang, 'Pending', '未上传'),
        },
      ],
    },
    {
      stepId: 'personal_1',
      title: t(lang, '02 · Personal Details', '02 · 个人基本信息'),
      rows: [
        { label: t(lang, 'Full Name', '英文姓名'), value: `${data.surnames} ${data.givenNames}`.trim() || '—' },
        { label: t(lang, 'Native Name', '中文姓名'), value: data.fullNameNative || '—' },
        { label: t(lang, 'Date of Birth', '出生日期'), value: data.dob || '—' },
        { label: t(lang, 'Nationality', '国籍'), value: data.nationality || '—' },
      ],
    },
    {
      stepId: 'travel',
      title: t(lang, '04 · Travel & Stay', '04 · 赴美行程'),
      rows: [
        { label: t(lang, 'Visa Class', '签证类别'), value: data.specifyVisaClass || data.purposeOfTrip || '—' },
        { label: t(lang, 'Arrival Date', '预计入境'), value: data.intendedArrivalDate || '—' },
        { label: t(lang, 'Trip Payer', '费用支付'), value: data.tripPayer || '—' },
      ],
    },
    {
      stepId: 'passport',
      title: t(lang, '08 · Passport & Contact', '08 · 护照与联系方式'),
      rows: [
        { label: t(lang, 'Passport Number', '护照号'), value: data.passportNumber || '—' },
        { label: t(lang, 'Expiration Date', '有效期至'), value: data.passportExpiryDate || '—' },
        { label: t(lang, 'Primary Phone', '联系电话'), value: data.primaryPhone || '—' },
        { label: t(lang, 'Email', '电子邮箱'), value: data.email || '—' },
      ],
    },
    {
      stepId: 'work_education',
      title: t(lang, '11 · Work & Education', '11 · 工作与教育'),
      rows: [
        { label: t(lang, 'Occupation', '主要职业'), value: data.primaryOccupation || '—' },
        { label: t(lang, 'Employer / School', '单位 / 学校'), value: data.employerOrSchoolName || '—' },
        { label: t(lang, 'Languages', '掌握语言'), value: data.languagesSpoken || '—' },
      ],
    },
  ];

  return (
    <div className="animate-fade-slide space-y-5">
      <FormCard
        title={t(lang, 'Application Summary & Verification', '申请信息总览与核对')}
        subtitle={t(
          lang,
          'Review all entries carefully. Click "Edit" on any section to make corrections.',
          '请仔细核对以下核心信息。点击任意区块右上角的“修改”即可直接跳转至对应步骤。'
        )}
        icon={<FileCheck2 className="w-4 h-4" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {summarySections.map((sec) => (
            <div
              key={sec.stepId}
              className="rounded-sm border border-slate-300 bg-slate-50/60 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#112E51]">
                    {sec.title}
                  </span>
                  {onJumpToStep && (
                    <button
                      type="button"
                      onClick={() => onJumpToStep(sec.stepId)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#005EA2] hover:underline cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      {t(lang, 'Edit', '修改')}
                    </button>
                  )}
                </div>
                <dl className="space-y-1.5 text-xs">
                  {sec.rows.map((r) => (
                    <div key={r.label} className="flex justify-between gap-2">
                      <dt className="text-slate-500">{r.label}</dt>
                      <dd className="font-semibold text-slate-900 text-right truncate max-w-[60%]">
                        {r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </div>
      </FormCard>

      <FormCard
        title={t(lang, 'Preparer Assistance & Electronic Signature', '协助填表声明与电子签名')}
        icon={<ShieldCheck className="w-4 h-4" />}
      >
        <YesNoToggle
          question={t(
            lang,
            'Did anyone assist you in filling out this application?',
            '是否有人协助您填写本申请表？'
          )}
          value={data.preparerAssisted}
          onChange={(v) => update('preparerAssisted', v)}
          lang={lang}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <TextField
            label={t(lang, 'Enter Your Passport Number to Sign', '输入您的护照号码作为电子签名')}
            value={data.signPassportNumber}
            onChange={(v) => update('signPassportNumber', v)}
            placeholder={data.passportNumber || 'e.g. EJ8294105'}
            uppercase
            mono
            required
          />
          <div className="rounded-sm bg-slate-50 border border-slate-300 p-3.5 flex flex-col justify-center">
            <span className="text-xs text-slate-500">
              {t(lang, 'Passport Match Status', '护照号核对状态')}
            </span>
            <span className="text-sm font-medium mt-0.5 text-slate-800">
              {data.passportNumber &&
              data.signPassportNumber.trim().toUpperCase() === data.passportNumber.trim().toUpperCase() ? (
                <span className="text-emerald-700 inline-flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  {t(lang, 'Matches Step 08 Passport Number', '与第 08 步护照号一致')}
                </span>
              ) : (
                <span className="text-slate-600">
                  {t(lang, 'Enter the exact passport number from Step 08', '请输入与第 08 步一致的护照号')}
                </span>
              )}
            </span>
          </div>
        </div>

        <label className="flex items-start gap-3 p-4 rounded-sm bg-slate-50 border border-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={data.signCertified}
            onChange={(e) => update('signCertified', e.target.checked)}
            className="mt-0.5 rounded-xs border-slate-400 text-[#005EA2] focus:ring-[#005EA2] w-4 h-4"
          />
          <span className="text-xs sm:text-sm text-slate-800 leading-relaxed">
            {t(
              lang,
              'I certify, under penalty of perjury, that I have read and understood all the questions set forth in this application and the answers I have furnished on this form are true and correct to the best of my knowledge and belief.',
              '本人声明：我已阅读并理解本申请表中的所有问题，且本人所提供的所有回答均真实、准确、完整，如有不实愿承担相应法律责任。'
            )}
          </span>
        </label>

        {errorMsg && (
          <div className="rounded-sm bg-red-50 border border-red-300 p-3.5 text-sm text-red-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {errorMsg}
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0F2942] hover:bg-[#173A5E] text-white font-medium text-sm transition-colors cursor-pointer"
          >
            <FileCheck2 className="w-4 h-4" />
            {t(lang, 'Sign and Submit Application', '电子签名并提交申请')}
          </button>
        </div>
      </FormCard>
    </div>
  );
};

const InfoItem: React.FC<{ label: string; value: string; mono?: boolean }> = ({
  label,
  value,
  mono,
}) => (
  <div className="rounded-sm bg-slate-50 border border-slate-300 p-3">
    <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">{label}</div>
    <div className={`text-sm font-bold text-slate-950 mt-0.5 truncate ${mono ? 'font-mono' : ''}`}>
      {value}
    </div>
  </div>
);
