import React from 'react';
import { Home, Phone, Share2, Plus, Trash2 } from 'lucide-react';
import type { StepProps } from './types';
import { FormCard, SelectField, TextField, YesNoToggle } from '../FormControls';
import { SOCIAL_MEDIA_PLATFORMS } from '../../data/sampleData';
import { t } from '../../i18n/translations';

export const Step07AddressPhone: React.FC<StepProps> = ({ data, update, lang }) => {
  const addSocial = () => {
    update('socialMedia', [
      ...data.socialMedia,
      { id: `sm-${Date.now()}`, platform: 'WECHAT / 微信', handle: '' },
    ]);
  };

  const removeSocial = (id: string) => {
    update(
      'socialMedia',
      data.socialMedia.filter((s) => s.id !== id)
    );
  };

  return (
    <div className="animate-fade-slide">
      <FormCard
        title={t(lang, 'Home & Mailing Address', '现居住地址与邮寄地址')}
        icon={<Home className="w-5 h-5" />}
      >
        <TextField
          label={t(lang, 'Home Street Address', '现居住街道地址')}
          value={data.homeStreet}
          onChange={(v) => update('homeStreet', v)}
          placeholder="e.g. NO. 30 SHUANGQING ROAD, HAIDIAN DISTRICT"
          uppercase
          required
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <TextField
            label={t(lang, 'City', '城市')}
            value={data.homeCity}
            onChange={(v) => update('homeCity', v)}
            uppercase
            required
          />
          <TextField
            label={t(lang, 'State / Province', '省 / 直辖市')}
            value={data.homeState}
            onChange={(v) => update('homeState', v)}
            uppercase
            required
          />
          <TextField
            label={t(lang, 'Postal Code', '邮政编码')}
            value={data.homePostalCode}
            onChange={(v) => update('homePostalCode', v)}
            mono
          />
          <TextField
            label={t(lang, 'Country / Region', '国家 / 地区')}
            value={data.homeCountry}
            onChange={(v) => update('homeCountry', v)}
            uppercase
            required
          />
        </div>

        <YesNoToggle
          question={t(
            lang,
            'Is your Mailing Address the same as your Home Address?',
            '您的邮寄地址是否与上述现居住地址一致？'
          )}
          value={data.mailingSameAsHome}
          onChange={(v) => update('mailingSameAsHome', v)}
          showChildrenOn="NO"
          lang={lang}
        >
          <TextField
            label={t(lang, 'Mailing Street Address', '邮寄街道地址')}
            value={data.mailingStreet}
            onChange={(v) => update('mailingStreet', v)}
            uppercase
            required
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TextField
              label={t(lang, 'City', '城市')}
              value={data.mailingCity}
              onChange={(v) => update('mailingCity', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'State / Province', '省/州')}
              value={data.mailingState}
              onChange={(v) => update('mailingState', v)}
              uppercase
            />
            <TextField
              label={t(lang, 'Country', '国家')}
              value={data.mailingCountry}
              onChange={(v) => update('mailingCountry', v)}
              uppercase
            />
          </div>
        </YesNoToggle>
      </FormCard>

      <FormCard
        title={t(lang, 'Phone & Email', '电话与电子邮箱')}
        icon={<Phone className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            label={t(lang, 'Primary Phone Number', '主要联系电话')}
            value={data.primaryPhone}
            onChange={(v) => update('primaryPhone', v)}
            placeholder="+86 13800138000"
            mono
            required
          />
          <TextField
            label={t(lang, 'Secondary Phone Number', '备用电话（选填）')}
            value={data.secondaryPhone}
            onChange={(v) => update('secondaryPhone', v)}
            mono
          />
          <TextField
            label={t(lang, 'Work Phone Number', '工作电话（选填）')}
            value={data.workPhone}
            onChange={(v) => update('workPhone', v)}
            mono
          />
          <TextField
            label={t(lang, 'Email Address', '电子邮箱')}
            type="email"
            value={data.email}
            onChange={(v) => update('email', v)}
            placeholder="name@example.com"
            required
          />
        </div>
      </FormCard>

      <FormCard
        title={t(lang, 'Social Media (Last 5 Years)', '社交媒体账号（近 5 年）')}
        subtitle={t(
          lang,
          'Official DS-160 requirement since 2019: list platforms and handles used in the past 5 years.',
          '美国国务院自 2019 年起要求的必填项：请列出过去 5 年内使用过的社交媒体平台及用户名/账号。'
        )}
        icon={<Share2 className="w-5 h-5" />}
      >
        <div className="space-y-3">
          {data.socialMedia.map((item) => (
            <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-5">
                <SelectField
                  label={t(lang, 'Social Media Platform', '社交平台')}
                  value={item.platform}
                  onChange={(val) =>
                    update(
                      'socialMedia',
                      data.socialMedia.map((s) => (s.id === item.id ? { ...s, platform: val } : s))
                    )
                  }
                  options={SOCIAL_MEDIA_PLATFORMS.map((p) => ({ value: p, label: p }))}
                />
              </div>
              <div className="md:col-span-6">
                <TextField
                  label={t(lang, 'Social Media Identifier / Handle', '账号 / 用户名 / ID')}
                  value={item.handle}
                  onChange={(val) =>
                    update(
                      'socialMedia',
                      data.socialMedia.map((s) => (s.id === item.id ? { ...s, handle: val } : s))
                    )
                  }
                  placeholder="e.g. @username"
                />
              </div>
              <div className="md:col-span-1 flex justify-end">
                {data.socialMedia.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSocial(item.id)}
                    className="mb-2 text-rose-500 hover:text-rose-700 p-2 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addSocial}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            {t(lang, 'Add Another Platform', '添加更多社交账号')}
          </button>
        </div>
      </FormCard>
    </div>
  );
};
