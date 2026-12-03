# Contributing

Maintainer notes for this repository: the rules that keep the examples
consistent with the other language repositories and with the documentation site.

If you came here to integrate the service into your own project, read
[AGENTS.md](AGENTS.md) instead. This file is about changing the examples, not using them.

## Rule one: no dependencies

An example runs with a stock Node and nothing else. `fetch` has been global
since Node 18, so there is no `axios`, no `node-fetch`, and no `package.json`
to install. A reader copies the file into their project and it works.

The same rule rules out helpers from this repository. There is no shared client
module here and there should not be one: a function defined in `utils/` means
nothing to somebody reading the file on the documentation site.

Files are `.mjs` on purpose. That makes top-level `await` work without a
`package.json`, and it keeps a copied file safe to drop into a CommonJS project.

## Rule two: the examples are the documentation

Each file carries `// docs:start` and `// docs:end`. The region between them is
lifted verbatim into the method's page on docs.payam-resan.com, so it is read by
people who have never seen this repository.

Two consequences:

- **Full-line comments are stripped** when the region is lifted. Anything the
  reader must see has to be code. The `Success` check is an `if`, not a note.
- The file name matches the reference page slug exactly: `send-bulk.mjs`,
  `status-by-user-trace-id.mjs`. A path with two variants gets two files, the
  plain name for `POST` and a `-get` suffix for `GET`.

The API reference is available at [docs.payam-resan.com](https://docs.payam-resan.com).

## Rule three: inspect the HTTP status and Success

Every V3 and V4 operation documents `200`, `429` and `default` responses.
A non-2xx response may not have the normal envelope. Check `answer.ok`, parse
JSON and validate the envelope before accessing it. V3 uses `Success`,
`ErrorCode`, `Error` and `Result`; V4 uses `success`, `errorCode`, `error`,
`moreInfo` and `result`. HTTP success alone does not establish API success.

```js
if (!response.Success) {
  console.error(`ناموفق. کد ${response.ErrorCode}: ${response.Error}`);
  process.exit(1);
}
```

For example, a URL that does not exist in the sandbox
answers `404` with a body carrying only `Message`. That is a wrong address, not
a failed call.

## Rule four: a version is a folder

A new service version means a new `examples/v<n>/`. No file inside an existing
version folder is moved or renamed; older versions still have users.

## Version-specific requests

Method paths, request fields and response types come from the
[specification](https://github.com/Mojeshahr/sms-webservice-spec).
The [Persian README](README.md) and [English README](README.en.md) contain
separate, complete method tables for V3 and V4. Keep both in step when adding
or updating an operation.

- V3 uses `https://www.payam-resan.com/api/V3`; V4 uses
  `https://www.payam-resan.com/uapi/v4`. Append the exact operation path,
  including lowercase phonebook and campaign paths.
- V4 POST JSON uses `apiKey`, `templateKey`, `destination`, `p1`–`p10` or `p`.
  Its two GET variants use `ApiKey`, `TemplateKey`, `Destination`,
  `P1`–`P10` or `P`. Build query strings with `URLSearchParams` exactly once.
- V4 message, tracking, group and campaign ids are strings. V3 message ids
  remain numbers. The V3 inbox sender field is `Form`; V4 uses `from`.
- Every request sends the HTTP header `source-app: fsc-nodejs` and has a
  timeout: `AbortSignal.timeout(30_000)` in V3 and
  `AbortSignal.timeout(5_000)` in V4. A timeout is an uncertain outcome;
  do not add automatic retries to sends or account changes.
- Keep `// docs:start` and `// docs:end` around the self-contained example,
  including request headers, timeout and response checks.

## Secrets

The key comes from `PAYAM_RESAN_API_KEY` in the environment. No key, no real
phone number and no customer name goes into a file here, not even a dead one.
Example numbers are `9121112222` upward and the example key is
`123456-XXXXXXXXXXXXXXX`.

## Layout

| Path | What it holds |
|---|---|
| [examples/v3/](examples/v3/) | 13 self-contained V3 operation files |
| [examples/v4/](examples/v4/) | 26 self-contained V4 operation files |
| [.env.example](.env.example) | the environment variables the examples read |

## Before every commit

```bash
for f in examples/v3/*.mjs examples/v4/*.mjs; do
  node --check "$f" || exit 1
done
```

For sandbox checks, copy the selected example and change its base URL to
`https://www.payam-resan.com/api/V3SandBox` for V3 or
`https://www.payam-resan.com/uapi/v4/sandbox` for V4. Keep the production
example unchanged. V4 `SendMultiple` is unavailable in the sandbox;
HTTP `404` or `405` is not a passing test. Do not run production sending
or account-changing examples as tests. Sandbox success does not validate
the real key, account permissions or delivery.

## Git

Semantic messages, `type(scope): subject`, with no explanatory body and no
attribution trailer. Commits here are authored as Payam Resan.
