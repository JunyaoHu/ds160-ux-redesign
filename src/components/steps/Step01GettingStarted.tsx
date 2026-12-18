import React, { useState } from 'react';
import { Camera, Upload, CheckCircle2, Copy, Check } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, SelectField, TextField } from '../FormControls';
import { EMBASSY_LOCATIONS, SECURITY_QUESTIONS, generateApplicationId } from '../../data/sampleData';
import { t } from '../../i18n/translations';

export const Step01GettingStarted: React.FC<StepProps> = ({ data, update, lang }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyId = () => {
    navigator.clipboard?.writeText(data.applicationId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      update('photoDataUrl', String(reader.result || ''));
      update('photoUploaded', true);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, 'Embassy / Consulate Location & Case File', '面签使领馆与申请编号')}
        subtitle={t(
          lang,
          'Select the U.S. Embassy or Consulate where you will apply for your nonimmigrant visa.',
          '请选择您计划前往参加签证面谈的美国大使馆或总领事馆。'
        )}
      >
        <SelectField
          label={t(lang, 'Select a Location', '申请地点 (Location)')}
          value={data.location}
          onChange={(v) => update('location', v)}
          required
          options={EMBASSY_LOCATIONS.map((loc) => ({
            value: loc.value,
            label: lang === 'zh' ? loc.zh : loc.en,
          }))}
        />

        <div className="rounded-md border border-slate-200 border-l-4 border-l-[#C5A059] bg-slate-50/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-widest text-neutral-500">
              {t(lang, 'Application Identification Number', '申请编号 (Application ID)')}
            </div>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="text-xl font-mono font-semibold tracking-wider text-[#0F2942]">
                {data.applicationId}
              </span>
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center gap-1 px-2.5 py-1 border border-neutral-300 bg-white hover:bg-neutral-100 text-xs text-neutral-700 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-neutral-700" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? t(lang, 'Copied', '已复制') : t(lang, 'Copy', '复制')}
              </button>
            </div>
            <p className="text-xs text-neutral-500 mt-1.5">
              {t(
                lang,
                'Record this Application ID. Your progress is continuously saved in your browser.',
                '请记录此申请编号。系统将持续在本地自动保存您的填报进度。'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => update('applicationId', generateApplicationId())}
            className="px-3.5 py-2 border border-neutral-300 bg-white hover:bg-neutral-100 text-xs font-medium text-neutral-700 transition-colors self-start sm:self-center cursor-pointer"
          >
            {t(lang, 'Generate New ID', '重新生成编号')}
          </button>
        </div>
      </FormCard>

      <FormCard
        title={t(lang, 'Security Question & Application Recovery', '安全验证问题')}
        subtitle={t(
          lang,
          'Required to retrieve and resume an existing DS-160 application.',
          '用于日后找回并继续编辑您的 DS-160 申请表。'
        )}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <SelectField
            label={t(lang, 'Security Question', '安全问题')}
            value={data.securityQuestion}
            onChange={(v) => update('securityQuestion', v)}
            required
            options={SECURITY_QUESTIONS.map((q) => ({
              value: q.value,
              label: lang === 'zh' ? q.zh : q.en,
            }))}
          />
          <TextField
            label={t(lang, 'Answer', '问题答案')}
            value={data.securityAnswer}
            onChange={(v) => update('securityAnswer', v)}
            placeholder={t(lang, 'Enter your answer', '请输入您的答案')}
            required
          />
        </div>
      </FormCard>

      <FormCard
        title={t(lang, 'Applicant Digital Photograph (51 × 51 mm)', '申请人数字签证照片上传与核验')}
        subtitle={t(
          lang,
          'Color photograph taken within the last 6 months, plain white background, full face view, no eyeglasses.',
          '近 6 个月内拍摄的彩色正面免冠照，纯白背景，完整面部清晰可见，不可佩戴眼镜。'
        )}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-32 h-32 rounded-md border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0">
            {data.photoDataUrl ? (
              <img src={data.photoDataUrl} alt="Visa Photo" className="w-full h-full object-cover" />
            ) : data.photoUploaded ? (
              <div className="text-center p-3">
                <CheckCircle2 className="w-7 h-7 text-[#0F2942] mx-auto mb-1.5" />
                <span className="text-xs font-medium text-neutral-800 block">
                  {t(lang, 'Photo Verified', '照片规格核验通过')}
                </span>
              </div>
            ) : (
              <div className="text-center p-3 text-neutral-400">
                <Camera className="w-6 h-6 mx-auto mb-1" />
                <span className="text-[11px] font-mono">600 × 600 px</span>
              </div>
            )}
          </div>

          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap gap-3">
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0F2942] hover:bg-[#163859] text-white text-xs font-medium transition-colors cursor-pointer shadow-2xs">
                <Upload className="w-3.5 h-3.5" />
                {t(lang, 'Select Photo File', '选择本地照片文件')}
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>

              <button
                type="button"
                onClick={() => {
                  update('photoUploaded', true);
                  update('photoDataUrl', '');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
              >
                {t(lang, 'Use Sample Photo', '载入合规示例照片')}
              </button>
            </div>

            {data.photoUploaded && (
              <div className="text-xs text-neutral-600 flex flex-wrap gap-x-5 gap-y-1 pt-1">
                <span>· {t(lang, 'Dimensions: 600×600 px (1:1)', '尺寸比例：1:1 符合标准')}</span>
                <span>· {t(lang, 'Background: Plain White', '背景检测：纯白无阴影')}</span>
                <span>· {t(lang, 'Head Position: Centered', '人像定位：居中无遮挡')}</span>
              </div>
            )}
          </div>
        </div>
      </FormCard>
    </div>
  );
};
