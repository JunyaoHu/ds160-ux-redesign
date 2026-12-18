import { createContext, useContext } from 'react';
import type { Language, StepId } from '../types/ds160';
import { FIELD_TRANSLATIONS } from './fieldTranslations';

export const LanguageContext = createContext<Language>('zh');
export const useLanguage = () => useContext(LanguageContext);

export interface LanguageOption {
  code: Language;
  nativeName: string;
  enName: string;
  dir: 'ltr' | 'rtl';
}

export const OFFICIAL_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', enName: 'English (Official)', dir: 'ltr' },
  { code: 'zh', nativeName: '中文（简体）', enName: 'Chinese (Simplified)', dir: 'ltr' },
  { code: 'zh-TW', nativeName: '中文（繁體）', enName: 'Chinese (Traditional)', dir: 'ltr' },
  { code: 'es', nativeName: 'Español', enName: 'Spanish', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', enName: 'French', dir: 'ltr' },
  { code: 'ja', nativeName: '日本語', enName: 'Japanese', dir: 'ltr' },
  { code: 'ko', nativeName: '한국어', enName: 'Korean', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', enName: 'German', dir: 'ltr' },
  { code: 'pt', nativeName: 'Português', enName: 'Portuguese', dir: 'ltr' },
  { code: 'ru', nativeName: 'Русский', enName: 'Russian', dir: 'ltr' },
  { code: 'ar', nativeName: 'العربية', enName: 'Arabic', dir: 'rtl' },
];

export interface StepMeta {
  id: StepId;
  number: string;
  en: string;
  zh: string;
  titles?: Partial<Record<Language, string>>;
  officialEn: string;
  descEn: string;
  descZh: string;
}

export const STEPS_META: StepMeta[] = [
  {
    id: 'getting_started',
    number: '01',
    en: 'Getting Started',
    zh: '开始申请与照片',
    titles: {
      'zh-TW': '開始申請與照片',
      es: 'Inicio y Fotografía',
      fr: 'Commencer et Photo',
      ja: '申請開始・写真',
      ko: '신청 시작 및 사진',
      de: 'Start & Foto',
      pt: 'Início e Fotografia',
      ru: 'Начало и фото',
      ar: 'البدء والصورة',
    },
    officialEn: 'Start Application & Photo Upload',
    descEn: 'Select your interview location, secure your Application ID, and verify your digital visa photo.',
    descZh: '选择面签使领馆地点、生成申请编号 (Application ID)，并上传符合规范的签证照片。',
  },
  {
    id: 'personal_1',
    number: '02',
    en: 'Personal Info 1',
    zh: '个人基本信息 1',
    titles: {
      'zh-TW': '個人基本資訊 1',
      es: 'Datos Personales 1',
      fr: 'Infos Personnelles 1',
      ja: '個人情報 1',
      ko: '개인 정보 1',
      de: 'Persönliche Daten 1',
      pt: 'Dados Pessoais 1',
      ru: 'Личные данные 1',
      ar: 'المعلومات الشخصية 1',
    },
    officialEn: 'Personal Information 1',
    descEn: 'Provide your legal name as shown on your passport, telecode, gender, marital status, and birth details.',
    descZh: '填写与护照一致的英文姓名、中文姓名、电报码（中文电码）、性别、婚姻状况及出生信息。',
  },
  {
    id: 'personal_2',
    number: '03',
    en: 'Personal Info 2',
    zh: '个人基本信息 2',
    titles: {
      'zh-TW': '個人基本資訊 2',
      es: 'Datos Personales 2',
      fr: 'Infos Personnelles 2',
      ja: '個人情報 2',
      ko: '개인 정보 2',
      de: 'Persönliche Daten 2',
      pt: 'Dados Pessoais 2',
      ru: 'Личные данные 2',
      ar: 'المعلومات الشخصية 2',
    },
    officialEn: 'Personal Information 2',
    descEn: 'Nationality, permanent residency in other countries, and national identification numbers.',
    descZh: '填写国籍、其他国家永久居民身份、身份证号码及美国社会安全号（如适用）。',
  },
  {
    id: 'travel',
    number: '04',
    en: 'Travel Information',
    zh: '赴美旅行信息',
    titles: {
      'zh-TW': '赴美旅行資訊',
      es: 'Información de Viaje',
      fr: 'Infos sur le Voyage',
      ja: '渡航情報',
      ko: '여행 정보',
      de: 'Reiseinformationen',
      pt: 'Informações de Viagem',
      ru: 'Сведения о поездке',
      ar: 'معلومات السفر',
    },
    officialEn: 'Travel Information',
    descEn: 'Purpose of your trip to the U.S., visa category, intended itinerary, and trip funding.',
    descZh: '选择赴美目的与签证类别、具体行程计划、在美停留地址及旅行费用支付方。',
  },
  {
    id: 'companions',
    number: '05',
    en: 'Travel Companions',
    zh: '同行人信息',
    titles: {
      'zh-TW': '同行人資訊',
      es: 'Acompañantes',
      fr: 'Compagnons de Voyage',
      ja: '同行者情報',
      ko: '동반자 정보',
      de: 'Mitreisende',
      pt: 'Acompanhantes',
      ru: 'Сопровождающие',
      ar: 'المرافقون في السفر',
    },
    officialEn: 'Travel Companions Information',
    descEn: 'List any individuals or organized groups traveling with you to the United States.',
    descZh: '申报与您一同赴美的同行人员或团队/组织信息。',
  },
  {
    id: 'previous_travel',
    number: '06',
    en: 'Previous U.S. Travel',
    zh: '既往赴美经历',
    titles: {
      'zh-TW': '既往赴美經歷',
      es: 'Viajes Anteriores',
      fr: 'Voyages Précédents',
      ja: '過去の米国渡航歴',
      ko: '이전 미국 방문',
      de: 'Frühere US-Reisen',
      pt: 'Viagens Anteriores',
      ru: 'Предыдущие поездки',
      ar: 'السفر السابق لأمريكا',
    },
    officialEn: 'Previous U.S. Travel Information',
    descEn: 'History of prior U.S. visits, previously issued U.S. visas, or visa refusals.',
    descZh: '填写过往赴美记录、曾获美国签证情况、拒签史及移民申请记录。',
  },
  {
    id: 'address_phone',
    number: '07',
    en: 'Address & Phone',
    zh: '地址与联系方式',
    titles: {
      'zh-TW': '地址與聯絡方式',
      es: 'Dirección y Teléfono',
      fr: 'Adresse et Téléphone',
      ja: '住所・連絡先',
      ko: '주소 및 연락처',
      de: 'Adresse & Telefon',
      pt: 'Endereço e Telefone',
      ru: 'Адрес и телефон',
      ar: 'العنوان والهاتف',
    },
    officialEn: 'Address, Phone & Social Media',
    descEn: 'Current residential address, mailing address, phone numbers, email, and social media identifiers.',
    descZh: '填写现居住地址、邮寄地址、联系电话、电子邮箱及近5年使用的社交媒体账号。',
  },
  {
    id: 'passport',
    number: '08',
    en: 'Passport Info',
    zh: '护照信息',
    titles: {
      'zh-TW': '護照資訊',
      es: 'Datos del Pasaporte',
      fr: 'Passeport',
      ja: 'パスポート情報',
      ko: '여권 정보',
      de: 'Reisepass',
      pt: 'Passaporte',
      ru: 'Паспортные данные',
      ar: 'معلومات جواز السفر',
    },
    officialEn: 'Passport / Travel Document',
    descEn: 'Details of the passport or travel document you will use to travel to the United States.',
    descZh: '填写您本次赴美使用的护照或旅行证件详细信息及遗失/被盗史。',
  },
  {
    id: 'us_contact',
    number: '09',
    en: 'U.S. Contact',
    zh: '在美联系人',
    titles: {
      'zh-TW': '在美聯絡人',
      es: 'Contacto en EE.UU.',
      fr: 'Contact aux É.-U.',
      ja: '米国内の連絡先',
      ko: '미국 내 연락처',
      de: 'US-Kontaktperson',
      pt: 'Contato nos EUA',
      ru: 'Контакт в США',
      ar: 'جهة الاتصال بأمريكا',
    },
    officialEn: 'U.S. Point of Contact',
    descEn: 'A person, hotel, school, or organization in the U.S. who can verify your visit.',
    descZh: '填写您在美国的联系人或机构（如酒店、学校、亲友或商务接待方）信息。',
  },
  {
    id: 'family',
    number: '10',
    en: 'Family Info',
    zh: '家庭成员信息',
    titles: {
      'zh-TW': '家庭成員資訊',
      es: 'Información Familiar',
      fr: 'Famille',
      ja: '家族情報',
      ko: '가족 정보',
      de: 'Familienangaben',
      pt: 'Informações Familiares',
      ru: 'Сведения о семье',
      ar: 'معلومات العائلة',
    },
    officialEn: 'Family Information: Relatives & Spouse',
    descEn: 'Information about your parents, immediate relatives in the U.S., and spouse (if married).',
    descZh: '填写父母信息、在美直系亲属情况，以及配偶信息（如已婚）。',
  },
  {
    id: 'work_education',
    number: '11',
    en: 'Work & Education',
    zh: '工作与教育背景',
    titles: {
      'zh-TW': '工作與教育背景',
      es: 'Trabajo y Educación',
      fr: 'Emploi et Éducation',
      ja: '職業・学歴',
      ko: '직업 및 학력',
      de: 'Beruf & Bildung',
      pt: 'Trabalho e Educação',
      ru: 'Работа и образование',
      ar: 'العمل والتعليم',
    },
    officialEn: 'Present Work / Education / Training',
    descEn: 'Current occupation, employer or school details, prior history, languages, and travel in last 5 years.',
    descZh: '填写当前职业、单位或学校、收入与职责、既往学历工作经历、语言及近5年出境记录。',
  },
  {
    id: 'security',
    number: '12',
    en: 'Security & Background',
    zh: '安全与背景调查',
    titles: {
      'zh-TW': '安全與背景調查',
      es: 'Seguridad y Antecedentes',
      fr: 'Sécurité et Antécédents',
      ja: '保安・経歴質問',
      ko: '보안 및 신원 조회',
      de: 'Sicherheit & Hintergrund',
      pt: 'Segurança e Antecedentes',
      ru: 'Безопасность',
      ar: 'الأمن والخلفية',
    },
    officialEn: 'Security and Background Questions',
    descEn: 'Mandatory statutory eligibility questions covering health, criminal, security, and immigration history.',
    descZh: '依法必须如实回答的公共卫生、刑事、国家安全及移民合规背景调查问题。',
  },
  {
    id: 'review_submit',
    number: '13',
    en: 'Review & Sign',
    zh: '核对与电子签名',
    titles: {
      'zh-TW': '核對與電子簽名',
      es: 'Revisar y Firmar',
      fr: 'Vérifier et Signer',
      ja: '確認と電子署名',
      ko: '검토 및 전자 서명',
      de: 'Prüfen & Signieren',
      pt: 'Revisar e Assinar',
      ru: 'Проверка и подпись',
      ar: 'المراجعة والتوقيع',
    },
    officialEn: 'Review, E-Sign & Confirmation',
    descEn: 'Verify all entered details, sign electronically with your passport number, and obtain your confirmation.',
    descZh: '全面核对申请表内容，使用护照号进行电子签名提交，并生成数字确认页。',
  },
];

export interface UITextShape {
  eyebrow: string;
  brandTitle: string;
  appIdLabel: string;
  autoSaved: string;
  fillDemo: string;
  resetForm: string;
  uxHighlights: string;
  yes: string;
  no: string;
  dna: string;
  dk: string;
  prevStep: string;
  nextStep: string;
  progressLabel: string;
  stepOf: string;
  demoBanner: string;
}

const EN_UI: UITextShape = {
  eyebrow: 'U.S. DEPARTMENT OF STATE · CONSULAR ELECTRONIC APPLICATION CENTER',
  brandTitle: 'U.S. NONIMMIGRANT VISA APPLICATION (DS-160)',
  appIdLabel: 'Application ID',
  autoSaved: 'Saved locally',
  fillDemo: 'Fill Demo Data',
  resetForm: 'Reset',
  uxHighlights: 'Design Notes',
  yes: 'Yes',
  no: 'No',
  dna: 'Does Not Apply',
  dk: 'Do Not Know',
  prevStep: 'Previous',
  nextStep: 'Save & Continue',
  progressLabel: 'Application Progress',
  stepOf: 'SECTION',
  demoBanner: 'ACADEMIC UI/UX PROTOTYPE · NOT AFFILIATED WITH THE U.S. GOVERNMENT · Do not enter real passport/ID numbers (local browser only).',
};

export const UI_TEXT: Record<Language, UITextShape> = {
  en: EN_UI,
  zh: {
    eyebrow: 'U.S. DEPARTMENT OF STATE · 领事电子申请中心',
    brandTitle: '美国非移民签证电子申请系统 (DS-160)',
    appIdLabel: '申请编号',
    autoSaved: '本地已保存',
    fillDemo: '填入示例数据',
    resetForm: '重置',
    uxHighlights: '设计说明',
    yes: '是 (Yes)',
    no: '否 (No)',
    dna: '不适用 (Does Not Apply)',
    dk: '不知道 (Do Not Know)',
    prevStep: '上一步',
    nextStep: '保存并继续',
    progressLabel: '申请表完成进度',
    stepOf: '第',
    demoBanner: '学术课程设计原型 · 非美国政府官方网站 · 请勿填写真实护照/身份证号（所有数据仅存本地浏览器）。',
  },
  'zh-TW': {
    eyebrow: 'U.S. DEPARTMENT OF STATE · 領事電子申請中心',
    brandTitle: '美國非移民簽證電子申請系統 (DS-160)',
    appIdLabel: '申請編號',
    autoSaved: '本地已儲存',
    fillDemo: '填入範例資料',
    resetForm: '重設',
    uxHighlights: '設計說明',
    yes: '是 (Yes)',
    no: '否 (No)',
    dna: '不適用 (Does Not Apply)',
    dk: '不知道 (Do Not Know)',
    prevStep: '上一步',
    nextStep: '儲存並繼續',
    progressLabel: '申請表完成進度',
    stepOf: '第',
    demoBanner: '美國國務院 DS-160 電子簽證申請系統重構（課程設計模擬）· 所有資料僅儲存在本地瀏覽器。',
  },
  es: {
    eyebrow: 'DEPARTAMENTO DE ESTADO DE EE.UU. · CENTRO CONSULAR ELECTRÓNICO',
    brandTitle: 'SOLICITUD DE VISA DE NO INMIGRANTE (DS-160)',
    appIdLabel: 'ID de Solicitud',
    autoSaved: 'Guardado localmente',
    fillDemo: 'Datos de Prueba',
    resetForm: 'Reiniciar',
    uxHighlights: 'Notas de Diseño',
    yes: 'Sí (Yes)',
    no: 'No',
    dna: 'No Aplica',
    dk: 'No Sabe',
    prevStep: 'Anterior',
    nextStep: 'Guardar y Continuar',
    progressLabel: 'Progreso de Solicitud',
    stepOf: 'SECCIÓN',
    demoBanner: 'Simulación del Formulario DS-160 (Proyecto Académico) · Datos almacenados solo localmente.',
  },
  fr: {
    eyebrow: 'DÉPARTEMENT D’ÉTAT DES É.-U. · CENTRE CONSULAIRE ÉLECTRONIQUE',
    brandTitle: 'DEMANDE DE VISA NON-IMMIGRANT (DS-160)',
    appIdLabel: 'N° de Demande',
    autoSaved: 'Enregistré localement',
    fillDemo: 'Données Démo',
    resetForm: 'Réinitialiser',
    uxHighlights: 'Notes Design',
    yes: 'Oui (Yes)',
    no: 'Non (No)',
    dna: 'Sans Objet',
    dk: 'Ne Sait Pas',
    prevStep: 'Précédent',
    nextStep: 'Enregistrer et Continuer',
    progressLabel: 'Progression',
    stepOf: 'SECTION',
    demoBanner: 'Simulation du formulaire DS-160 (Projet de cours) · Données stockées uniquement en local.',
  },
  ja: {
    eyebrow: '米国国務省 · 領事電子申請センター',
    brandTitle: '米国非移民ビザ電子申請書 (DS-160)',
    appIdLabel: '申請ID',
    autoSaved: 'ローカル保存済み',
    fillDemo: 'サンプル入力',
    resetForm: 'リセット',
    uxHighlights: '設計ノート',
    yes: 'はい (Yes)',
    no: 'いいえ (No)',
    dna: '該当なし',
    dk: '不明',
    prevStep: '前へ',
    nextStep: '保存して次へ',
    progressLabel: '申請の進捗',
    stepOf: 'セクション',
    demoBanner: '米国国務省 DS-160 フォームのシミュレーション（課題プロジェクト）· データはブラウザ内にのみ保存されます。',
  },
  ko: {
    eyebrow: '미국 국무부 · 영사 전자 신청 센터',
    brandTitle: '미국 비이민 비자 전자 신청서 (DS-160)',
    appIdLabel: '신청 ID',
    autoSaved: '로컬 저장됨',
    fillDemo: '예시 데이터',
    resetForm: '초기화',
    uxHighlights: '디자인 노트',
    yes: '예 (Yes)',
    no: '아니오 (No)',
    dna: '해당 없음',
    dk: '모름',
    prevStep: '이전',
    nextStep: '저장 및 계속',
    progressLabel: '진행률',
    stepOf: '섹션',
    demoBanner: '미국 국무부 DS-160 양식 시뮬레이션 (수업 프로젝트) · 모든 데이터는 브라우저에만 저장됩니다.',
  },
  de: {
    eyebrow: 'US-AUSSENMINISTERIUM · KONSULARES ELEKTRONISCHES ZENTRUM',
    brandTitle: 'NICHTEINWANDERUNGSVISUM-ANTRAG (DS-160)',
    appIdLabel: 'Antrags-ID',
    autoSaved: 'Lokal gespeichert',
    fillDemo: 'Beispieldaten',
    resetForm: 'Zurücksetzen',
    uxHighlights: 'Design-Hinweise',
    yes: 'Ja (Yes)',
    no: 'Nein (No)',
    dna: 'Nicht zutreffend',
    dk: 'Unbekannt',
    prevStep: 'Zurück',
    nextStep: 'Speichern & Weiter',
    progressLabel: 'Fortschritt',
    stepOf: 'ABSCHNITT',
    demoBanner: 'Simulation des Formulars DS-160 (Studienprojekt) · Daten werden nur lokal gespeichert.',
  },
  pt: {
    eyebrow: 'DEPARTAMENTO DE ESTADO DOS EUA · CENTRO CONSULAR ELETRÔNICO',
    brandTitle: 'SOLICITAÇÃO DE VISTO DE NÃO IMIGRANTE (DS-160)',
    appIdLabel: 'ID do Pedido',
    autoSaved: 'Salvo localmente',
    fillDemo: 'Dados de Exemplo',
    resetForm: 'Redefinir',
    uxHighlights: 'Notas de Design',
    yes: 'Sim (Yes)',
    no: 'Não (No)',
    dna: 'Não se Aplica',
    dk: 'Não Sei',
    prevStep: 'Anterior',
    nextStep: 'Salvar e Continuar',
    progressLabel: 'Progresso',
    stepOf: 'SEÇÃO',
    demoBanner: 'Simulação do Formulário DS-160 (Projeto Acadêmico) · Dados salvos apenas no navegador.',
  },
  ru: {
    eyebrow: 'ГОСДЕПАРТАМЕНТ США · КОНСУЛЬСКИЙ ЭЛЕКТРОННЫЙ ЦЕНТР',
    brandTitle: 'ЗАЯВЛЕНИЕ НА НЕИММИГРАЦИОННУЮ ВИЗУ (DS-160)',
    appIdLabel: 'ID заявления',
    autoSaved: 'Сохранено локально',
    fillDemo: 'Демо-данные',
    resetForm: 'Сбросить',
    uxHighlights: 'О дизайне',
    yes: 'Да (Yes)',
    no: 'Нет (No)',
    dna: 'Неприменимо',
    dk: 'Неизвестно',
    prevStep: 'Назад',
    nextStep: 'Сохранить и продолжить',
    progressLabel: 'Прогресс заполнения',
    stepOf: 'РАЗДЕЛ',
    demoBanner: 'Учебная симуляция формы DS-160 · Все данные хранятся только локально в браузере.',
  },
  ar: {
    eyebrow: 'وزارة الخارجية الأمريكية · المركز القنصلي الإلكتروني',
    brandTitle: 'طلب تأشيرة غير المهاجرين الأمريكية (DS-160)',
    appIdLabel: 'رقم الطلب',
    autoSaved: 'محفوظ محلياً',
    fillDemo: 'بيانات تجريبية',
    resetForm: 'إعادة ضبط',
    uxHighlights: 'ملاحظات التصميم',
    yes: 'نعم (Yes)',
    no: 'لا (No)',
    dna: 'لا ينطبق',
    dk: 'لا أعرف',
    prevStep: 'السابق',
    nextStep: 'حفظ ومتابعة',
    progressLabel: 'تقدم الطلب',
    stepOf: 'القسم',
    demoBanner: 'محاكاة نموذج DS-160 لوزارة الخارجية الأمريكية (مشروع دراسي) · تُحفظ البيانات محلياً فقط.',
  },
};

export function getStepTitle(step: StepMeta, lang: Language): string {
  if (lang === 'en') return step.en;
  if (lang === 'zh') return step.zh;
  return step.titles?.[lang] || step.en;
}

export function getStepDesc(step: StepMeta, lang: Language): string {
  return t(lang, step.descEn, step.descZh);
}

export function t(lang: Language, enText: string, zhText: string): string {
  if (lang === 'en') return enText;
  if (lang === 'zh') return zhText;
  return FIELD_TRANSLATIONS[enText]?.[lang] || enText;
}
