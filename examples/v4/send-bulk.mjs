#!/usr/bin/env node
/**
 * SendBulk - یک متن مشترک به چند گیرنده.
 *
 * کلید در بدنه JSON می‌رود و هر گیرنده شناسه پی‌گیری خودش را دارد.
 * پس از timeout، پیش از ارسال دوباره StatusByUserTraceId را بپرسید.
 *
 * جز خود Node به چیزی وابسته نیست. کپی کنید و در پروژه خودتان اجرا کنید.
 *
 *   PAYAM_RESAN_API_KEY=... node examples/v4/send-bulk.mjs
 */

// docs:start
const payload = {
  apiKey: process.env.PAYAM_RESAN_API_KEY,
  sender: Number(process.env.PAYAM_RESAN_SENDER),
  text: 'سفارش شما ثبت شد.',
  recipients: [
    {
      destination: 9121112222,
      userTraceId: '1001',
    },
    {
      destination: 9121113333,
      userTraceId: '1002',
    },
  ],
  // وقت محلی تهران، بدون Z یا offset؛ null یعنی فوری.
  sendTime: null,
};

const answer = await fetch('https://www.payam-resan.com/uapi/v4/SendBulk', {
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
