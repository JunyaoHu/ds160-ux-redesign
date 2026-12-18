import React, { useState } from 'react';
import {
  FilePlus2,
  FolderOpen,
  Upload,
  ShieldCheck,
  Clock,
  FileText,
  Camera,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import type { DS160Data, Language } from '../types/ds160';
import { EMBASSY_LOCATIONS, generateApplicationId, sampleDS160Data } from '../data/sampleData';
import { SelectField, TextField } from './FormControls';
import { t } from '../i18n/translations';

interface LandingPortalProps {
  lang: Language;
  savedDraft: DS160Data | null;
  onStartNew: (location: string) => void;
  onResumeDraft: () => void;
  onRetrieveById: (appId: string, answer: string) => boolean;
  onLoadDemo: () => void;
  onImportJson: (imported: DS160Data) => void;
}

export const LandingPortal: React.FC<LandingPortalProps> = ({
  lang,
  savedDraft,
  onStartNew,
  onResumeDraft,
  onRetrieveById,
  onLoadDemo,
  onImportJson,
}) => {
  const [selectedLocation, setSelectedLocation] = useState(
    savedDraft?.location || 'BEIJING'
  );
  const [mode, setMode] = useState<'new' | 'retrieve'>('new');
  const [retrieveId, setRetrieveId] = useState(savedDraft?.applicationId || '');
  const [retrieveAnswer, setRetrieveAnswer] = useState('');
  const [error, setError] = useState('');

  const handleStart = () => {
    setError('');
    onStartNew(selectedLocation || 'BEIJING');
  };

  const handleRetrieve = () => {
    if (!retrieveId.trim()) {
      setError(
        t(lang, 'Please enter your Application ID.', '请输入您的申请编号 (Application ID)。')
      );
      return;
    }
    const ok = onRetrieveById(retrieveId.trim().toUpperCase(), retrieveAnswer.trim());
    if (!ok) {
      setError(
        t(
          lang,
          'No matching local application found, or security answer does not match. You may use Demo ID AA008X92K7.',
          '未找到匹配的本地申请记录或安全答案不匹配。可点击下方“载入示例申请”或使用示例编号 AA008X92K7。'
        )
      );
    } else {
      setError('');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (parsed && typeof parsed === 'object' && parsed.applicationId) {
          onImportJson(parsed as DS160Data);
          setError('');
        } else {
          setError(t(lang, 'Invalid DS-160 JSON file.', '无效的 DS-160 JSON 文件格式。'));
        }
      } catch {
        setError(t(lang, 'Failed to parse JSON file.', '无法解析所选 JSON 文件。'));
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 animate-fade-slide">
      {/* Hero / Official Portal Intro */}
      <div className="bg-white rounded-md border border-slate-200/90 shadow-[0_1px_3px_rgba(15,41,66,0.04)] p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Official Instructions & Checklist */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#0F2942] border-b-2 border-[#C5A059] pb-1">
                {t(lang, 'NONIMMIGRANT VISA APPLICATION', '非移民签证电子申请门户')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-3">
                {t(
                  lang,
                  'Welcome to Form DS-160 Online Application',
                  '欢迎使用 DS-160 在线签证申请系统'
                )}
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {t(
                  lang,
                  'All applicants for U.S. nonimmigrant visas must complete Form DS-160 electronically before scheduling a consular interview. Select your interview location to begin a new application or retrieve a saved one.',
                  '所有申请美国非移民签证的申请人均须在预约领事面谈前在线填写并提交 DS-160 电子申请表。请在右侧选择面签使领馆以开始新申请，或找回已保存的申请进度。'
                )}
              </p>
            </div>

            {/* 3-Item Preparation Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-md border border-slate-200 bg-slate-50/70 p-4">
                <FileText className="w-4 h-4 text-[#0F2942] mb-2" />
                <div className="text-xs font-semibold text-slate-900">
                  {t(lang, 'Valid Passport', '有效护照')}
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  {t(
                    lang,
                    'Passport valid for at least 6 months beyond your intended stay.',
                    '有效期需超过计划在美停留期至少 6 个月。'
                  )}
                </p>
              </div>
              <div className="rounded-md border border-slate-200 bg-slate-50/70 p-4">
                <Camera className="w-4 h-4 text-[#0F2942] mb-2" />
                <div className="text-xs font-semibold text-slate-900">
                  {t(lang, 'Digital Photo', '数字签证照片')}
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  {t(
                    lang,
                    '51×51 mm (600×600 px) color photo on a plain white background.',
                    '51×51 mm（600×600 像素）近半年白底彩色免冠照。'
                  )}
                </p>
              </div>
              <div className="rounded-md border border-slate-200 bg-slate-50/70 p-4">
                <Clock className="w-4 h-4 text-[#0F2942] mb-2" />
                <div className="text-xs font-semibold text-slate-900">
                  {t(lang, 'Auto-Save Enabled', '本地实时保存')}
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  {t(
                    lang,
                    'Progress is saved automatically in your browser — no session timeout.',
                    '填报进度实时保存于本地浏览器，告别超时掉线。'
                  )}
                </p>
              </div>
            </div>

            {/* Resume Local Draft Banner if exists */}
            {savedDraft && (savedDraft.surnames || savedDraft.securityAnswer || savedDraft.submitted) && (
              <div className="rounded-md border border-slate-300 border-l-4 border-l-[#0F2942] bg-[#F4F7FA] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {t(lang, 'LOCAL DRAFT DETECTED', '检测到本地已保存的申请进度')}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5 flex items-center gap-2">
                    <span className="font-mono text-[#0F2942]">{savedDraft.applicationId}</span>
                    {savedDraft.surnames && (
                      <span className="text-slate-600 font-normal">
                        · {savedDraft.surnames} {savedDraft.givenNames}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onResumeDraft}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F2942] hover:bg-[#163859] text-white text-xs font-medium transition-colors cursor-pointer shrink-0"
                >
                  {t(lang, 'Resume Application', '继续填写此申请')}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Right: Entry Action Panel (Start / Retrieve / Upload) */}
          <div className="lg:col-span-5 rounded-md border border-slate-200 bg-slate-50/60 p-5 sm:p-6 space-y-5">
            {/* Mode Tabs */}
            <div className="grid grid-cols-2 rounded-md border border-slate-300 bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  setMode('new');
                  setError('');
                }}
                className={`py-2 px-3 text-xs font-semibold transition-colors cursor-pointer border-r border-slate-200 ${
                  mode === 'new'
                    ? 'bg-[#0F2942] text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {t(lang, 'Start New Application', '开始新申请')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('retrieve');
                  setError('');
                }}
                className={`py-2 px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'retrieve'
                    ? 'bg-[#0F2942] text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {t(lang, 'Retrieve Application', '找回已有申请')}
              </button>
            </div>

            {mode === 'new' ? (
              <div className="space-y-4">
                <SelectField
                  label={t(lang, 'Select a Location', '选择面签使领馆地点')}
                  value={selectedLocation}
                  onChange={setSelectedLocation}
                  required
                  options={EMBASSY_LOCATIONS.map((loc) => ({
                    value: loc.value,
                    label: lang === 'zh' ? loc.zh : loc.en,
                  }))}
                />

                <div className="rounded-md bg-white border border-slate-200 p-3 text-xs text-slate-600 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#0F2942] shrink-0 mt-0.5" />
                  <span>
                    {t(
                      lang,
                      'A unique Application ID (e.g. AA00XXXXXX) will be generated for your session.',
                      '点击开始后系统将为您生成唯一的申请编号（如 AA00XXXXXX）。'
                    )}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleStart}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#0F2942] hover:bg-[#163859] text-white text-sm font-medium transition-colors cursor-pointer shadow-xs"
                >
                  <FilePlus2 className="w-4 h-4" />
                  {t(lang, 'Start an Application', '开始填写 DS-160 申请表')}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <TextField
                  label={t(lang, 'Application ID', '申请编号 (Application ID)')}
                  value={retrieveId}
                  onChange={setRetrieveId}
                  placeholder={`e.g. ${sampleDS160Data.applicationId}`}
                  uppercase
                  mono
                  required
                />
                <TextField
                  label={t(lang, 'Security Question Answer (Optional for Demo)', '安全问题答案（演示可留空）')}
                  value={retrieveAnswer}
                  onChange={setRetrieveAnswer}
                  placeholder={t(lang, 'Enter security answer', '请输入安全验证答案')}
                />

                {error && (
                  <div className="rounded-md bg-red-50 border border-red-200 p-3 text-xs text-red-800 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleRetrieve}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#0F2942] hover:bg-[#163859] text-white text-sm font-medium transition-colors cursor-pointer shadow-xs"
                >
                  <FolderOpen className="w-4 h-4" />
                  {t(lang, 'Retrieve & Sign In', '验证并继续申请')}
                </button>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
              <label className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0F2942] cursor-pointer font-medium">
                <Upload className="w-3.5 h-3.5" />
                {t(lang, 'Upload Saved JSON', '导入本地 JSON 申请表')}
                <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="hidden" />
              </label>

              <button
                type="button"
                onClick={onLoadDemo}
                className="text-[#0F2942] hover:underline font-semibold cursor-pointer"
              >
                {t(lang, 'Load Demo Application →', '载入示例申请并进入 →')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Notice */}
      <div className="text-center text-xs text-slate-500">
        {t(
          lang,
          `System Ready · Sample ID: ${generateApplicationId().slice(0, 4)}XXXXXX · Paperwork Reduction Act Notice OMB No. 1405-0182`,
          '系统就绪 · 遵循美国国务院 DS-160 官方填报流程规范 · OMB 控制号 1405-0182'
        )}
      </div>
    </div>
  );
};
