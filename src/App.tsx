import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Languages,
  CloudCheck,
  LogOut,
} from 'lucide-react';
import type { DS160Data, Language, StepId } from './types/ds160';
import {
  generateApplicationId,
  initialDS160Data,
  sampleDS160Data,
  SECURITY_BACKGROUND_QUESTIONS,
  STEP_ORDER,
} from './data/sampleData';
import {
  getStepTitle,
  LanguageContext,
  OFFICIAL_LANGUAGES,
  STEPS_META,
  t,
  UI_TEXT,
} from './i18n/translations';
import { SectionHeader } from './components/FormControls';
import { DesignComparisonModal } from './components/DesignComparisonModal';
import { LandingPortal } from './components/LandingPortal';
import { Step01GettingStarted } from './components/steps/Step01GettingStarted';
import { Step02Personal1 } from './components/steps/Step02Personal1';
import { Step03Personal2 } from './components/steps/Step03Personal2';
import { Step04Travel } from './components/steps/Step04Travel';
import { Step05Companions } from './components/steps/Step05Companions';
import { Step06PreviousTravel } from './components/steps/Step06PreviousTravel';
import { Step07AddressPhone } from './components/steps/Step07AddressPhone';
import { Step08Passport } from './components/steps/Step08Passport';
import { Step09USContact } from './components/steps/Step09USContact';
import { Step10Family } from './components/steps/Step10Family';
import { Step11WorkEducation } from './components/steps/Step11WorkEducation';
import { Step12Security } from './components/steps/Step12Security';
import { Step13ReviewSubmit } from './components/steps/Step13ReviewSubmit';

const STORAGE_KEY = 'ds160_modern_2027_draft_v1';
const LANG_KEY = 'ds160_modern_2027_lang_v1';

function isStepComplete(stepId: StepId, data: DS160Data): boolean {
  switch (stepId) {
    case 'getting_started':
      return Boolean(data.location && data.securityAnswer && data.photoUploaded);
    case 'personal_1':
      return Boolean(data.surnames && data.givenNames && data.sex && data.maritalStatus && data.dob);
    case 'personal_2':
      return Boolean(data.nationality && (data.nationalId || data.nationalIdNA));
    case 'travel':
      return Boolean(data.purposeOfTrip && data.specifyVisaClass && data.tripPayer);
    case 'companions':
      return Boolean(data.travelingWithOthers);
    case 'previous_travel':
      return Boolean(data.everInUS && data.everIssuedVisa && data.everRefusedVisa);
    case 'address_phone':
      return Boolean(data.homeStreet && data.homeCity && data.primaryPhone && data.email);
    case 'passport':
      return Boolean(data.passportNumber && data.passportIssueDate && data.passportExpiryDate);
    case 'us_contact':
      return Boolean((data.usContactName || data.usContactNameDK || data.usContactOrg) && data.usContactStreet);
    case 'family':
      return Boolean(data.fatherSurnames && data.motherSurnames);
    case 'work_education':
      return Boolean(data.primaryOccupation && data.employerOrSchoolName && data.languagesSpoken);
    case 'security':
      return SECURITY_BACKGROUND_QUESTIONS.every((q) => Boolean(data.securityAnswers[q.id]));
    case 'review_submit':
      return Boolean(data.submitted);
  }
}

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_KEY) as Language | null;
    if (saved && OFFICIAL_LANGUAGES.some((l) => l.code === saved)) {
      return saved;
    }
    return 'zh';
  });
  const [langOpen, setLangOpen] = useState(false);
  const [mobileStepOpen, setMobileStepOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const mobileStepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
      if (mobileStepRef.current && !mobileStepRef.current.contains(e.target as Node)) {
        setMobileStepOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const [data, setData] = useState<DS160Data>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...initialDS160Data, ...JSON.parse(raw) };
      }
    } catch {
      // ignore malformed storage
    }
    return initialDS160Data;
  });

  const [isEntered, setIsEntered] = useState(false);
  const [currentStep, setCurrentStep] = useState<StepId>('getting_started');
  const [uxModalOpen, setUxModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage quota errors
    }
  }, [data]);

  const update = <K extends keyof DS160Data>(field: K, value: DS160Data[K]) => {
    setData((prev) => ({
      ...prev,
      [field]: value,
      lastSavedAt: new Date().toISOString(),
    }));
  };

  const currentIdx = STEP_ORDER.indexOf(currentStep);
  const currentMeta = STEPS_META[currentIdx];
  const ui = UI_TEXT[lang];

  const completedCount = useMemo(
    () => STEP_ORDER.filter((id) => isStepComplete(id, data)).length,
    [data]
  );
  const progressPct = Math.round((completedCount / STEP_ORDER.length) * 100);

  const goStep = (stepId: StepId) => {
    setCurrentStep(stepId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFillDemo = () => {
    setData({ ...sampleDS160Data, submitted: false, lastSavedAt: new Date().toISOString() });
    setIsEntered(true);
  };

  const handleReset = () => {
    setData({ ...initialDS160Data, lastSavedAt: new Date().toISOString() });
    setCurrentStep('getting_started');
  };

  const handleStartNew = (location: string) => {
    setData({
      ...initialDS160Data,
      applicationId: generateApplicationId(),
      location,
      lastSavedAt: new Date().toISOString(),
    });
    setCurrentStep('getting_started');
    setIsEntered(true);
  };

  const handleRetrieveById = (appId: string, answer: string): boolean => {
    if (appId === sampleDS160Data.applicationId) {
      setData({ ...sampleDS160Data, submitted: false, lastSavedAt: new Date().toISOString() });
      setCurrentStep('getting_started');
      setIsEntered(true);
      return true;
    }
    if (appId === data.applicationId.toUpperCase()) {
      if (
        !data.securityAnswer ||
        !answer ||
        answer.toLowerCase() === data.securityAnswer.toLowerCase()
      ) {
        setIsEntered(true);
        return true;
      }
    }
    return false;
  };

  const handleImportJson = (imported: DS160Data) => {
    setData({ ...initialDS160Data, ...imported, lastSavedAt: new Date().toISOString() });
    setCurrentStep('getting_started');
    setIsEntered(true);
  };

  const handleExportDraftJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DS160-Draft-${data.applicationId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderStep = () => {
    const props = { data, update, lang, onJumpToStep: goStep };
    switch (currentStep) {
      case 'getting_started':
        return <Step01GettingStarted {...props} />;
      case 'personal_1':
        return <Step02Personal1 {...props} />;
      case 'personal_2':
        return <Step03Personal2 {...props} />;
      case 'travel':
        return <Step04Travel {...props} />;
      case 'companions':
        return <Step05Companions {...props} />;
      case 'previous_travel':
        return <Step06PreviousTravel {...props} />;
      case 'address_phone':
        return <Step07AddressPhone {...props} />;
      case 'passport':
        return <Step08Passport {...props} />;
      case 'us_contact':
        return <Step09USContact {...props} />;
      case 'family':
        return <Step10Family {...props} />;
      case 'work_education':
        return <Step11WorkEducation {...props} />;
      case 'security':
        return <Step12Security {...props} />;
      case 'review_submit':
        return <Step13ReviewSubmit {...props} />;
    }
  };

  const currentLangMeta =
    OFFICIAL_LANGUAGES.find((l) => l.code === lang) || OFFICIAL_LANGUAGES[0];

  return (
    <LanguageContext.Provider value={lang}>
    <div
      dir={currentLangMeta.dir}
      className="min-h-screen flex flex-col bg-[#F3F5F8] text-slate-900"
    >
      {/* Official Top Utility Bar */}
      <div className="bg-[#0A1C2E] text-slate-300 text-[11px] sm:text-xs py-1.5 px-4 sm:px-6 border-b border-white/10 no-print">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#C5A059] font-semibold whitespace-nowrap shrink-0">
              OMB 1405-0182
            </span>
            <span className="text-white/20 shrink-0">|</span>
            <span className="text-slate-300 truncate sm:whitespace-normal">{ui.demoBanner}</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {ui.fillDemo}
            </button>
            {isEntered && (
              <button
                type="button"
                onClick={handleExportDraftJson}
                className="text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                {t(lang, 'Export JSON', '导出 JSON')}
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {ui.resetForm}
            </button>
            <button
              type="button"
              onClick={() => setUxModalOpen(true)}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {ui.uxHighlights}
            </button>
          </div>
        </div>
      </div>

      {/* Diplomatic Navy Masthead with Subtle Brass Accent */}
      <header className="bg-[#0F2942] text-white border-b-2 border-[#C5A059] shadow-sm no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E2C686]">
              {ui.eyebrow}
            </div>
            <h1 className="font-semibold text-white tracking-tight text-lg sm:text-xl leading-snug mt-0.5">
              {ui.brandTitle}
            </h1>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center">
            {isEntered ? (
              <>
                <div className="hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-md bg-white/8 border border-white/15 text-xs">
                  <CloudCheck className="w-3.5 h-3.5 text-emerald-300" />
                  <span className="text-slate-300">{ui.autoSaved}</span>
                  <span className="text-white/20">|</span>
                  <span className="font-mono font-semibold text-white tracking-wider">
                    {data.applicationId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEntered(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5 text-slate-300" />
                  <span className="hidden sm:inline">{t(lang, 'Save & Exit', '保存并退出')}</span>
                </button>
              </>
            ) : (
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/8 border border-white/15 text-xs text-slate-300">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>{t(lang, 'Not Signed In · Portal Home', '未进入申请 · 首页门户')}</span>
              </div>
            )}

            {/* Official 11-Language Selector */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5 text-[#E2C686]" />
                <span>{currentLangMeta.nativeName}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-300 transition-transform ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langOpen && (
                <div className="absolute end-0 mt-1.5 w-60 rounded-md border border-slate-300 bg-white shadow-lg overflow-hidden z-50 animate-fade-slide">
                  <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 text-[10px] font-semibold uppercase tracking-wider text-slate-500 text-start">
                    {t(lang, 'Official CEAC Languages (11)', '官方 CEAC 支持语言 (11)')}
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {OFFICIAL_LANGUAGES.map((item) => {
                      const active = item.code === lang;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => {
                            setLang(item.code);
                            setLangOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-start text-xs transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F2942] text-white font-semibold'
                              : 'text-slate-800 hover:bg-slate-100'
                          }`}
                        >
                          <div>
                            <div>{item.nativeName}</div>
                            <div
                              className={`text-[10px] ${
                                active ? 'text-slate-300' : 'text-slate-400'
                              }`}
                            >
                              {item.enName}
                            </div>
                          </div>
                          {active && <Check className="w-3.5 h-3.5 shrink-0 text-[#E2C686]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {!isEntered ? (
        <LandingPortal
          lang={lang}
          savedDraft={data}
          onStartNew={handleStartNew}
          onResumeDraft={() => setIsEntered(true)}
          onRetrieveById={handleRetrieveById}
          onLoadDemo={handleFillDemo}
          onImportJson={handleImportJson}
        />
      ) : (
        <>
          {/* Mobile Step Selector (Custom Styled) */}
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 no-print" ref={mobileStepRef}>
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
              <span className="font-mono font-medium">
                {ui.stepOf} {currentMeta.number} / 13
              </span>
              <span className="font-mono font-semibold text-[#0F2942]">{progressPct}%</span>
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setMobileStepOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between gap-2 rounded-md border px-3.5 py-2 text-sm text-start transition-colors cursor-pointer ${
                  mobileStepOpen
                    ? 'border-[#0F2942] ring-2 ring-[#0F2942]/15 bg-white text-slate-900'
                    : 'border-slate-300 bg-white text-slate-900 hover:border-slate-400'
                }`}
              >
                <span className="truncate font-medium">
                  <span className="font-mono text-slate-500 me-2">{currentMeta.number}.</span>
                  {getStepTitle(currentMeta, lang)}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                    mobileStepOpen ? 'rotate-180 text-[#0F2942]' : ''
                  }`}
                />
              </button>

              {mobileStepOpen && (
                <div className="absolute start-0 end-0 mt-1.5 z-40 rounded-md border border-slate-300 bg-white shadow-lg overflow-hidden animate-fade-slide">
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {STEPS_META.map((s) => {
                      const active = s.id === currentStep;
                      const done = isStepComplete(s.id, data);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            goStep(s.id);
                            setMobileStepOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-start text-[13px] transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F2942] text-white font-semibold'
                              : 'text-slate-800 hover:bg-slate-100'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <span className={`font-mono text-[11px] ${active ? 'text-[#E2C686]' : 'text-slate-400'}`}>
                              {s.number}
                            </span>
                            <span className="truncate">{getStepTitle(s, lang)}</span>
                          </span>
                          {done && (
                            <Check className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#E2C686]' : 'text-emerald-700'}`} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Main Two-Column Workspace */}
          <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 flex gap-8 items-start">
            {/* Left Navigation Panel (Desktop) */}
            <aside className="hidden lg:block w-68 shrink-0 sticky top-6 no-print">
              <div className="bg-white rounded-md border border-slate-200/90 shadow-[0_1px_3px_rgba(15,41,66,0.04)] overflow-hidden">
                <div className="px-4 py-3.5 bg-slate-50/80 border-b border-slate-200">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-2">
                    <span>{ui.progressLabel}</span>
                    <span className="font-mono text-[#0F2942]">{progressPct}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-[#0F2942] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <nav className="py-1.5 divide-y divide-slate-100">
                  {STEPS_META.map((step) => {
                    const active = step.id === currentStep;
                    const done = isStepComplete(step.id, data);
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => goStep(step.id)}
                        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-[13px] transition-colors cursor-pointer border-l-[3px] ${
                          active
                            ? 'border-l-[#C5A059] bg-[#F4F7FA] text-[#0F2942] font-semibold'
                            : 'border-l-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <span
                            className={`font-mono text-[11px] w-5 shrink-0 ${
                              active ? 'text-[#0F2942] font-bold' : 'text-slate-400'
                            }`}
                          >
                            {step.number}
                          </span>
                          <span className="truncate">{getStepTitle(step, lang)}</span>
                        </span>
                        {done && (
                          <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Main Form Canvas */}
            <main className="flex-1 min-w-0">
              {!data.submitted && <SectionHeader step={currentMeta} lang={lang} />}

              {renderStep()}

              {/* Bottom Step Navigation */}
              {!data.submitted && (
                <div className="mt-7 pt-5 border-t border-slate-200 flex items-center justify-between gap-4 no-print">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => goStep(STEP_ORDER[currentIdx - 1])}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium border transition-colors ${
                      currentIdx === 0
                        ? 'border-slate-200 text-slate-300 bg-slate-50 cursor-not-allowed'
                        : 'border-slate-300 text-slate-700 bg-white hover:bg-slate-50 cursor-pointer shadow-2xs'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {ui.prevStep}
                  </button>

                  {currentIdx < STEP_ORDER.length - 1 && (
                    <button
                      type="button"
                      onClick={() => goStep(STEP_ORDER[currentIdx + 1])}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-medium bg-[#0F2942] hover:bg-[#163859] text-white transition-colors cursor-pointer shadow-xs"
                    >
                      {ui.nextStep}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </main>
          </div>
        </>
      )}

      <footer className="bg-white border-t border-slate-200 py-4 px-4 sm:px-6 text-center text-[11px] text-slate-500 no-print">
        <div className="max-w-6xl mx-auto">
          {t(
            lang,
            'Academic UI/UX Redesign Prototype · Not affiliated with the U.S. Department of State · Do not enter real passport or ID numbers.',
            '学术课程设计 UI/UX 重构原型 · 与美国国务院或任何政府机构无关 · 请勿填写真实护照号或身份证号（所有数据仅保存在本地浏览器）。'
          )}
        </div>
      </footer>

      <DesignComparisonModal
        open={uxModalOpen}
        onClose={() => setUxModalOpen(false)}
        lang={lang}
      />
    </div>
    </LanguageContext.Provider>
  );
}

export default App;
