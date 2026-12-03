#!/usr/bin/env node
/**
 * GetAccountInfo - اعتبار و خطوط مجاز کلید.
 *
 * برای آزمودن اتصال، این متد را اول اجرا کنید؛ چیزی ارسال نمی‌کند.
 * مبلغ credit به ریال است و availableSenders خطوط مجاز همین کلید هستند.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/get-account-info.mjs
 */

// docs:start
const payload = {
  apiKey: process.env.PAYAM_RESAN_API_KEY,
};

const answer = await fetch('https://www.payam-resan.com/uapi/v4/GetAccountInfo', {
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

console.log(`اعتبار: ${response.result.credit} ریال`);

for (const line of response.result.availableSenders) {
  console.log(`خط: ${line}`);
}
// docs:end
