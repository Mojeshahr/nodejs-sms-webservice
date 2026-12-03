#!/usr/bin/env node
/**
 * campaign/submit - ساخت و نهایی‌سازی در یک درخواست.
 *
 * این متد ارسال را نهایی می‌کند و در صورت خطا پیش‌نویس ساخته‌شده را حذف می‌کند.
 * اگر اول برآورد هزینه می‌خواهید، campaign/draft را بردارید.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/campaign-submit.mjs
 */

// docs:start
const payload = {
  apiKey: process.env.PAYAM_RESAN_API_KEY,
  title: 'کمپین نمونه',
  note: 'نمونه اتصال Node.js',
  sender: Number(process.env.PAYAM_RESAN_SENDER),
  text: 'سفارش شما ثبت شد.',
  // وقت محلی تهران، بدون Z یا offset؛ null یعنی فوری.
  sendTime: null,
  recipients: [9121112222],
  phoneBookGroupIds: [],
};

const answer = await fetch('https://www.payam-resan.com/uapi/v4/campaign/submit', {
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
