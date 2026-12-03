# Working with this repository

You are looking at runnable Node.js examples for the **Payam Resan** SMS web
service (`www.payam-resan.com`, APIs V3 and V4), an Iranian SMS provider.
Someone is probably asking you to add SMS to their project.

Copy the example that matches the method, adapt it, and keep the rules below.
They are not style preferences — each one is a bug that this service produces if
you ignore it.

## Start here

```bash
export PAYAM_RESAN_API_KEY='123456-XXXXXXXXXXXXXXX'
node examples/v3/account-info.mjs
```

`account-info.mjs` sends nothing, spends no credit, and answers even on a zero
balance, so run it first to prove the key and the connection work.

For V4, start with [get-account-info.mjs](examples/v4/get-account-info.mjs):

```bash
node examples/v4/get-account-info.mjs
```

The full inventories are in the [V3 table](#v3-methods) and
[V4 table](#v4-methods) below.

Node 18 or newer, where `fetch` became global. No `npm install`, no
`package.json`, no dependency of any kind — a copied file works on its own.

On Node 20 and up, `node --env-file=.env examples/v3/account-info.mjs` loads the
environment for you.

Every example sends the optional HTTP header `source-app: fsc-nodejs`, which
identifies the application in request logs and does not replace the API key.

## V3 integration rules

The numbered rules in this section describe V3. Use the
[V4 integration guidance](#v4-integration) for V4 field types and behavior.

### Rule 1: inspect the HTTP status and `Success`

All 13 V3 operations document `200`, `429` and `default` responses. A non-2xx
response may not have the normal envelope. `answer.ok` alone does not
establish API success; inspect `Success` when an envelope is present.

```js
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

`ErrorCode` is only meaningful when `Success` is false.

For example, a URL that does not exist answers
`404` with a body carrying only `Message`. That is a wrong address, not a failed
call — so if `Success` is missing entirely rather than false, check the URL
before checking the account.

### Rule 2: the key never leaves the server

`process.env.PAYAM_RESAN_API_KEY`. Never write it into source, and never let it
reach the browser — including through a bundler prefix like `NEXT_PUBLIC_`,
`VITE_` or `REACT_APP_`, which inlines the value into the client bundle where
`View Source` will find it.

If the user's code runs in a browser or an Electron renderer, this repository is
the right half of the design and the client must call **their** Node endpoint,
which calls this. The service sends no CORS headers, so a direct call from a
page is blocked by the browser anyway.

Avoid `send.mjs` and `send-token-single-get.mjs` in production. Those are the
`GET` methods, where the key sits in the URL and lands in the web server log and
the `Referer` header.

### Rule 3: every request gets a timeout

All thirteen V3 examples use a 30-second timeout. A request without a timeout
can hang forever:

```js
const answer = await fetch(url, { signal: AbortSignal.timeout(30_000) });
```

A timeout is an *unclear* outcome, not a failure — see Rule 6 before you retry.

### Rule 4: pick the right method

#### V3 methods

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

**A one-time password goes through a template**, not free text — that is the
usual route for OTP, and the template fixes the sender line, which is why
`SendTokenSingle` takes no `Sender`. `token-list.mjs` lists the account's
templates; `Status === 2` means approved and sendable, `1` awaiting review, `3`
rejected.

### Rule 5: phone numbers have no leading zero

The service wants `9121112222` or `989121112222`. Users type `09121112222` or
`+989121112222`. Normalise before sending, or you get error `13`.

Ninety-nine recipients per request is the ceiling for `SendBulk`,
`SendMultiple` and `SendTokenMulti`.

Let `URLSearchParams` encode the query exactly once. Call `encodeURIComponent`
on the text beforehand as well and the message arrives full of `%D8`.

### Rule 6: always send a `UserTraceId`

Use the user's own database id. After a timeout or error `100`, resending blind
may send twice — `StatusByUserTraceId` is the only safe way to learn whether the
message was registered. `StatusCode === 8` there means the id is not in the
account, so it is safe to send again.

`SendTokenSingle` and `SendTokenSingleConcatParam` have no tracking-id input.
For `SendTokenSingle`, `UserTraceId` comes back null; the concat method returns
a nullable value determined by the service. If a trace id is needed for an
OTP, use `SendTokenMulti` with a single recipient.

### Rule 7: know which errors are worth retrying

These never succeed on retry — fix the cause; retrying only burns the rate limit
until the account hits error `20`:

`1`, `2`, `3`, `6`, `8`, `9`, `10`, `11`, `12`, `13`, `14`, `19`

`19` is an empty balance; `10` means the caller's IP is not on the account's
allowlist. Treat any unknown code the way you treat `100`: unclear outcome,
check with `StatusByUserTraceId` before resending.

### Rule 8: delivery status is a poll, not a callback

Status codes `0`, `1`, `2`, `3` and `10` mean still in flight — query again
later, and not more often than every few minutes or you will hit error `20`.
Everything else is final. Branch on `StatusCode`, never on the `Status` text,
which is Persian prose meant for humans and can change.

### Rule 9: `GetInbox` consumes what it returns

Each `GetInbox` call retrieves the entire current inbox and permanently removes
the returned messages. A later call cannot retrieve them again. Never wire it to a route
handler: every request consumes unread messages permanently. It belongs in a
scheduled job that writes straight to storage.

The sender field is called `Form`, not `From`. That is the service's spelling,
not a typo in the example.

### V3 message ids

They are plain numbers here, and that is correct: the ids this service issues
are around fifteen digits, well inside `Number.MAX_SAFE_INTEGER`
(`9007199254740991`). No `BigInt` and no string parsing is needed. Do not do
arithmetic on them and do not store them in a column that rounds — pass them
through unchanged.

## Why `.mjs`, and CommonJS

The extension makes top-level `await` work without a `package.json`, so each
file runs with nothing but `node <file>`, and a copied file is safe to drop into
a CommonJS project.

If the user's project is CommonJS, wrap the body unchanged:

```js
async function main() {
  // the example body, untouched
}

main();
```

## V3 testing without spending credit

Replace `V3` with `V3SandBox` in the URL. No message is sent and no credit is
spent. `TokenList` returns mock templates there; use production for the account's
real templates.

The sandbox is a simulator, not a mirror of the account: credit is always
`1234567`, sender lines are invented, and **it accepts any key**. Success there
proves nothing about the user's real key.

## V4 integration

The production base URL is `https://www.payam-resan.com/uapi/v4`.
Every operation is POST except the two explicit GET template variants.
Use [GetAccountInfo](examples/v4/get-account-info.mjs) to check the key and
allowed sender lines before sending or changing account data.

### V4 methods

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

### V4 requests and responses

- POST JSON uses `apiKey`, `templateKey`, `destination`, `p1`–`p10` or
  `p`. The GET variants use `ApiKey`, `TemplateKey`, `Destination`,
  `P1`–`P10` or `P`. Keep secrets on the server and prefer POST.
- Check the HTTP status, parse JSON and validate the envelope before reading
  `success`, `errorCode`, `error`, `moreInfo` and `result`. Every operation
  documents HTTP `200`, `429` and `default`; HTTP errors may lack the
  normal envelope. Print `moreInfo` when it is present on a failed response.
- Message, tracking, group and campaign ids are strings, including the
  `ids` and `userTraceIds` arrays. Do not convert them to numbers.
- `Send` and `SendBulk` share the same POST request and response schemas;
  both accept multiple recipients with individual tracking ids.
- Template keys come from `GetToken`, which lists templates rather than
  generating a login token. Template statuses are `1` pending, `2` approved,
  `3` rejected and `4` permanently rejected. `SendOtp` and `SendVoiceOtp`
  accept 4–8 digit codes without a dedicated template; voice also accepts
  landlines. API error `20` is the daily/nightly OTP quota, separate from
  HTTP `429` request throttling. Do not apply V3's error-20 meaning to V4.
- Use `PAYAM_RESAN_TEMPLATE_KEY` for template examples,
  `PAYAM_RESAN_GROUP_ID` for contact changes and `PAYAM_RESAN_CAMPAIGN_ID`
  for draft finalization and campaign reports. See [.env.example](.env.example).

### V4 timeouts and delivery reports

Every V4 example uses `AbortSignal.timeout(5_000)`. It bounds the HTTP request,
including response-body reading. A timeout does not establish whether the
operation was accepted, so do not resend automatically. For sends with
`userTraceId`, check `StatusByUserTraceId` first. The two single-template
methods have no tracking-id input; `SendTokenMulti` accepts one per recipient.

Branch on `statusCode`, not the Persian `status` text. Codes `0`, `1`, `2`,
`3` and `10` are pending; poll after a few minutes. Code `8` means the
tracking id was not found. The response can include a `rejectionReason`.

### V4 inbox, phonebook and campaigns

The inbox sender field is `from`. `GetInbox` marks returned messages as read;
persist them immediately in a scheduled job.

Phonebook contacts are identified by `mobile`. Adding or updating contacts
returns row-level `errors`; check these even when `success` is true. The
group list returns metadata and counts, not a contact list. Keep the returned
`groupId` for contact changes and campaign targeting.

Campaign drafts estimate cost without sending. Check `canAfford`,
`readyToSubmit` and `issues` before finalizing. Failed finalization retains
the draft; failed `campaign/submit` deletes it. Wait for `recipientsSeeded`
before requesting recipients. Pages run from `page: 1` through `totalPages`;
page size is server-controlled. Campaign recipient statuses have a separate
code table from message delivery statuses. Amounts are in rials;
`reducedCredit` is deducted credit minus refunded credit.

Timestamps are Tehran local time (`UTC+03:30`), without `Z` or an offset.
Use `YYYY-MM-DDTHH:mm:ss` with optional fractional seconds; inbox `time`
uses `yyyy-MM-dd HH:mm:ss`. Request `sendTime: null` means immediate sending.
An absent response `scheduledAt` alone does not prove immediate sending;
check the campaign status.

### V4 testing without spending credit

Copy the selected example and change its base URL to
`https://www.payam-resan.com/uapi/v4/sandbox`. The sandbox sends no real
messages and spends no credit. V4 `SendMultiple` is unavailable there;
HTTP `404` or `405` is not a passing test. Sandbox success does not prove
production key validity, permissions or delivery. Keep production examples
unchanged when running sandbox checks.

## Related repositories

- TypeScript, with the response envelope typed as a discriminated union:
  [typescript-sms-webservice](https://github.com/Mojeshahr/typescript-sms-webservice)
- An installable npm package is planned and will live in its own repository.

## Where the authoritative answers are

- Method reference and error tables: <https://docs.payam-resan.com>
- Machine-readable OpenAPI: <https://github.com/Mojeshahr/sms-webservice-spec>

If the spec and these examples ever disagree, the spec wins — report it as a bug
rather than guessing.
