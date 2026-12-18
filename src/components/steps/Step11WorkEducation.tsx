import React from 'react';
import { Briefcase, GraduationCap, Languages } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, SelectField, TextAreaField, TextField, YesNoToggle } from '../FormControls';
import { OCCUPATION_OPTIONS } from '../../data/sampleData';
import { t, UI_TEXT } from '../../i18n/translations';

export const Step11WorkEducation: React.FC<StepProps> = ({ data, update, lang }) => {
  const ui = UI_TEXT[lang];

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, 'Present Work / Education / Training', '当前工作 / 学习 / 培训情况')}
        icon={<Briefcase className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectField
            label={t(lang, 'Primary Occupation', '主要职业类型')}
            value={data.primaryOccupation}
            onChange={(v) => update('primaryOccupation', v)}
            required
            options={OCCUPATION_OPTIONS.map((o) => ({
              value: o.value,
              label: lang === 'zh' ? o.zh : o.en,
            }))}
          />
          <TextField
            label={t(lang, 'Present Employer or School Name', '现工作单位或就读学校名称')}
            value={data.employerOrSchoolName}
            onChange={(v) => update('employerOrSchoolName', v)}
            uppercase
            required
          />
        </div>

        <TextField
          label={t(lang, 'Employer / School Street Address', '单位或学校街道地址')}
          value={data.employerStreet}
          onChange={(v) => update('employerStreet', v)}
          uppercase
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <TextField
            label={t(lang, 'City', '城市')}
            value={data.employerCity}
            onChange={(v) => update('employerCity', v)}
            uppercase
          />
          <TextField
            label={t(lang, 'State / Province', '省/州')}
            value={data.employerState}
            onChange={(v) => update('employerState', v)}
            uppercase
          />
          <TextField
            label={t(lang, 'Postal Code', '邮编')}
            value={data.employerPostalCode}
            onChange={(v) => update('employerPostalCode', v)}
            mono
          />
          <TextField
            label={t(lang, 'Country', '国家')}
            value={data.employerCountry}
            onChange={(v) => update('employerCountry', v)}
            uppercase
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextField
            label={t(lang, 'Work / School Phone', '单位/学校电话')}
            value={data.employerPhone}
            onChange={(v) => update('employerPhone', v)}
            mono
          />
          <TextField
            label={t(lang, 'Start Date', '入职 / 入学日期')}
            type="date"
            value={data.employmentStartDate}
            onChange={(v) => update('employmentStartDate', v)}
          />
          <TextField
            label={t(lang, 'Monthly Income (Local Currency)', '税前月收入（人民币）')}
            value={data.monthlyIncome}
            onChange={(v) => update('monthlyIncome', v)}
            placeholder="e.g. 25000 CNY"
            naLabel={ui.dna}
            naChecked={data.monthlyIncomeNA}
            onNaChange={(c) => update('monthlyIncomeNA', c)}
          />
        </div>

        <TextAreaField
          label={t(lang, 'Briefly Describe Your Duties / Major', '简要描述您的工作职责或所学专业')}
          value={data.dutiesDescription}
          onChange={(v) => update('dutiesDescription', v)}
          required
        />
      </FormCard>

      <FormCard
        title={t(lang, 'Previous Work & Education History', '既往工作与教育经历')}
        icon={<GraduationCap className="w-5 h-5" />}
      >
        <YesNoToggle
          question={t(lang, 'Were you previously employed?', '您以前是否曾有其他工作经历？')}
          value={data.previouslyEmployed}
          onChange={(v) => update('previouslyEmployed', v)}
          lang={lang}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label={t(lang, 'Previous Employer Name', '前雇主名称')}
              value={data.prevEmployerName}
              onChange={(v) => update('prevEmployerName', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'Job Title', '职位名称')}
              value={data.prevJobTitle}
              onChange={(v) => update('prevJobTitle', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'Employment Date From', '开始日期')}
              type="date"
              value={data.prevStartDate}
              onChange={(v) => update('prevStartDate', v)}
            />
            <TextField
              label={t(lang, 'Employment Date To', '结束日期')}
              type="date"
              value={data.prevEndDate}
              onChange={(v) => update('prevEndDate', v)}
            />
          </div>
        </YesNoToggle>

        <YesNoToggle
          question={t(
            lang,
            'Have you attended any educational institutions at a secondary level or above?',
            '您是否曾就读过高中（中等教育）及以上的学校？'
          )}
          value={data.attendedSecondaryAbove}
          onChange={(v) => update('attendedSecondaryAbove', v)}
          lang={lang}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label={t(lang, 'Name of Institution', '学校名称')}
              value={data.schoolName}
              onChange={(v) => update('schoolName', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'Course of Study', '所学专业 / 学科')}
              value={data.schoolCourseOfStudy}
              onChange={(v) => update('schoolCourseOfStudy', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'Date of Attendance From', '入学日期')}
              type="date"
              value={data.schoolStartDate}
              onChange={(v) => update('schoolStartDate', v)}
            />
            <TextField
              label={t(lang, 'Date of Attendance To', '毕业/预计毕业日期')}
              type="date"
              value={data.schoolEndDate}
              onChange={(v) => update('schoolEndDate', v)}
            />
          </div>
        </YesNoToggle>
      </FormCard>

      <FormCard
        title={t(lang, 'Additional Information', '补充背景信息')}
        icon={<Languages className="w-5 h-5" />}
      >
        <TextField
          label={t(lang, 'Languages You Speak', '掌握的语言')}
          value={data.languagesSpoken}
          onChange={(v) => update('languagesSpoken', v)}
          placeholder="e.g. MANDARIN CHINESE, ENGLISH"
          uppercase
          required
        />

        <YesNoToggle
          question={t(
            lang,
            'Have you traveled to any countries/regions within the last five years?',
            '过去五年内您是否去过其他国家或地区？'
          )}
          value={data.countriesVisitedLast5Years}
          onChange={(v) => update('countriesVisitedLast5Years', v)}
          lang={lang}
        >
          <TextField
            label={t(lang, 'List Countries / Regions Visited', '请列出去过的国家/地区')}
            value={data.countriesVisitedList}
            onChange={(v) => update('countriesVisitedList', v)}
            placeholder="e.g. JAPAN, SINGAPORE, UNITED KINGDOM"
            uppercase
            required
          />
        </YesNoToggle>

        <YesNoToggle
          question={t(lang, 'Have you ever served in the military?', '您是否曾服过兵役？')}
          value={data.militaryService}
          onChange={(v) => update('militaryService', v)}
          lang={lang}
        >
          <TextAreaField
            label={t(lang, 'Branch, Rank, Specialty & Dates', '军种、军衔、专长及服役起止日期')}
            value={data.militaryExplanation}
            onChange={(v) => update('militaryExplanation', v)}
            required
          />
        </YesNoToggle>
      </FormCard>
    </div>
  );
};
