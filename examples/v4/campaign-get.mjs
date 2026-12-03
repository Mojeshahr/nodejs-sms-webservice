#!/usr/bin/env node
/**
 * campaign/get - پیشرفت و هزینه خالص کمپین.
 *
 * reducedCredit مبلغ کسرشده منهای مبلغ برگشتی و به ریال است.
 * فهرست گیرندگان فقط پس از recipientsSeeded برابر true آماده دریافت است.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/campaign-get.mjs
 */

// docs:start
const payload = {
  apiKey: process.env.PAYAM_RESAN_API_KEY,
  campaignId: process.env.PAYAM_RESAN_CAMPAIGN_ID || '',
};

const answer = await fetch('https://www.payam-resan.com/uapi/v4/campaign/get', {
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

console.log(`کمپین: ${response.result.campaignId}، ${response.result.title}`);
console.log(`وضعیت: ${response.result.status} — ${response.result.statusTitle}`);
console.log(`پیشرفت: ${response.result.processed} از ${response.result.total} (${response.result.percent}٪)`);
console.log(`هزینه خالص: ${response.result.reducedCredit} ریال`);
console.log(`گیرندگان آماده‌اند: ${response.result.recipientsSeeded ? 'بله' : 'خیر'}`);

for (const count of response.result.statusCounts) {
  // این status از جدول گیرندگان کمپین است، نه جدول StatusById.
  console.log(`${count.status}: ${count.title} — ${count.count}`);
}
// docs:end
