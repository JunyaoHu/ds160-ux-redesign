import React, { useEffect, useRef, useState } from 'react';
import { HelpCircle, ChevronDown, Check, Search } from 'lucide-react';
import type { Language, YesNo } from '../types/ds160';
import { getStepDesc, getStepTitle, t, type StepMeta, UI_TEXT, useLanguage } from '../i18n/translations';

export const SectionHeader: React.FC<{ step: StepMeta; lang: Language }> = ({ step, lang }) => {
  const ui = UI_TEXT[lang];
  return (
    <header className="mb-6 pb-5 border-b border-slate-200">
      <div className="flex flex-wrap items-center gap-2.5 text-xs mb-2">
        <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-[#0F2942] text-white font-mono font-semibold tracking-wider">
          {ui.stepOf} {step.number} / 13
        </span>
        {lang === 'en' && (
          <span className="text-slate-500 font-medium tracking-wide uppercase">
            {step.officialEn}
          </span>
        )}
      </div>
      <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900">
        {getStepTitle(step, lang)}
      </h1>
      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed max-w-2xl">
        {getStepDesc(step, lang)}
      </p>
    </header>
  );
};

export const FormCard: React.FC<{
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}> = ({ title, subtitle, children, className = '' }) => {
  return (
    <section
      className={`bg-white rounded-md border border-slate-200/90 shadow-[0_1px_3px_rgba(15,41,66,0.04)] p-6 sm:p-7 mb-5 ${className}`}
    >
      {(title || subtitle) && (
        <div className="pb-4 mb-5 border-b border-slate-100">
          {title && (
            <h2 className="text-base sm:text-[17px] font-semibold text-[#0F2942] tracking-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      )}
      <div className="space-y-5">{children}</div>
    </section>
  );
};

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  required?: boolean;
  hint?: string;
  type?: 'text' | 'date' | 'email' | 'tel' | 'number';
  uppercase?: boolean;
  mono?: boolean;
  naLabel?: string;
  naChecked?: boolean;
  onNaChange?: (checked: boolean) => void;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  required,
  hint,
  type = 'text',
  uppercase = false,
  mono = false,
  naLabel,
  naChecked = false,
  onNaChange,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-[13px] font-medium text-neutral-800 flex items-center gap-1.5">
          <span>
            {label}
            {required && !naChecked && <span className="text-neutral-500 ml-0.5">*</span>}
          </span>
          {hint && (
            <span className="group relative inline-flex items-center cursor-help">
              <HelpCircle className="w-3.5 h-3.5 text-neutral-400 hover:text-neutral-700 transition-colors" />
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2.5 bg-neutral-900 text-white text-xs leading-relaxed shadow-md z-30">
                {hint}
              </span>
            </span>
          )}
        </label>
        {onNaChange && naLabel && (
          <label className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={naChecked}
              onChange={(e) => {
                onNaChange(e.target.checked);
                if (e.target.checked) onChange('');
              }}
              className="border-neutral-400 text-[#0F2942] focus:ring-[#0F2942] w-3.5 h-3.5"
            />
            {naLabel}
          </label>
        )}
      </div>
      <input
        type={type}
        value={naChecked ? '' : value}
        disabled={naChecked}
        onChange={(e) => onChange(uppercase ? e.target.value.toUpperCase() : e.target.value)}
        placeholder={naChecked ? 'N/A' : placeholder}
        className={`w-full rounded-md border px-3.5 py-2.5 text-sm transition-all outline-none ${
          naChecked
            ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
            : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400 hover:border-slate-400 focus:border-[#0F2942] focus:ring-2 focus:ring-[#0F2942]/15'
        } ${mono ? 'font-mono' : ''}`}
      />
    </div>
  );
};

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  hint?: string;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  label,
  value,
  onChange,
  options,
  required,
  hint,
}) => {
  const lang = useLanguage();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);
  const showSearch = options.length > 5;
  const filteredOptions =
    showSearch && query.trim()
      ? options.filter((opt) =>
          opt.label.toLowerCase().includes(query.trim().toLowerCase())
        )
      : options;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open && showSearch) {
      setTimeout(() => searchInputRef.current?.focus(), 20);
    }
    if (!open) {
      setQuery('');
    }
  }, [open, showSearch]);

  return (
    <div className="space-y-2" ref={containerRef}>
      <label className="text-[13px] font-medium text-neutral-800 flex items-center gap-1.5">
        <span>
          {label}
          {required && <span className="text-neutral-500 ml-0.5">*</span>}
        </span>
        {hint && (
          <span className="group relative inline-flex items-center cursor-help">
            <HelpCircle className="w-3.5 h-3.5 text-neutral-400 hover:text-neutral-700 transition-colors" />
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2.5 bg-neutral-900 text-white text-xs leading-relaxed shadow-md z-30">
              {hint}
            </span>
          </span>
        )}
      </label>

      <div className="relative">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className={`w-full flex items-center justify-between gap-2 text-left rounded-md border px-3.5 py-2.5 text-sm transition-all outline-none cursor-pointer ${
            open
              ? 'border-[#0F2942] ring-2 ring-[#0F2942]/15 bg-white text-slate-900'
              : 'border-slate-300 bg-white text-slate-900 hover:border-slate-400'
          }`}
        >
          <span className={`truncate ${selectedOption ? 'text-slate-900 font-medium' : 'text-slate-400'}`}>
            {selectedOption ? selectedOption.label : t(lang, '-- Select --', '-- 请选择 --')}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
              open ? 'rotate-180 text-[#0F2942]' : ''
            }`}
          />
        </button>

        {open && (
          <div
            role="listbox"
            className="absolute left-0 right-0 mt-1.5 z-40 rounded-md border border-slate-300 bg-white shadow-lg overflow-hidden animate-fade-slide"
          >
            {showSearch && (
              <div className="px-3 py-2 border-b border-neutral-200 bg-neutral-50 flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t(lang, 'Filter options...', '搜索选项...')}
                  className="w-full bg-transparent text-xs text-slate-900 placeholder:text-slate-400 outline-none"
                />
              </div>
            )}

            <div className="max-h-60 overflow-y-auto divide-y divide-slate-100">
              {filteredOptions.length === 0 ? (
                <div className="px-3.5 py-3 text-xs text-slate-500 text-center">
                  {t(lang, 'No matching options', '无匹配选项')}
                </div>
              ) : (
                filteredOptions.map((opt) => {
                  const isSelected = opt.value === value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(opt.value);
                        setOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-[13px] transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#0F2942] text-white font-medium'
                          : 'text-neutral-800 hover:bg-neutral-100'
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-white" />}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface YesNoToggleProps {
  question: string;
  value: YesNo;
  onChange: (val: 'YES' | 'NO') => void;
  lang: Language;
  hint?: string;
  showChildrenOn?: 'YES' | 'NO';
  children?: React.ReactNode;
}

export const YesNoToggle: React.FC<YesNoToggleProps> = ({
  question,
  value,
  onChange,
  lang,
  hint,
  showChildrenOn = 'YES',
  children,
}) => {
  const ui = UI_TEXT[lang];
  const shouldShowChildren = Boolean(children) && value === showChildrenOn;

  return (
    <div className="rounded-md border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-[13.5px] font-medium text-slate-900 leading-relaxed flex-1">
          {question}
          {hint && <p className="text-xs text-slate-500 font-normal mt-1">{hint}</p>}
        </div>
        <div className="inline-flex rounded-md border border-slate-300 bg-white overflow-hidden shrink-0 self-start sm:self-center shadow-2xs">
          <button
            type="button"
            onClick={() => onChange('YES')}
            className={`px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer border-r border-slate-200 ${
              value === 'YES'
                ? 'bg-[#0F2942] text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {ui.yes}
          </button>
          <button
            type="button"
            onClick={() => onChange('NO')}
            className={`px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              value === 'NO'
                ? 'bg-[#0F2942] text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {ui.no}
          </button>
        </div>
      </div>

      {shouldShowChildren && (
        <div className="mt-5 pt-5 border-t border-neutral-200 space-y-5 animate-fade-slide">
          {children}
        </div>
      )}
    </div>
  );
};

export const TextAreaField: React.FC<{
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  required?: boolean;
  rows?: number;
}> = ({ label, value, onChange, placeholder, required, rows = 3 }) => {
  return (
    <div className="space-y-2">
      <label className="text-[13px] font-medium text-neutral-800 block">
        {label}
        {required && <span className="text-neutral-500 ml-0.5">*</span>}
      </label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors outline-none hover:border-neutral-400 focus:border-[#0F2942] focus:ring-1 focus:ring-[#0F2942]"
      />
    </div>
  );
};
