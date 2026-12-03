#!/usr/bin/env node
/**
 * SendTokenSingleConcatParam - پارامترهای قالب در نشانی.
 *
 * نام رشته در query برابر P است و مقدارها با ; جدا می‌شوند.
 * POST ترجیح دارد؛ کلید و پارامترها در GET داخل نشانی و لاگ ثبت می‌شوند.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/send-token-single-concat-param-get.mjs
 */

// docs:start
const query = new URLSearchParams({
  ApiKey: process.env.PAYAM_RESAN_API_KEY,
  TemplateKey: process.env.PAYAM_RESAN_TEMPLATE_KEY || 'verifycode',
  Destination: '9121112222',
  P: '123456',
});

// URLSearchParams پارامترها را دقیقاً یک بار encode می‌کند.
const url = `https://www.payam-resan.com/uapi/v4/SendTokenSingleConcatParam?${query}`;

const answer = await fetch(url, {
  headers: { 'source-app': 'fsc-nodejs' },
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

// شناسه‌های پیام و پی‌گیری رشته‌اند؛ آن‌ها را به عدد تبدیل نکنید.
for (const message of response.result) {
  console.log(`${message.userTraceId} => شناسه ${message.id}`);
  console.log(`پارت: ${message.parts}، هزینه: ${message.credit} ریال`);
  console.log(`خط: ${message.sender}، متن نهایی: ${message.finalText}`);
}
// docs:end
