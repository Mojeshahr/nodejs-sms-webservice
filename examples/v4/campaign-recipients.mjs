#!/usr/bin/env node
/**
 * campaign/recipients - گیرندگان و وضعیت هر کدام.
 *
 * پس از recipientsSeeded برابر true در campaign/get این متد را اجرا کنید.
 * وضعیت گیرنده کمپین با StatusById فرق دارد؛ null یعنی هنوز ارسال نشده است.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/campaign-recipients.mjs
 */

// docs:start
const payload = {
  apiKey: process.env.PAYAM_RESAN_API_KEY,
  campaignId: process.env.PAYAM_RESAN_CAMPAIGN_ID || '',
  page: 1,
};

const answer = await fetch('https://www.payam-resan.com/uapi/v4/campaign/recipients', {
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

console.log(`صفحه ${response.result.page} از ${response.result.totalPages}، کل: ${response.result.totalCount}`);

for (const recipient of response.result.items) {
  const status = recipient.status === null ? 'هنوز ارسال نشده' : String(recipient.status);
  console.log(`${recipient.mobile}: ${status} — ${recipient.statusTitle}، ${recipient.reducedCredit} ریال`);
  console.log(`زمان ارسال: ${recipient.sentAt ?? 'ثبت نشده'}`);
}
// برای صفحه بعد page را زیاد کنید؛ از totalPages جلوتر نروید.
// docs:end
