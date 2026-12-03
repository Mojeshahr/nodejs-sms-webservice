#!/usr/bin/env node
/**
 * campaign/draft - ساخت پیش‌نویس و برآورد هزینه.
 *
 * این متد چیزی ارسال نمی‌کند؛ برای ارسال باید پیش‌نویس را نهایی کنید.
 * canAfford و readyToSubmit و issues را پیش از نهایی‌سازی بررسی کنید.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/campaign-draft.mjs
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

const answer = await fetch('https://www.payam-resan.com/uapi/v4/campaign/draft', {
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
console.log(`گیرندگان: ${response.result.totalRecipients}، حذف‌شده: ${response.result.excludedCount}`);
console.log(`اعتبار لازم: ${response.result.requiredCredit}، اعتبار فعلی: ${response.result.currentCredit} ریال`);
console.log(`اعتبار کافی: ${response.result.canAfford ? 'بله' : 'خیر'}`);
console.log(`آماده ثبت: ${response.result.readyToSubmit ? 'بله' : 'خیر'}`);

for (const issue of response.result.issues) {
  console.log(`نیاز به بررسی: ${issue}`);
}
// docs:end
