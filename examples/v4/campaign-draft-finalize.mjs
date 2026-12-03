#!/usr/bin/env node
/**
 * campaign/draft/finalize - نهایی‌سازی پیش‌نویس.
 *
 * این متد ارسال را نهایی می‌کند؛ برخلاف submit، خطا پیش‌نویس را حذف نمی‌کند.
 * campaignId را از پاسخ ساخت پیش‌نویس بگیرید و ابتدا هزینه و issues را بررسی کنید.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/campaign-draft-finalize.mjs
 */

// docs:start
const payload = {
  apiKey: process.env.PAYAM_RESAN_API_KEY,
  campaignId: process.env.PAYAM_RESAN_CAMPAIGN_ID || '',
};

const answer = await fetch('https://www.payam-resan.com/uapi/v4/campaign/draft/finalize', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'source-app': 'fsc-nodejs',
  },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(5_000),
});

if (!answer.ok) {
  console.error(`خطای HTTP: ${answer.status}`);
  process.exit(1);
}

const response = await answer.json();

if (
  !response
  || typeof response.success !== 'boolean'
  || !['errorCode', 'error', 'moreInfo', 'result'].every(key => Object.hasOwn(response, key))
) {
  console.error('ساختار پاسخ وب‌سرویس معتبر نیست.');
  process.exit(1);
}

if (!response.success) {
  if (response.moreInfo) {
    console.error(`جزئیات: ${response.moreInfo}`);
  }
  console.error(`ناموفق. کد ${response.errorCode}: ${response.error}`);
  process.exit(1);
}

if (!response.result || typeof response.result !== 'object' || Array.isArray(response.result)) {
  console.error('ساختار پاسخ وب‌سرویس معتبر نیست.');
  process.exit(1);
}

console.log(`کمپین: ${response.result.campaignId}`);
console.log(`وضعیت: ${response.result.status} — ${response.result.statusTitle}`);
// null در پاسخ لزوماً زمان ارسال را مشخص نمی‌کند؛ وضعیت را هم بررسی کنید.
console.log(`زمان ارسال: ${response.result.scheduledAt ?? 'در پاسخ مشخص نشده'}`);
// docs:end
