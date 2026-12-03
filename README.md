<div align="center">

<a href="https://payam-resan.com">
  <img src=".github/assets/logo.svg" width="64" height="64" alt="پیام رسان">
</a>

<h1>نمونه‌کدهای Node.js وب‌سرویس پیام رسان</h1>

اتصال به وب‌سرویس <a href="https://payam-resan.com"><b>پنل پیامکی پیام رسان</b></a> با Node.js<br>
یک فایل قابل اجرا به‌ازای هر متد سرویس، بدون هیچ وابستگی

[![API](https://img.shields.io/badge/API-V3%20%26%20V4-0a7cbd)](https://payam-resan.com)
[![Node](https://img.shields.io/badge/Node-18%2B-339933)](https://nodejs.org)
[![Dependencies](https://img.shields.io/badge/dependencies-none-2ea44f)](#شروع-سریع-نسخه-۳)
[![License](https://img.shields.io/badge/license-MIT-6e7781)](LICENSE)

<b>فارسی</b> · <a href="README.en.md">English</a>

</div>

<sub>دنبال زبان دیگری هستید؟ همین نمونه‌ها برای زبان‌های دیگر هم در
[github.com/Mojeshahr](https://github.com/Mojeshahr) هست.</sub>

---

## شروع سریع نسخه ۳

```bash
git clone https://github.com/Mojeshahr/nodejs-sms-webservice.git
cd nodejs-sms-webservice
cp .env.example .env
```

فایل `.env` را باز کنید و کلید و خط فرستنده‌تان را از پنل کاربری بگذارید:

```ini
PAYAM_RESAN_API_KEY=123456-XXXXXXXXXXXXXXX
PAYAM_RESAN_SENDER=30004040
```

نشانی هر نمونه نسخه ۳ مستقیماً در `fetch` با پایه
`https://www.payam-resan.com/api/V3` نوشته شده است. برای آزمون بدون ارسال
پیامک و مصرف اعتبار، آن را به `https://www.payam-resan.com/api/V3SandBox`
تغییر دهید. محیط آزمایشی هر کلیدی را می‌پذیرد و اطلاعات حساب ساختگی است؛
متد `TokenList` هم قالب‌های ساختگی برمی‌گرداند. برای بررسی کلید واقعی و
فهرست قالب‌های حساب، محیط عملیاتی را صدا بزنید.

نمونه‌ها فایل `.env` را خودکار نمی‌خوانند؛ مقدارها را پیش از اجرا در همان
ترمینال وارد محیط کنید:

```bash
set -a
. ./.env
set +a
```

اول اتصال را بیازمایید. این متد چیزی ارسال نمی‌کند و اعتباری مصرف نمی‌کند:

```bash
node examples/v3/account-info.mjs
```

اگر اعتبار و خطوط فعالتان را دید، اتصال برقرار است. پیش از اجرای فرمان زیر،
گیرندگان و متن نمونه را تغییر دهید؛ این فرمان با نشانی محیط عملیاتی پیام واقعی
می‌فرستد و اعتبار مصرف می‌کند:

```bash
node examples/v3/send.mjs
```

**نیازمندی:** Node.js نسخه ۱۸ یا بالاتر. نه `npm install` لازم است، نه
`package.json` و نه هیچ وابستگی دیگر. از Node 20 به بعد، فرمان
`node --env-file=.env examples/v3/account-info.mjs` متغیرها را از فایل می‌خواند.

---

## کدام متد نسخه ۳ را انتخاب کنم

<div dir="rtl">

| اگر…                                       | این متد                      |
| ------------------------------------------ | ---------------------------- |
| فقط می‌خواهید سریع یک پیامک بفرستید        | `Send`                       |
| متن یکسان به چند نفر، با پی‌گیری وضعیت     | `SendBulk`                   |
| متن متفاوت برای هر گیرنده                  | `SendMultiple`               |
| رمز یک‌بارمصرف یا هر قالب تأییدشده         | `SendTokenSingle`            |
| ارسال قالب با مقادیر جداشده با نقطه‌ویرگول | `SendTokenSingleConcatParam` |
| یک قالب برای چند نفر با مقادیر متفاوت      | `SendTokenMulti`             |

</div>

برای ارسال عملیاتی `SendBulk` بهترین انتخاب است: کلید را از نشانی بیرون
می‌برد و برای هر گیرنده شناسه پی‌گیری اختصاصی می‌پذیرد.

---

## متدهای نسخه ۳

<div dir="rtl">

| نمونه                                                                                        | متد سرویس                    | کار                                    |
| -------------------------------------------------------------------------------------------- | ---------------------------- | -------------------------------------- |
| [account-info.mjs](examples/v3/account-info.mjs)                                             | `AccountInfo`                | اعتبار و خطوط فعال                     |
| [send.mjs](examples/v3/send.mjs)                                                             | `Send`                       | یک متن به یک یا چند شماره، با GET      |
| [send-bulk.mjs](examples/v3/send-bulk.mjs)                                                   | `SendBulk`                   | یک متن به چند گیرنده، با شناسه پی‌گیری |
| [send-multiple.mjs](examples/v3/send-multiple.mjs)                                           | `SendMultiple`               | متن متفاوت برای هر گیرنده              |
| [send-token-single.mjs](examples/v3/send-token-single.mjs)                                   | `SendTokenSingle`            | ارسال قالب به یک شماره                 |
| [send-token-single-get.mjs](examples/v3/send-token-single-get.mjs)                           | `SendTokenSingle`            | همان، با GET                           |
| [send-token-single-concat-param.mjs](examples/v3/send-token-single-concat-param.mjs)         | `SendTokenSingleConcatParam` | ارسال قالب با پارامترها در یک رشته     |
| [send-token-single-concat-param-get.mjs](examples/v3/send-token-single-concat-param-get.mjs) | `SendTokenSingleConcatParam` | همان، با GET                           |
| [send-token-multi.mjs](examples/v3/send-token-multi.mjs)                                     | `SendTokenMulti`             | یک قالب، چند گیرنده                    |
| [token-list.mjs](examples/v3/token-list.mjs)                                                 | `TokenList`                  | فهرست قالب‌ها و وضعیت تأییدشان         |
| [status-by-id.mjs](examples/v3/status-by-id.mjs)                                             | `StatusById`                 | وضعیت با شناسه سامانه                  |
| [status-by-user-trace-id.mjs](examples/v3/status-by-user-trace-id.mjs)                       | `StatusByUserTraceId`        | وضعیت با شناسه خودتان                  |
| [get-inbox.mjs](examples/v3/get-inbox.mjs)                                                   | `GetInbox`                   | پیامک‌های رسیده به خطوط شما            |

</div>

هر نمونه کامل و مستقل است و جز خود Node به چیزی وابسته نیست. همین
فایل‌ها در [مستندات](https://docs.payam-resan.com) هم دیده می‌شوند.

در متد `SendTokenSingleConcatParam` به‌جای فیلدهای `p1` تا `p10`، مقدارهای قالب
به ترتیب جای‌گاه در یک رشته `p` با جداکننده `;` فرستاده می‌شوند. نمونه‌های این متد
برای قالب `postcode`، مقدار `BARCODE-AAA;شیراز` را برای جای‌گاه‌های `{1}` و `{2}` می‌فرستند.

---

## نمونه‌های نسخه ۴

این ۲۶ نمونه مستقل در [examples/v4/](examples/v4/) بر اساس
[مشخصات نسخه ۴](https://github.com/Mojeshahr/sms-webservice-spec/tree/main/specs/v4)
نوشته شده‌اند. نمونه‌های نسخه ۳ نیز در کنار آن‌ها باقی می‌مانند. نشانی پایه در هر
نمونه نسخه ۴ مستقیماً `https://www.payam-resan.com/uapi/v4` و بدون اسلش پایانی است.
پس از واردکردن متغیرهای محیطی به روش بالا، پیش از ارسال، کلید و اتصال را با این
عملیات فقط‌خواندنی بررسی کنید:

```bash
node examples/v4/get-account-info.mjs
```

برای متدهای قالب، متغیر `PAYAM_RESAN_TEMPLATE_KEY` را با کلید قالب تأییدشده از
متد `GetToken` پر کنید. برای تغییر مخاطبان، مقدار `PAYAM_RESAN_GROUP_ID` شناسه
گروه موجود دفترچه تلفن و برای نهایی‌سازی یا گزارش کمپین، مقدار
متغیر `PAYAM_RESAN_CAMPAIGN_ID` شناسه کمپین است. این تنظیمات اختیاری در
فایل [.env.example](.env.example) آمده‌اند. پیش از اجرای عملیاتی، گیرندگان و
مقدارهای نمونه را متناسب با پروژه تغییر دهید؛ عملیات دفترچه تلفن اطلاعات حساب را
تغییر می‌دهند و عملیات ارسال، نهایی‌سازی و ثبت کمپین می‌توانند پیام بفرستند و اعتبار مصرف کنند.

### متدهای نسخه ۴

<div dir="rtl">

| نمونه                                                                                        | روش HTTP و مسیر                       | کار                                                       |
| -------------------------------------------------------------------------------------------- | ------------------------------------- | --------------------------------------------------------- |
| [get-account-info.mjs](examples/v4/get-account-info.mjs)                                     | `POST /GetAccountInfo`                | اعتبار و خطوط مجاز                                        |
| [send.mjs](examples/v4/send.mjs)                                                             | `POST /Send`                          | یک متن به گیرندگان با شناسه پی‌گیری                       |
| [send-bulk.mjs](examples/v4/send-bulk.mjs)                                                   | `POST /SendBulk`                      | یک متن به چند گیرنده                                      |
| [send-multiple.mjs](examples/v4/send-multiple.mjs)                                           | `POST /SendMultiple`                  | متن متفاوت برای هر گیرنده                                 |
| [send-otp.mjs](examples/v4/send-otp.mjs)                                                     | `POST /SendOtp`                       | کد پیامکی ۴ تا ۸ رقمی بدون قالب اختصاصی                   |
| [send-voice-otp.mjs](examples/v4/send-voice-otp.mjs)                                         | `POST /SendVoiceOtp`                  | کد ۴ تا ۸ رقمی با تماس صوتی؛ شماره ثابت هم پذیرفته می‌شود |
| [send-token-multi.mjs](examples/v4/send-token-multi.mjs)                                     | `POST /SendTokenMulti`                | یک قالب تأییدشده برای چند گیرنده                          |
| [send-token-single.mjs](examples/v4/send-token-single.mjs)                                   | `POST /SendTokenSingle`               | قالب با پارامترهای جداگانه                                |
| [send-token-single-get.mjs](examples/v4/send-token-single-get.mjs)                           | `GET /SendTokenSingle`                | همان، با پارامترهای نشانی                                 |
| [send-token-single-concat-param.mjs](examples/v4/send-token-single-concat-param.mjs)         | `POST /SendTokenSingleConcatParam`    | قالب با پارامترهای جداشده با نقطه‌ویرگول                  |
| [send-token-single-concat-param-get.mjs](examples/v4/send-token-single-concat-param-get.mjs) | `GET /SendTokenSingleConcatParam`     | همان، با پارامترهای نشانی                                 |
| [get-token.mjs](examples/v4/get-token.mjs)                                                   | `POST /GetToken`                      | فهرست قالب‌ها و وضعیت تأیید؛ توکن ورود تولید نمی‌کند      |
| [status-by-id.mjs](examples/v4/status-by-id.mjs)                                             | `POST /StatusById`                    | وضعیت تحویل با شناسه پیام‌ها                              |
| [status-by-user-trace-id.mjs](examples/v4/status-by-user-trace-id.mjs)                       | `POST /StatusByUserTraceId`           | وضعیت تحویل با شناسه‌های پی‌گیری شما                      |
| [get-inbox.mjs](examples/v4/get-inbox.mjs)                                                   | `POST /GetInbox`                      | پیام‌های خوانده‌نشده؛ پیام‌های برگشتی خوانده‌شده می‌شوند  |
| [phonebook-groups.mjs](examples/v4/phonebook-groups.mjs)                                     | `POST /phonebook/groups`              | فهرست گروه‌های دفترچه تلفن                                |
| [phonebook-group.mjs](examples/v4/phonebook-group.mjs)                                       | `POST /phonebook/group`               | ساخت گروه                                                 |
| [phonebook-group-with-contacts.mjs](examples/v4/phonebook-group-with-contacts.mjs)           | `POST /phonebook/group-with-contacts` | ساخت گروه همراه مخاطبان                                   |
| [phonebook-contacts.mjs](examples/v4/phonebook-contacts.mjs)                                 | `POST /phonebook/contacts`            | افزودن یا ویرایش مخاطبان گروه                             |
| [phonebook-contacts-remove.mjs](examples/v4/phonebook-contacts-remove.mjs)                   | `POST /phonebook/contacts/remove`     | حذف مخاطبان گروه                                          |
| [campaign-draft.mjs](examples/v4/campaign-draft.mjs)                                         | `POST /campaign/draft`                | پیش‌نویس و برآورد هزینه بدون ارسال                        |
| [campaign-draft-finalize.mjs](examples/v4/campaign-draft-finalize.mjs)                       | `POST /campaign/draft/finalize`       | نهایی‌سازی پیش‌نویس برای ارسال                            |
| [campaign-submit.mjs](examples/v4/campaign-submit.mjs)                                       | `POST /campaign/submit`               | ساخت و نهایی‌سازی کمپین در یک درخواست                     |
| [campaign-get.mjs](examples/v4/campaign-get.mjs)                                             | `POST /campaign/get`                  | پیشرفت و هزینه کمپین                                      |
| [campaign-search.mjs](examples/v4/campaign-search.mjs)                                       | `POST /campaign/search`               | جست‌وجوی صفحه‌به‌صفحه کمپین‌ها                            |
| [campaign-recipients.mjs](examples/v4/campaign-recipients.mjs)                               | `POST /campaign/recipients`           | گیرندگان و وضعیت آن‌ها، صفحه‌به‌صفحه                      |

</div>

در نسخه ۴، هر دو متد `Send` و `SendBulk` از POST و اسکیمای درخواست
`SendBulkRequest` و پاسخ یکسان استفاده می‌کنند. هر دو چند گیرنده با شناسه
پی‌گیری جداگانه می‌پذیرند؛ مشخصات، جز مسیر متدها تفاوت رفتاری دیگری بیان نمی‌کند.
تفاوت GET و POST این دو متد در نسخه ۳ را به نسخه ۴ تعمیم ندهید.

مخاطبان دفترچه تلفن با `mobile` شناسایی می‌شوند. متد `phonebook/contacts`
اطلاعات شماره موجود را ویرایش یا شماره تازه را اضافه می‌کند؛ برای تغییر خود شماره،
مخاطب تازه را اضافه و شماره قدیمی را حذف کنید. پیش از حذف، موفقیت افزودن را
بررسی کنید. متد `phonebook/groups` فقط اطلاعات گروه و تعداد مخاطبان را برمی‌گرداند،
نه جزئیات مخاطبان؛ مشخصات، متدی برای دریافت فهرست مخاطبان ندارد.

**نام و نوع فیلدهای نسخه ۴ مهم است.** بدنه JSON در POST از `apiKey`،
`templateKey`، `destination`، فیلدهای `p1` تا `p10` یا `p` استفاده می‌کند؛ دو روش
ارسال با GET از `ApiKey`، `TemplateKey`، `Destination`، فیلدهای `P1` تا `P10` یا
`P` استفاده می‌کنند. برای نرفتن اطلاعات محرمانه در نشانی، POST را ترجیح بدهید.
پاسخ JSON را به شیء تبدیل و معتبر بودنش را پیش از خواندن `success`، `errorCode`،
`error`، `moreInfo` و `result` بررسی کنید. دریافت HTTP `200` به‌تنهایی موفقیت
نیست؛ پاسخ HTTP `429` و دیگر خطاهای HTTP ممکن است این پاکت را نداشته باشند.
کد خطای API برابر `20` با نام `OtpApiLimitReached` یعنی سهمیه مجزای روزانه یا
شبانه OTP حساب تمام شده است؛ این خطا با محدودیت نرخ درخواست HTTP `429` تفاوت دارد.

شناسه پیام، پی‌گیری، گروه و کمپین را در تمام مسیر رشته نگه دارید؛ آرایه‌های
`ids` و `userTraceIds` در درخواست وضعیت هم رشته می‌گیرند. هرجا ورودی
`userTraceId` وجود دارد آن را بفرستید و پس از نتیجه نامعلوم، پیش از ارسال مجدد
با `StatusByUserTraceId` استعلام کنید. دو متد قالب تکی ورودی شناسه پی‌گیری ندارند؛
متد `SendTokenMulti` برای هر گیرنده آن را می‌پذیرد. مقدار `status` قالب:
`1` در انتظار، `2` تأییدشده، `3` ردشده و `4` رد قطعی است. فیلد فرستنده پیام
ورودی `from` است؛ نسخه ۳ از `Form` استفاده می‌کند. پیام‌های برگشتی را در کار
پس‌زمینه ذخیره کنید، چون `GetInbox` آن‌ها را خوانده‌شده می‌کند.

برای گزارش تحویل، شرط را روی `statusCode` بگذارید، نه متن فارسی `status`.
کدهای `0`، `1`، `2`، `3` و `10` هنوز در جریان‌اند؛ چند دقیقه بعد دوباره
استعلام کنید. کد `8` در `StatusByUserTraceId` یعنی شناسه پی‌گیری پیدا نشده است.
فایل [نمونه پی‌گیری](examples/v4/status-by-user-trace-id.mjs) این حالت را جدا
بررسی می‌کند و در صورت وجود، مقدار `rejectionReason` را هم نمایش می‌دهد.

زمان‌های نسخه ۴ به وقت محلی تهران (`UTC+03:30`) و بدون `Z` یا offset هستند.
برای فیلدهای `date-time-local` از `YYYY-MM-DDTHH:mm:ss` با بخش اعشاری اختیاری
ثانیه استفاده کنید؛ قالب فیلد `time` پیام ورودی `yyyy-MM-dd HH:mm:ss` است.
مقدار `sendTime: null` در کمپین یعنی ارسال فوری. شکست نهایی‌سازی، پیش‌نویس را
نگه می‌دارد؛ شکست `campaign/submit` آن را حذف می‌کند. جست‌وجو و گیرندگان کمپین
از `page: 1` تا `totalPages` با فیلدهای `items` و `totalCount` صفحه‌بندی می‌شوند؛
اندازه صفحه را سرور تعیین می‌کند. دریافت گیرندگان را پس از `recipientsSeeded: true`
انجام دهید. وضعیت گیرنده کمپین جدول کد جداگانه‌ای از وضعیت تحویل پیام دارد.
مبلغ‌ها به ریال هستند؛ مقدار `reducedCredit` مبلغ کسرشده منهای مبلغ برگشتی است.
زمان `createdAt` کمپین، زمان ساخت است، نه زمان درخواستی `sendTime`.
خالی بودن `scheduledAt` پاسخ را به معنی ارسال فوری نگیرید؛ وضعیت کمپین را
بررسی کنید. پایان پردازش به معنی تحویل به همه گیرندگان نیست؛ وضعیت هر گیرنده را
ببینید. جست‌وجوی کمپین، کمپین‌های ساخته‌شده با API را فهرست می‌کند، نه لزوماً
همه کمپین‌های ساخته‌شده در پنل حساب.

### آزمون نسخه ۴ بدون ارسال عملیاتی

از نمونه دلخواه نسخه ۴ یک کپی بگیرید و نشانی پایه در `fetch` یا `url` را به
`https://www.payam-resan.com/uapi/v4/sandbox` و بدون اسلش پایانی تغییر دهید.
متغیرهای محیطی لازم برای همان نمونه را تنظیم و صادر کنید، سپس کپی را با Node.js
اجرا کنید. نمونه اصلی با نشانی محیط عملیاتی را تغییر ندهید.

محیط sandbox پیام واقعی نمی‌فرستد و اعتباری کم نمی‌کند. متد `SendMultiple`
در این محیط پشتیبانی نمی‌شود؛ دریافت HTTP `404` یا `405` موفقیت آزمون نیست.
دیگر پاسخ‌های ناموفق HTTP یا پاکت پاسخ نامعتبر یا خالی، شکست آزمون محسوب
می‌شوند. آزمون sandbox کلید، مجوز یا تحویل پیام در محیط عملیاتی را ثابت نمی‌کند.

---

## مهلت درخواست‌ها

همه نمونه‌ها با `AbortSignal.timeout` برای درخواست HTTP مهلت تعیین می‌کنند:

<div dir="rtl">

| نسخه API | مهلت در نمونه‌ها               |
| -------- | ------------------------------ |
| V3       | ۳۰ ثانیه (`30_000` میلی‌ثانیه) |
| V4       | ۵ ثانیه (`5_000` میلی‌ثانیه)   |

</div>

این مقدار حداکثر زمان درخواست، از جمله خواندن پاسخ، است. پایان مهلت، درخواست
سمت برنامه را قطع می‌کند؛ به معنی رد یا لغو عملیات
در سرور نیست. نمونه‌ها خودکار تلاش دوباره نمی‌کنند. برای ارسال دارای شناسه
پی‌گیری، پیش از ارسال مجدد از `StatusByUserTraceId` استعلام بگیرید. برای دیگر
تغییرات هم پیش از تکرار، نتیجه را در حساب بررسی کنید.

همه نمونه‌ها هدر اختیاری `source-app: fsc-nodejs` را نیز می‌فرستند. این هدر
نام برنامه فراخوان را در گزارش درخواست‌ها مشخص می‌کند و جایگزین کلید API نیست.

---

## چرا پسوند mjs

با `.mjs` تابع `await` در سطح فایل کار می‌کند و به `package.json` نیازی نیست،
پس هر فایل تنها با `node <file>` اجرا می‌شود.

اگر پروژه شما CommonJS است، همان کد را داخل یک تابع async بگذارید:

```js
async function main() {
  // بدنه نمونه، بدون تغییر
}

main();
```

---

## استفاده از نمونه‌های نسخه ۳ در پروژه خودتان

این مخزن یک بسته npm نیست. هر نمونه مستقل است و کپی‌کردن فایل در پروژه کافی است.
کلید و خط فرستنده را در محیط تعریف کنید:

```bash
export PAYAM_RESAN_API_KEY='123456-XXXXXXXXXXXXXXX'
export PAYAM_RESAN_SENDER='30004040'
```

اگر فقط شکل درخواست را لازم دارید، بدنه و بررسی پاسخ را بردارید؛ این کد تنها
از `fetch` خود Node استفاده می‌کند:

```js
const payload = {
  ApiKey: process.env.PAYAM_RESAN_API_KEY,
  Sender: Number(process.env.PAYAM_RESAN_SENDER),
  Text: "سفارش شما ثبت شد.",
  Recipients: [
    { Destination: 9121112222, UserTraceId: 1001 },
    { Destination: 9121113333, UserTraceId: 1002 },
  ],
};

const answer = await fetch("https://www.payam-resan.com/api/V3/SendBulk", {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "source-app": "fsc-nodejs",
  },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(30_000),
});

if (!answer.ok) {
  console.error(`خطای HTTP: ${answer.status}`);
  process.exit(1);
}

const response = await answer.json();

if (!response || typeof response.Success !== "boolean") {
  console.error("ساختار پاسخ وب‌سرویس معتبر نیست.");
  process.exit(1);
}

if (!response.Success) {
  console.error(`ناموفق. کد ${response.ErrorCode}: ${response.Error}`);
  process.exit(1);
}
```

یک بسته نصب‌شدنی npm هم در برنامه هست و در مخزن جداگانه‌ای منتشر می‌شود.

---

## چهار نکته نسخه ۳ که وقت‌تان را می‌خرد

> [!IMPORTANT]
> دریافت HTTP `200` به‌تنهایی موفقیت نیست؛ پاسخ معمول می‌تواند در `Success`
> ناموفق باشد و علت را در `ErrorCode` و `Error` برگرداند. پاسخ HTTP `429` و
> دیگر خطاها ممکن است پاکت معمول را نداشته باشند؛ پیش از خواندن فیلدها، JSON را
> اعتبارسنجی کنید.

> [!WARNING]
> متن پیامک را خودتان url-encode نکنید. `URLSearchParams` این کار را یک بار
> انجام می‌دهد؛ اگر پیش از آن هم `encodeURIComponent()` بزنید، گیرنده به‌جای متن فارسی
> `%D8%A7%D8%B3%D8%AA` می‌بیند.

**شماره گیرنده بدون صفر ابتدایی.** `9121112222` یا با کد کشور
`989121112222`. حداکثر ۹۹ گیرنده در هر درخواست.

**وضعیت پیامک بلافاصله نهایی نیست.** از `0` (در صف سامانه) شروع می‌شود و تا
`4` (تحویل به گوشی) چند مرحله جلو می‌رود. بین ارسال و استعلام چند دقیقه فاصله
بدهید.

---

## امنیت کلید

> [!CAUTION]
> کلید API یک راز است، مثل رمز عبور. هر کسی که داشته باشد می‌تواند از اعتبار
> شما پیامک بفرستد.

- در کد ننویسیدش. در `.env` بگذارید که در `.gitignore` هست.
- در جاوااسکریپت سمت مرورگر یا در اپلیکیشن موبایل کامپایل‌شده نگذاریدش.
- برای ارسال، متدهای `POST` را ترجیح بدهید. در `GET` کلید داخل نشانی می‌رود و
  در لاگ وب‌سرور، تاریخچه مرورگر و هدر `Referer` ثبت می‌شود.
- اگر جایی لو رفت، از پنل باطلش کنید و کلید تازه بگیرید.

---

## ساختار

<div dir="rtl">

| مسیر                         | چیست                         |
| ---------------------------- | ---------------------------- |
| [examples/v3/](examples/v3/) | ۱۳ نمونه مستقل عملیات نسخه ۳ |
| [examples/v4/](examples/v4/) | ۲۶ نمونه مستقل عملیات نسخه ۴ |
| [.env.example](.env.example) | نمونه متغیرهای محیطی         |

</div>

پوشه‌های نسخه‌دار، نمونه‌های نسخه ۳ و ۴ را جدا نگه می‌دارند.

---

## مستندات و پشتیبانی

راهنمای کامل وب‌سرویس در [docs.payam-resan.com](https://docs.payam-resan.com)
است. توصیف ماشین‌خوان OpenAPI هم در
[sms-webservice-spec](https://github.com/Mojeshahr/sms-webservice-spec).

سؤال یا خطایی هست؟ [issue باز کنید](https://github.com/Mojeshahr/nodejs-sms-webservice/issues)
یا با [پشتیبانی](https://payam-resan.com) تماس بگیرید.

## مجوز

منتشرشده با مجوز MIT. متن کامل در [`LICENSE`](LICENSE).

<br>
<div align="center">
  <sub>
    <img src=".github/assets/logo.svg" width="16" height="16" alt="" align="top">
    &nbsp;<b>پنل پیامکی پیام رسان - موج شهر</b>&nbsp;
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/mojeshahr-dark.svg">
      <img src=".github/assets/mojeshahr-light.svg" width="16" height="16" alt="" align="top">
    </picture>
  </sub>
  <br>
  <sub>
    <a href="https://payam-resan.com">payam-resan.com</a>
    &nbsp;·&nbsp;
    <a href="https://mojeshahr.ir">mojeshahr.ir</a>
  </sub>
</div>
