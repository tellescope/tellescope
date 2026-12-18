# Tellescope SDK

## Purpose
Official TypeScript SDK for integrating with the Tellescope healthcare platform API with type-safe access to all platform features.

## Key Features
- Type-safe API with auto-completion
- Built-in session management and authentication
- Complete CRUD operations for all healthcare data models
- Real-time WebSocket support
- HIPAA-compliant file management

## Entry Points
- **Main**: `src/sdk.ts` - Main SDK class with session management
- **Public**: `src/public.ts` - Unauthenticated endpoints
- **Patient**: `src/enduser.ts` - Patient-specific operations
- **Session**: `src/session.ts` - Authentication and session management

## Critical Safety Notes
- 🔒 All methods automatically enforce organization-scoped queries for multi-tenancy
- 🔒 Built-in audit logging for PHI access
- ✅ Safe to add new utility methods and type definitions

## Test credentials
- **None.** Every SDK API test provisions its own tenant through `/test-support/provision-tenant` (`src/tests/setup_isolated.ts`), so `npm test` runs on a fresh worktree's empty database with only `API_URL` in `.env` (and `SERVICES_SECRET` against staging). No test reads `TEST_EMAIL` / `NON_ADMIN_*` / `SUB_*` / `CROSS_ORG_*`; the hand-seeded shared fixture (`setup.ts`) is deleted, and `unit_tests/isolated_suite_discovery.test.ts` fails on any `setup` import under `src/tests`.
- `TEST_PARALLELISM` (pool width, default 8), `TEST_FILE_STORAGE`, `TEST_VIDEO_MEETINGS` (below), `TEST_CHARGEBEE` and `TEST_CHARGEBEE_WRITES` are the only `TEST_*` settings the suite reads. `TEST_CHARGEBEE=true` runs `api_tests/chargebee_live.test.ts` against a real Chargebee test site (reads only; it needs the `CHARGEBEE_TEST_*` settings its header lists) and otherwise records one passing `SKIPPED` row. Adding `TEST_CHARGEBEE_WRITES=true` also runs `api_tests/chargebee_checkout_live.test.ts`, which writes to that site (hosted pages, two subscriptions, and a customer it deletes at the end) and needs the price and coupon settings its header lists.
- `npm run bootstrap` at the repo root still provisions a throwaway tenant and writes `TEST_EMAIL` / `TEST_PASSWORD` / `TEST_BUSINESS_ID` / `TEST_SUBDOMAIN` / `TEST_API_KEY` into `.env` without printing them, because the front-end suite in `packages/private/e2e` signs in with them; it refuses to replace existing credentials without `--force`, and `--teardown <businessId>` removes the tenant again. The SDK suite ignores them.
- Provisioning spec (beyond users, roles, API keys and allowlisted organization fields): `subOrganizations: [{ parent? }]` with `users[i].subOrganization` for sub-organization users, `users[i].apiKey` for a key a non-first user created, and `crossOrgApiKey: { approvedBusinessIds }` for a key approved into OTHER test-provisioned tenant roots (anything else is refused, 403).

## Enrolling an isolated suite in the parallel pool
An isolated (tenant-provisioned) suite registers itself — **nothing in `src/tests/tests.ts` is edited**, so two branches adding tests no longer collide there. Export the descriptor from the test's own file, next to its asserting wrapper:

```typescript
import { Check, IsolatedSuite, assert_checks, setup_isolated_tenant } from "../setup_isolated"

export const my_feature_checks = async (): Promise<Check[]> => { /* collects Check[], tears down in a finally */ }

export const my_feature_tests = async () => { assert_checks('My feature', await my_feature_checks()) }

/** Enrolls this suite in the auto-discovered parallel pool — see run_discovered_isolated_suites. */
export const ISOLATED_SUITE: IsolatedSuite = { name: 'My feature', run: my_feature_checks }
```

`run_discovered_isolated_suites()` (called once from `tests.ts`) lists every `*.test.ts` under `src/tests/api_tests` recursively, loads its compiled `lib/cjs` `.test.js` (a missing one throws as a stale build), collects the `ISOLATED_SUITE` exports, sorts them by relative path and runs them in batches of `TEST_PARALLELISM` (default 8), asserting after each batch settles.

Rules this depends on:
- `run` must collect `Check[]`, tear its own tenants down in a `finally`, and **never assert** — `assert` calls `process.exit`, which skips every other in-flight suite's teardown and strands its tenants permanently (an organization record cannot be deleted).
- Isolated suites must never call `sdk.reset_db()`; it clears throttle namespaces shared with concurrent suites.
- Keep the `if (require.main === module)` guard. Discovery `require()`s every test file, so anything at module scope runs at discovery time.
- Listing from source means compiled orphans (tsc never deletes the output of a deleted or renamed test, and `lib/cjs` is shared across branch checkouts) are never loaded. The published package has no `src`, so there discovery falls back to walking the compiled tree.
- Discovery still runs the compiled code, so a stale `lib/cjs` runs old code. `npm run check:build` (run automatically by `npm test` / `npm run test-api` / `npm run test:modular`) is what catches it, and `unit_tests/isolated_suite_discovery.test.ts` fails the run if a `src` file enrolls a suite that discovery did not find.
- A suite that enrolls must not also be awaited by name in `tests.ts` — it would run, and provision tenants, twice. The discovery unit test asserts this.
- `TEST_PARALLELISM` tunes the pool without a rebuild; a non-positive or non-integer value falls back to 8. Above ~8 against a local API, the per-record update throttles start returning 429s that look like failures.
- **Serial lane.** A suite that asserts, exhausts or clears the API's shared login / per-IP throttles (or uses a client that cannot send `SKIP_IP_THROTTLE_HEADERS`) sets `serial: true` on its descriptor. Serial suites run one at a time after the last pooled batch, so nothing else is in flight while they spend those budgets. Pooled suites send `SKIP_IP_THROTTLE_HEADERS` on raw calls to IP-throttled public routes instead. Patient registration (`/register-as-enduser`, `EnduserSession.register`) is the exception: its limiter allows one call a second per IP across every tenant and ignores that header, so two suites that register in the same second collide. A pooled suite retries its register call on "Too many requests" (as `security/register-existing-email-across-business` does); a suite that asserts the limit itself is serial.
- **Waiting on the worker.** A check on something the background worker does (a journey action, a calendar or ticket reminder) polls for the result for up to `WORKER_PASS_TIMEOUT_MS` (`setup_isolated.ts`) per worker pass and never sleeps a fixed time: the worker's loop passes every 2 s with four processes but only every 8 s with the one a fresh worktree runs (`WORKER_THREADS=1`). Only a negative check ("did not fire") keeps a fixed pause.
- **Automatic retries.** `npm test` and `npm run test-api` run `lib/cjs/tests/run_with_retry.js` after the build check, which runs `tests.js` and, after a red batch, resumes it (`tests.js --resume`, what `npm run test-resume` runs, without rebuilding or re-checking the build) until the suites are green or one suite has recorded 5 failed attempts, the first run included; then it exits 1 naming that suite and keeps the record. Failures recorded before an edit to that suite's own test file still count toward the cap (an edit anywhere else under `packages/` starts a fresh record, below). `npm test -- --max-failures <n>` changes the 5; `npm test -- --no-retry` is the old single pass. It retries only when the pass exited non-zero, the record is still the same run, and the pass added a suite failure to it, so a unit-test failure, a crash, Ctrl-C (forwarded to the pass) or a code edit mid-run (the resume starts a fresh record) stops at once with that pass's exit code. So does a record that is no longer the loop's own run: each retry checks the record still has its run's `startedAt` and passes it as `tests.js --resume --resume-run <startedAt>`, which refuses any other record (or none) before writing anything, so a second `npm test` in the same checkout that replaces the record ends the first one's retries rather than being carried on by them. The run ends by listing each retry and what it did with the suites it retried (passed, failed again, not reached), and a green finish still prints the retry report and the resume summary below: a suite that passed only on a retry is a flake to report, and the green run is not a clean full `npm test`. The decision is `next_retry` in `suite_progress.ts`. `npm run test-resume` and the `retest-*` entries stay single passes.
- **Resuming.** Every `npm test` records each batch's outcomes in `~/.tellescope-dev/test-progress/` (one file per checkout, deleted on a green finish), and a red run ends by naming every failed suite in the batch and the resume command. After a red batch or a killed run (with automatic retries, after `--no-retry` or a give-up), `npm run test-resume` runs the unit tests again, then the suites that failed, first and one at a time, then everything not yet run; recorded passes are skipped. A pass is kept only for the same code and settings: a suite whose own test file changed runs again, and any other change under `packages/` (Markdown aside), or a different `API_URL`, `TEST_FILE_STORAGE` or `TEST_VIDEO_MEETINGS`, runs everything. Against a deployed API the record is also tied to the build `GET /v1/version` reports, so a redeploy runs everything; a local stack reports none, so after restarting or reconfiguring the API or worker (`WORKER_THREADS`, an `.env` edit) start a fresh `npm test`. A green resume lists each suite that needed more than one attempt; report those as flaky unless it says the test file changed. It shows every suite has passed on this code, not that one clean run did, so say which of the two you ran. Run one full suite per checkout at a time: two share the record (a later resume just re-runs more) and overload the API.
- **File storage.** Presigning (`files.prepare_file_upload`), `UPLOAD`, `DOWNLOAD` and anything needing a stored S3 object run only when `TEST_FILE_STORAGE=true` in `.env` — off by default everywhere, never probed, so results do not differ per machine. Wrap the presign and everything using its result in `with_file_storage(label, record, body)` (or `legacy_suite`'s `with_file_storage(label, body)`): with the flag off it records one passing `SKIPPED` row naming the flag, and the rest of the suite still runs; with it on, a storage error fails.
- **Video meetings.** `TEST_VIDEO_MEETINGS=true` is the same kind of switch for AWS Chime (`meetings.start_meeting` / `end_meeting` and the webhooks they fire): `legacy_suite`'s `with_video_meetings(label, body)`, or `video_meetings_skipped_check(label)`. A check about who may READ a meeting needs no gate: plant the record with `plant_meeting`.
- **`legacy_suite`** (`src/tests/legacy_suite.ts`) is how the suites that used to live inline in `tests.ts` enroll: it provisions the tenant (configuring each user's inbox, as the old fixture had), and its `async_test` / `assert` take @tellescope/testing's arguments but record checks on the running suite and stop only that suite at its first failure.
- **Sockets.** `socket_tests.ts` (`npm run test-sockets`) provisions its own tenant but stays outside `npm test`.

## Dependencies
- @tellescope/schema, @tellescope/types-*
- axios for HTTP client