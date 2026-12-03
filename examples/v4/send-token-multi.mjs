#!/usr/bin/env node
/**
 * SendTokenMulti - یک قالب، چند گیرنده.
 *
 * پارامترها به ترتیب شماره جای‌گاه {1} و {2} و ... قرار می‌گیرند.
 * این متد حتی برای یک گیرنده هم userTraceId می‌پذیرد؛ مجوز OTP لازم است.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/send-token-multi.mjs
 */

// docs:start
const payload = {
  apiKey: process.env.PAYAM_RESAN_API_KEY,
  templateKey: process.env.PAYAM_RESAN_TEMPLATE_KEY || 'verifycode',
  recipients: [
    {
      destination: 9121112222,
      userTraceId: '1001',
      parameters: ['123456'],
    },
    {
      destination: 9121113333,
      userTraceId: '1002',
      parameters: ['654321'],
    },
  ],
};

const answer = await fetch('https://www.payam-resan.com/uapi/v4/SendTokenMulti', {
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

// شناسه‌های پیام و پی‌گیری رشته‌اند؛ آن‌ها را به عدد تبدیل نکنید.
for (const message of response.result) {
  console.log(`${message.userTraceId} => شناسه ${message.id}`);
  console.log(`پارت: ${message.parts}، هزینه: ${message.credit} ریال`);
  console.log(`خط: ${message.sender}، متن نهایی: ${message.finalText}`);
}
// docs:end
