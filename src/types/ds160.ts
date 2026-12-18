export type Language =
  | 'en'
  | 'zh'
  | 'zh-TW'
  | 'es'
  | 'fr'
  | 'ja'
  | 'ko'
  | 'de'
  | 'pt'
  | 'ru'
  | 'ar';

export type YesNo = 'YES' | 'NO' | '';

export type StepId =
  | 'getting_started'
  | 'personal_1'
  | 'personal_2'
  | 'travel'
  | 'companions'
  | 'previous_travel'
  | 'address_phone'
  | 'passport'
  | 'us_contact'
  | 'family'
  | 'work_education'
  | 'security'
  | 'review_submit';

export interface CompanionItem {
  id: string;
  surnames: string;
  givenNames: string;
  relationship: string;
}

export interface SocialMediaItem {
  id: string;
  platform: string;
  handle: string;
}

export interface PreviousVisitItem {
  id: string;
  arrivalDate: string;
  lengthOfStay: string;
  unit: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';
}

export interface DS160Data {
  // Meta
  applicationId: string;
  lastSavedAt: string;
  submitted: boolean;
  submittedAt: string;

  // 1. Getting Started
  location: string;
  securityQuestion: string;
  securityAnswer: string;
  photoUploaded: boolean;
  photoDataUrl: string;

  // 2. Personal Information 1
  surnames: string;
  givenNames: string;
  fullNameNative: string;
  fullNameNativeNA: boolean;
  otherNamesUsed: YesNo;
  otherSurnames: string;
  otherGivenNames: string;
  telecodeName: YesNo;
  telecodeSurnames: string;
  telecodeGivenNames: string;
  sex: 'MALE' | 'FEMALE' | '';
  maritalStatus: 'MARRIED' | 'SINGLE' | 'DIVORCED' | 'WIDOWED' | 'SEPARATED' | '';
  dob: string;
  birthCity: string;
  birthState: string;
  birthStateNA: boolean;
  birthCountry: string;

  // 3. Personal Information 2
  nationality: string;
  otherNationality: YesNo;
  otherNationalityCountry: string;
  otherNationalityPassport: string;
  permanentResidentOther: YesNo;
  permanentResidentCountry: string;
  nationalId: string;
  nationalIdNA: boolean;
  usSsn: string;
  usSsnNA: boolean;
  usTaxId: string;
  usTaxIdNA: boolean;

  // 4. Travel Information
  purposeOfTrip: string;
  specifyVisaClass: string;
  specificTravelPlans: YesNo;
  intendedArrivalDate: string;
  intendedLengthOfStay: string;
  intendedLengthUnit: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';
  usStayStreet: string;
  usStayCity: string;
  usStayState: string;
  usStayZip: string;
  tripPayer: 'SELF' | 'OTHER_PERSON' | 'PRESENT_EMPLOYER' | 'US_ORG' | '';
  payerName: string;
  payerRelationship: string;
  payerPhone: string;
  payerEmail: string;

  // 5. Travel Companions
  travelingWithOthers: YesNo;
  travelingAsGroup: YesNo;
  groupName: string;
  companions: CompanionItem[];

  // 6. Previous U.S. Travel
  everInUS: YesNo;
  previousVisits: PreviousVisitItem[];
  everIssuedVisa: YesNo;
  lastVisaDate: string;
  lastVisaNumber: string;
  sameTypeVisa: YesNo;
  sameCountryVisa: YesNo;
  tenPrinted: YesNo;
  everRefusedVisa: YesNo;
  refusedExplanation: string;
  immigrantPetitionFiled: YesNo;
  immigrantPetitionExplanation: string;

  // 7. Address and Phone
  homeStreet: string;
  homeCity: string;
  homeState: string;
  homePostalCode: string;
  homeCountry: string;
  mailingSameAsHome: YesNo;
  mailingStreet: string;
  mailingCity: string;
  mailingState: string;
  mailingPostalCode: string;
  mailingCountry: string;
  primaryPhone: string;
  secondaryPhone: string;
  workPhone: string;
  email: string;
  socialMedia: SocialMediaItem[];

  // 8. Passport
  passportType: 'REGULAR' | 'OFFICIAL' | 'DIPLOMATIC' | 'OTHER' | '';
  passportNumber: string;
  passportBookNumber: string;
  passportBookNumberNA: boolean;
  passportIssuingCountry: string;
  passportIssuedCity: string;
  passportIssuedState: string;
  passportIssuedCountry: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  passportLostOrStolen: YesNo;
  passportLostExplanation: string;

  // 9. U.S. Point of Contact
  usContactName: string;
  usContactNameDK: boolean;
  usContactOrg: string;
  usContactOrgDK: boolean;
  usContactRelationship: string;
  usContactStreet: string;
  usContactCity: string;
  usContactState: string;
  usContactZip: string;
  usContactPhone: string;
  usContactEmail: string;

  // 10. Family Information
  fatherSurnames: string;
  fatherGivenNames: string;
  fatherDob: string;
  fatherDobDK: boolean;
  fatherInUS: YesNo;
  fatherUSStatus: string;
  motherSurnames: string;
  motherGivenNames: string;
  motherDob: string;
  motherDobDK: boolean;
  motherInUS: YesNo;
  motherUSStatus: string;
  immediateRelativesInUS: YesNo;
  relativeInUSName: string;
  relativeInUSRelationship: string;
  relativeInUSStatus: string;
  spouseSurnames: string;
  spouseGivenNames: string;
  spouseDob: string;
  spouseNationality: string;
  spouseBirthCity: string;
  spouseBirthCountry: string;
  spouseAddressSame: YesNo;

  // 11. Present Work / Education / Training
  primaryOccupation: string;
  employerOrSchoolName: string;
  employerStreet: string;
  employerCity: string;
  employerState: string;
  employerPostalCode: string;
  employerCountry: string;
  employerPhone: string;
  employmentStartDate: string;
  monthlyIncome: string;
  monthlyIncomeNA: boolean;
  dutiesDescription: string;
  previouslyEmployed: YesNo;
  prevEmployerName: string;
  prevJobTitle: string;
  prevStartDate: string;
  prevEndDate: string;
  attendedSecondaryAbove: YesNo;
  schoolName: string;
  schoolCourseOfStudy: string;
  schoolStartDate: string;
  schoolEndDate: string;
  languagesSpoken: string;
  countriesVisitedLast5Years: YesNo;
  countriesVisitedList: string;
  militaryService: YesNo;
  militaryExplanation: string;

  // 12. Security and Background
  securityAnswers: Record<string, YesNo>;
  securityExplanations: Record<string, string>;

  // 13. Review & Sign
  preparerAssisted: YesNo;
  signPassportNumber: string;
  signCaptchaInput: string;
  signCertified: boolean;
}
