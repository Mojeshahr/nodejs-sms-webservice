#!/usr/bin/env node
/**
 * StatusById - گزارش تحویل با شناسه پیام.
 *
 * شناسه‌ها رشته‌اند. دسته‌ای و با فاصله چند دقیقه بپرسید.
 * شرط را روی statusCode بگذارید، نه شرح فارسی status.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/status-by-id.mjs
 */

// docs:start
const payload = {
  apiKey: process.env.PAYAM_RESAN_API_KEY,
  ids: ['516000000000000001', '516000000000000002'],
};

const answer = await fetch('https://www.payam-resan.com/uapi/v4/StatusById', {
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

if (!Array.isArray(response.result)) {
  console.error('ساختار پاسخ وب‌سرویس معتبر نیست.');
  process.exit(1);
}

const pending = new Set([0, 1, 2, 3, 10]);

for (const message of response.result) {
  const again = pending.has(message.statusCode) ? ' (بعداً دوباره بپرسید)' : '';
  console.log(`${message.id}: ${message.status}${again}`);
  if (message.rejectionReason !== null) {
    console.log(`دلیل رد: ${message.rejectionReason}`);
  }
}
// docs:end
