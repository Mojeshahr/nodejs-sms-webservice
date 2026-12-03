<div align="center">

<a href="https://payam-resan.com">
  <img src=".github/assets/logo.svg" width="64" height="64" alt="Payam Resan">
</a>

<h1>Node.js examples for the Payam Resan SMS web service</h1>

Connect to the <a href="https://payam-resan.com"><b>Payam Resan SMS panel</b></a> from Node.js<br>
one runnable file per API method, no dependencies

[![API](https://img.shields.io/badge/API-V3%20%26%20V4-0a7cbd)](https://payam-resan.com)
[![Node](https://img.shields.io/badge/Node-18%2B-339933)](https://nodejs.org)
[![Dependencies](https://img.shields.io/badge/dependencies-none-2ea44f)](#quick-start-v3)
[![License](https://img.shields.io/badge/license-MIT-6e7781)](LICENSE)

<a href="README.md">فارسی</a> · <b>English</b>

</div>

<sub>Looking for another language? The same examples exist for the other
languages at [github.com/Mojeshahr](https://github.com/Mojeshahr).</sub>

---

## Quick start (V3)

```bash
git clone https://github.com/Mojeshahr/nodejs-sms-webservice.git
cd nodejs-sms-webservice
cp .env.example .env
```

Open `.env` and put in the API key and sender line from your account panel:

```ini
PAYAM_RESAN_API_KEY=123456-XXXXXXXXXXXXXXX
PAYAM_RESAN_SENDER=30004040
```

Each V3 example uses `https://www.payam-resan.com/api/V3` directly in `fetch`.
To test without sending SMS or spending credit, change that URL in the example
to `https://www.payam-resan.com/api/V3SandBox`. The sandbox accepts any key
and returns simulated account data; `TokenList` returns mock templates. Use
production to verify your real key and retrieve your account’s templates.

The examples do not load `.env` automatically. Export its values in the same
terminal before running an example:

```bash
set -a
. ./.env
set +a
```

Test the connection first. This method sends nothing and costs no credit:

```bash
node examples/v3/account-info.mjs
```

If it prints your balance and active sender lines, the connection works.
Before running the following command, replace the example's sample recipients
and text: it sends real messages and spends credit at the production URL.

```bash
node examples/v3/send.mjs
```

**Requires** Node.js 18 or later. No `npm install`, `package.json` or dependencies.
On Node 20 and later, `node --env-file=.env examples/v3/account-info.mjs`
loads the environment file for you.

---

## Which V3 method do I want

| If you want to… | Use |
|---|---|
| just send one message, quickly | `Send` |
| send the same text to several people and track each one | `SendBulk` |
| send a different text to each recipient | `SendMultiple` |
| send a one-time password or any approved template | `SendTokenSingle` |
| send a template with semicolon-separated values | `SendTokenSingleConcatParam` |
| send one template to several people with different values | `SendTokenMulti` |

For production sending, `SendBulk` is the best choice: it keeps the API key out
of the URL and accepts your own tracking id for every recipient.

---

## The V3 methods

| Example | Service method | What it does |
|---|---|---|
| [account-info.mjs](examples/v3/account-info.mjs) | `AccountInfo` | Balance and active sender lines |
| [send.mjs](examples/v3/send.mjs) | `Send` | One text to one or more numbers, over GET |
| [send-bulk.mjs](examples/v3/send-bulk.mjs) | `SendBulk` | One text to many recipients, with tracking ids |
| [send-multiple.mjs](examples/v3/send-multiple.mjs) | `SendMultiple` | A different text per recipient |
| [send-token-single.mjs](examples/v3/send-token-single.mjs) | `SendTokenSingle` | Send a template to one number |
| [send-token-single-get.mjs](examples/v3/send-token-single-get.mjs) | `SendTokenSingle` | The same, over GET |
| [send-token-single-concat-param.mjs](examples/v3/send-token-single-concat-param.mjs) | `SendTokenSingleConcatParam` | Send a template with its parameters in one string |
| [send-token-single-concat-param-get.mjs](examples/v3/send-token-single-concat-param-get.mjs) | `SendTokenSingleConcatParam` | The same, over GET |
| [send-token-multi.mjs](examples/v3/send-token-multi.mjs) | `SendTokenMulti` | One template, many recipients |
| [token-list.mjs](examples/v3/token-list.mjs) | `TokenList` | Your templates and their approval status |
| [status-by-id.mjs](examples/v3/status-by-id.mjs) | `StatusById` | Delivery status by the service's id |
| [status-by-user-trace-id.mjs](examples/v3/status-by-user-trace-id.mjs) | `StatusByUserTraceId` | Delivery status by your own id |
| [get-inbox.mjs](examples/v3/get-inbox.mjs) | `GetInbox` | Messages people sent to your lines |

`SendTokenSingleConcatParam` sends the template values in one `p` string,
separated by `;` in placeholder order, instead of individual `p1` to `p10`
fields. The examples use `BARCODE-AAA;شیراز` for placeholders `{1}` and `{2}`
of the `postcode` template.

---

## V4 examples

The 26 standalone examples in [examples/v4/](examples/v4/) follow the
[V4 specification](https://github.com/Mojeshahr/sms-webservice-spec/tree/main/specs/v4).
V3 examples remain available alongside them. Each V4 example uses the production
base URL `https://www.payam-resan.com/uapi/v4`, without a trailing slash.
After exporting your environment variables as above, check your key and connection
with this read-only operation before sending:

```bash
node examples/v4/get-account-info.mjs
```

For template operations, set `PAYAM_RESAN_TEMPLATE_KEY` to an approved template key
from `GetToken`. Set `PAYAM_RESAN_GROUP_ID` to an existing phonebook group id for
contact changes, and `PAYAM_RESAN_CAMPAIGN_ID` to a campaign id for finalization or
reports. These optional settings are listed in [.env.example](.env.example).
Adapt each example's sample recipients and values before running it in production;
phonebook operations change account data, and send/finalize/submit operations can
send messages and spend credit.

### The V4 methods

| Example | HTTP and path | What it does |
|---|---|---|
| [get-account-info.mjs](examples/v4/get-account-info.mjs) | `POST /GetAccountInfo` | Balance and allowed sender lines |
| [send.mjs](examples/v4/send.mjs) | `POST /Send` | One text to recipients with tracking ids |
| [send-bulk.mjs](examples/v4/send-bulk.mjs) | `POST /SendBulk` | One text to many recipients |
| [send-multiple.mjs](examples/v4/send-multiple.mjs) | `POST /SendMultiple` | A different text per recipient |
| [send-otp.mjs](examples/v4/send-otp.mjs) | `POST /SendOtp` | A 4–8 digit SMS code without a dedicated template |
| [send-voice-otp.mjs](examples/v4/send-voice-otp.mjs) | `POST /SendVoiceOtp` | A 4–8 digit code by voice; also accepts landlines |
| [send-token-multi.mjs](examples/v4/send-token-multi.mjs) | `POST /SendTokenMulti` | One approved template to several recipients |
| [send-token-single.mjs](examples/v4/send-token-single.mjs) | `POST /SendTokenSingle` | A template with individual parameters |
| [send-token-single-get.mjs](examples/v4/send-token-single-get.mjs) | `GET /SendTokenSingle` | The same, with query parameters |
| [send-token-single-concat-param.mjs](examples/v4/send-token-single-concat-param.mjs) | `POST /SendTokenSingleConcatParam` | A template with semicolon-separated parameters |
| [send-token-single-concat-param-get.mjs](examples/v4/send-token-single-concat-param-get.mjs) | `GET /SendTokenSingleConcatParam` | The same, with query parameters |
| [get-token.mjs](examples/v4/get-token.mjs) | `POST /GetToken` | Templates and approval statuses; does not generate a login token |
| [status-by-id.mjs](examples/v4/status-by-id.mjs) | `POST /StatusById` | Delivery status by message ids |
| [status-by-user-trace-id.mjs](examples/v4/status-by-user-trace-id.mjs) | `POST /StatusByUserTraceId` | Delivery status by your tracking ids |
| [get-inbox.mjs](examples/v4/get-inbox.mjs) | `POST /GetInbox` | Unread messages; returned messages are marked read |
| [phonebook-groups.mjs](examples/v4/phonebook-groups.mjs) | `POST /phonebook/groups` | List phonebook groups |
| [phonebook-group.mjs](examples/v4/phonebook-group.mjs) | `POST /phonebook/group` | Create a group |
| [phonebook-group-with-contacts.mjs](examples/v4/phonebook-group-with-contacts.mjs) | `POST /phonebook/group-with-contacts` | Create a group with contacts |
| [phonebook-contacts.mjs](examples/v4/phonebook-contacts.mjs) | `POST /phonebook/contacts` | Add or update group contacts |
| [phonebook-contacts-remove.mjs](examples/v4/phonebook-contacts-remove.mjs) | `POST /phonebook/contacts/remove` | Remove group contacts |
| [campaign-draft.mjs](examples/v4/campaign-draft.mjs) | `POST /campaign/draft` | Create a draft and cost estimate without sending |
| [campaign-draft-finalize.mjs](examples/v4/campaign-draft-finalize.mjs) | `POST /campaign/draft/finalize` | Finalize a draft for sending |
| [campaign-submit.mjs](examples/v4/campaign-submit.mjs) | `POST /campaign/submit` | Create and finalize a campaign in one request |
| [campaign-get.mjs](examples/v4/campaign-get.mjs) | `POST /campaign/get` | Campaign progress and costs |
| [campaign-search.mjs](examples/v4/campaign-search.mjs) | `POST /campaign/search` | Search campaigns, one page at a time |
| [campaign-recipients.mjs](examples/v4/campaign-recipients.mjs) | `POST /campaign/recipients` | Campaign recipients and their statuses, one page at a time |

In V4, `Send` and `SendBulk` both use POST and the same `SendBulkRequest` and
response schemas. Both accept multiple recipients with individual tracking ids;
the spec documents no behavioral difference beyond their endpoint paths.
Do not apply V3's GET-versus-POST distinction to V4.

Phonebook contacts are matched by `mobile`. `phonebook/contacts` updates an
existing number's details or adds a new number; replacing the number itself
requires adding the new contact and removing the old one. Check that the addition
succeeded before removing the old contact. `phonebook/groups` returns group
metadata and counts, not contact details; the spec has no contact-list endpoint.

**V4 field names and types matter.** POST JSON uses `apiKey`, `templateKey`,
`destination`, `p1`–`p10` or `p`; the two GET variants use `ApiKey`, `TemplateKey`,
`Destination`, `P1`–`P10` or `P`. Prefer POST to keep secrets out of URLs.
Parse JSON and validate the response object before reading `success`, `errorCode`,
`error`, `moreInfo` and `result`. HTTP `200` alone does not mean success;
HTTP `429` and other HTTP errors may lack that envelope. API error `20`
(`OtpApiLimitReached`) means the account's separate daily/nightly OTP quota is
exhausted; it is different from HTTP `429` request throttling.

Keep message, tracking, group and campaign ids as strings throughout, including
the `ids` and `userTraceIds` arrays in status requests. Use `userTraceId` where
supported and check `StatusByUserTraceId` after an uncertain outcome before
resending. The two single-template methods have no tracking-id input;
`SendTokenMulti` accepts one for each recipient. Template `status` values are
`1` pending, `2` approved, `3` rejected and `4` permanently rejected. The inbox
sender field is `from` (V3 uses `Form`); persist returned messages in a background
job because `GetInbox` marks them read.

For delivery reports, branch on `statusCode`, not the Persian `status` text.
Codes `0`, `1`, `2`, `3` and `10` are pending; poll again after a few minutes.
In `StatusByUserTraceId`, code `8` means the tracking id was not found.
The [tracking example](examples/v4/status-by-user-trace-id.mjs) handles that
case separately and prints `rejectionReason` when supplied.

V4 timestamps are Tehran local time (`UTC+03:30`) without `Z` or an offset.
Use `YYYY-MM-DDTHH:mm:ss` with optional fractional seconds for `date-time-local`
fields; inbox `time` uses `yyyy-MM-dd HH:mm:ss`. Campaign `sendTime: null` means
send immediately. A failed draft finalization retains the draft; a failed
`campaign/submit` deletes it. Campaign search and recipients use `page: 1`
through `totalPages`, returning `items` and `totalCount`; the server sets page
size. Wait for `recipientsSeeded: true` before requesting recipients. Campaign
recipient statuses have their own code table, separate from delivery statuses.
Amounts are in rials; `reducedCredit` is deducted credit minus refunded credit.
Campaign `createdAt` is the creation time, not the requested `sendTime`.
Do not infer immediate sending from a missing response `scheduledAt`; check the
campaign status. Completed processing does not mean every recipient received
the message; inspect recipient statuses. Campaign search lists API-created
campaigns, not necessarily all campaigns created in the account panel.

### V4 checks without production sends

Copy the selected V4 example and change the base URL in `fetch` (or `url`) to
`https://www.payam-resan.com/uapi/v4/sandbox`, without a trailing slash. Export
the environment variables required by that example, then run the copy with Node.js.
Keep the original production example unchanged.

The sandbox sends no real messages and spends no credit. `SendMultiple` is not
supported there; HTTP `404` or `405` is not a passing test. Other unsuccessful
HTTP responses or missing/invalid response envelopes are failures. Sandbox
checks do not verify the production key, permissions or delivery.

---

## Request timeouts

Every example sets an HTTP request timeout with `AbortSignal.timeout`:

| API version | Timeout in the examples |
|---|---|
| V3 | 30 seconds (`30_000` ms) |
| V4 | 5 seconds (`5_000` ms) |

This is the maximum time allowed for the request, including reading its response.
A timeout aborts the local request; it does not prove that the server rejected
or cancelled the operation. The examples do not retry
automatically. For sends with a tracking id, check `StatusByUserTraceId` before
resending. Reconcile other changes with the account before repeating them.

All examples also send the optional `source-app: fsc-nodejs` HTTP header.
It identifies the calling application in request logs and does not replace
the API key.

---

## Why the mjs extension

`.mjs` makes top-level `await` work without a `package.json`, so every file runs
with nothing but `node <file>`.

If your project is CommonJS, wrap the same code in an async function:

```js
async function main() {
  // the example body, unchanged
}

main();
```

---

## Using the V3 examples in your own project

This is not an npm package. Every example stands alone, so copying the file
into your project is enough. Set your key and sender line in the environment:

```bash
export PAYAM_RESAN_API_KEY='123456-XXXXXXXXXXXXXXX'
export PAYAM_RESAN_SENDER='30004040'
```

If you only need the request shape, take the body and response checks. This
uses Node's built-in `fetch`:

```js
const payload = {
  ApiKey: process.env.PAYAM_RESAN_API_KEY,
  Sender: Number(process.env.PAYAM_RESAN_SENDER),
  Text: 'سفارش شما ثبت شد.',
  Recipients: [
    { Destination: 9121112222, UserTraceId: 1001 },
    { Destination: 9121113333, UserTraceId: 1002 },
  ],
};

const answer = await fetch('https://www.payam-resan.com/api/V3/SendBulk', {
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
```

An installable npm package is planned and will be published in its own repository.

---

## Four V3 things that will save you time

> [!IMPORTANT]
> HTTP `200` alone does not prove success: a normal response can report failure
> through `Success`, with details in `ErrorCode` and `Error`. HTTP `429` and
> other errors may lack the usual envelope; validate JSON before reading fields.

> [!WARNING]
> Do not url-encode the message text yourself. `URLSearchParams` already does
> it once; encode it beforehand as well and the recipient sees
> `%D8%A7%D8%B3%D8%AA` instead of readable text.

**Recipient numbers carry no leading zero.** Use `9121112222`, or
`989121112222` with the country code. Up to 99 recipients per request.

**Delivery status is not final immediately.** It starts at `0` (queued in the
system) and moves through several steps to `4` (delivered to the handset).
Leave a few minutes between sending and asking.

---

## Keeping the key safe

> [!CAUTION]
> The API key is a secret, like a password. Anyone who has it can spend your
> credit.

- Never write it in code. Put it in `.env`, which is listed in `.gitignore`.
- Never ship it in browser JavaScript or in a compiled mobile app.
- Prefer the `POST` methods for sending. With `GET`, the key travels inside the
  URL and is recorded in web server logs, browser history and the `Referer`
  header.
- If it leaks, revoke it in the panel and issue a new one.

---

## Layout

| Path | What it is |
|---|---|
| [examples/v3/](examples/v3/) | 13 self-contained V3 operation examples |
| [examples/v4/](examples/v4/) | 26 self-contained V4 operation examples |
| [.env.example](.env.example) | A template for the environment variables |

Versioned directories keep V3 and V4 examples separate.

---

## Documentation and support

The full guide to the web service is at
[docs.payam-resan.com](https://docs.payam-resan.com), and the machine-readable
OpenAPI description is in
[sms-webservice-spec](https://github.com/Mojeshahr/sms-webservice-spec).

Question or bug? [Open an issue](https://github.com/Mojeshahr/nodejs-sms-webservice/issues)
or contact [support](https://payam-resan.com).

## License

Released under the MIT license. Full text in [`LICENSE`](LICENSE).

<br>
<div align="center">
  <sub>
    <img src=".github/assets/logo.svg" width="16" height="16" alt="" align="top">
    &nbsp;<b>Payam Resan SMS Panel - Moje Shahr</b>&nbsp;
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
