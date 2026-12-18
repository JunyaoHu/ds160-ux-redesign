import React from 'react';
import { X, Sparkles, Clock, Languages, Layers, ShieldCheck, Smartphone } from 'lucide-react';
import type { Language } from '../types/ds160';
import { t } from '../i18n/translations';

export const DesignComparisonModal: React.FC<{
  open: boolean;
  onClose: () => void;
  lang: Language;
}> = ({ open, onClose, lang }) => {
  if (!open) return null;

  const items = [
    {
      icon: <Clock className="w-5 h-5 text-blue-600" />,
      title: t(lang, 'Zero Session-Timeout Anxiety', '告别 20 分钟超时掉线'),
      legacy: t(lang, 'Legacy CEAC: Hard 20-min server timeout, frequent data loss.', '传统官网：20 分钟无操作强制超时退出，未点保存即丢失数据。'),
      modern: t(lang, '2027 Redesign: Instant localStorage auto-save + JSON draft export.', '2027 新版：每次输入实时本地自动保存，支持一键导出 JSON 备份。'),
    },
    {
      icon: <Languages className="w-5 h-5 text-emerald-600" />,
      title: t(lang, 'Native Bilingual & Contextual Help', '原生中英双语 + 语境级提示'),
      legacy: t(lang, 'Legacy CEAC: English-only UI with clunky hover tooltips.', '传统官网：纯英文界面，仅靠生硬的悬浮译文，电报码等规则极难理解。'),
      modern: t(lang, '2027 Redesign: Instant EN/中文 switch + inline civic-tech guidance.', '2027 新版：顶部一键无缝切换中英文，关键字段附带精准国情提示。'),
    },
    {
      icon: <Layers className="w-5 h-5 text-indigo-600" />,
      title: t(lang, 'Progressive Disclosure & Smart Logic', '渐进式信息披露与动态联动'),
      legacy: t(lang, 'Legacy CEAC: Full-page reload after every Yes/No radio click.', '传统官网：每次点击 Yes/No 都要整页刷新，交互割裂且缓慢。'),
      modern: t(lang, '2027 Redesign: Smooth inline conditional reveal & "Does Not Apply" pills.', '2027 新版：零刷新平滑展开子表单，内置“不适用/不知道”快捷开关。'),
    },
    {
      icon: <Smartphone className="w-5 h-5 text-amber-600" />,
      title: t(lang, 'Responsive Swiss Civic-Tech Aesthetic', '响应式现代公共服务美学'),
      legacy: t(lang, 'Legacy CEAC: 2000s ASP.NET table layout, unusable on mobile.', '传统官网：2000 年代 ASP.NET 表格布局，移动端几乎无法操作。'),
      modern: t(lang, '2027 Redesign: Clean card hierarchy, sticky stepper, & digital QR receipt.', '2027 新版：卡片式信息层级、侧边进度导航与数字化二维码确认单。'),
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-teal-600" />,
      title: t(lang, 'Streamlined Review & E-Signature', '可视化核对与电子签名'),
      legacy: t(lang, 'Legacy CEAC: Linear back-and-forth clicking to fix a typo.', '传统官网：发现错别字需逐页回退查找，流程繁琐。'),
      modern: t(lang, '2027 Redesign: Summary cards with 1-click jump-to-edit & passport match.', '2027 新版：总览卡片支持一键直达修改，实时校验电子签名护照号。'),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-slide">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {t(lang, '2027 UX/UI Redesign Highlights', '2027 现代网页设计核心亮点对比')}
              </h3>
              <p className="text-xs text-slate-500">
                {t(lang, 'Course Project Contribution · Legacy CEAC vs. DS-160 Next', '课程设计核心贡献 · 传统 CEAC 官网 vs. DS-160 Next')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4">
              <div className="flex items-center gap-2.5 mb-2">
                {item.icon}
                <h4 className="font-semibold text-sm text-slate-900">{item.title}</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                <div className="rounded-xl bg-white border border-slate-200/70 p-3 text-slate-500">
                  {item.legacy}
                </div>
                <div className="rounded-xl bg-blue-50/70 border border-blue-200/70 p-3 text-blue-950 font-medium">
                  {item.modern}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
