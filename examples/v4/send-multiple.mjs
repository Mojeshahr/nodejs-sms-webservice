#!/usr/bin/env node
/**
 * SendMultiple - متن و خط فرستنده جدا برای هر گیرنده.
 *
 * برای پیام‌های شخصی‌سازی‌شده که یک متن مشترک ندارند.
 * این متد در sandbox ارائه نمی‌شود؛ فقط روی سرور عملیاتی در دسترس است.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/send-multiple.mjs
 */

// docs:start
const sender = Number(process.env.PAYAM_RESAN_SENDER);

const payload = {
  apiKey: process.env.PAYAM_RESAN_API_KEY,
  recipients: [
    {
      sender: sender,
      destination: 9121112222,
      text: 'آقای محمدی، سفارش شما ارسال شد.',
      userTraceId: '1001',
    },
    {
      sender: sender,
      destination: 9121113333,
      text: 'خانم رضایی، سفارش شما ارسال شد.',
      userTraceId: '1002',
    },
  ],
};

const answer = await fetch('https://www.payam-resan.com/uapi/v4/SendMultiple', {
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
}
// docs:end
