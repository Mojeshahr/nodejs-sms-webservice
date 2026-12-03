#!/usr/bin/env node
/**
 * TokenList - قالب‌های حساب، با کلید و متن و وضعیت تأییدشان.
 *
 * برای پیدا کردن TemplateKey که متدهای ارسال قالب لازم دارند. این متد هم مثل
 * AccountInfo از بررسی اعتبار معاف است.
 *
 * سرور آزمایشی قالب‌های ساختگی برمی‌گرداند. برای فهرست واقعی حساب، سرور
 * عملیاتی را صدا بزنید؛ چیزی نمی‌فرستد و اعتباری مصرف نمی‌کند.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v3/token-list.mjs
 */

// docs:start
const payload = { ApiKey: process.env.PAYAM_RESAN_API_KEY };

const answer = await fetch('https://www.payam-resan.com/api/V3/TokenList', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'source-app': 'fsc-nodejs',
  },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(30_000),
});

if (!answer.ok) {
  console.error(`خطای HTTP: ${answer.status}`);
  process.exit(1);
}

const response = await answer.json();

if (!response || typeof response.Success !== 'boolean') {
  console.error('ساختار پاسخ وب‌سرویس معتبر نیست.');
  process.exit(1);
}

if (!response.Success) {
  console.error(`ناموفق. کد ${response.ErrorCode}: ${response.Error}`);
  process.exit(1);
}

for (const template of response.Result) {
  const sendable = template.Status === 2 ? 'قابل ارسال' : 'قابل ارسال نیست';
  console.log(`${template.Key} (${sendable}): ${template.TextTemplate}`);
}
// docs:end
