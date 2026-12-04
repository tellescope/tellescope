# /new-api-test

Creates a new modular API test following Tellescope testing conventions.

## Usage
`/new-api-test [endpoint-name]`

## What This Command Does

1. **Creates test file** in `packages/public/sdk/src/tests/api_tests/`
2. **Follows established patterns** from existing modular tests
3. **Includes proper cleanup** with test enduser creation/deletion
4. **Supports independent execution** - can run standalone or as part of suite

## Generated Test Structure

```typescript
// Generated template includes:
- Required imports (Session, async_test, etc.)
- Authentication setup
- Test enduser creation
- Multiple test cases with proper assertions
- Comprehensive cleanup in finally block
- Independent execution capability
```

## Test Patterns Included

### Test Helpers
- `handleAnyError = { shouldError: true, onError: () => true }` - For expected failures
- `passOnAnyResult = { onResult: () => true }` - When success/failure doesn't matter
- `{ onResult: (result) => result === expectedValue }` - For value assertions

### Test Data Management
- Unique test data using timestamps/random values
- Test enduser creation with proper cleanup
- Related record creation (observations, tickets, etc.)

### Test Execution
```bash
# Build and run the generated test
npm run build:cjs && node -r dotenv/config lib/cjs/tests/api_tests/[endpoint-name].test.js
```

## Example Generated Test

For `/new-api-test user_profiles`, creates:
- File: `user_profiles.test.ts`
- Function: `user_profiles_tests()`
- Tests: CRUD operations, validation, edge cases
- Cleanup: Deletes test enduser and related records

## Environment Requirements

Tests require standard Tellescope test environment:
- `TEST_EMAIL` - Test account email
- `TEST_PASSWORD` - Test account password
- `TEST_URL` - API endpoint (defaults to localhost:8080)

## Best Practices Enforced

1. **Unique Test Data** - Prevents conflicts with other tests
2. **Proper Error Handling** - Tests both success and failure scenarios
3. **Complete Cleanup** - No test data pollution
4. **Modular Design** - Can run independently or integrate with main suite
5. **Clear Naming** - Descriptive test names and clear assertions

## Integration with Main Test Suite

**IMPORTANT**: Do not edit `tests.ts`. A suite joins `npm test` by exporting `ISOLATED_SUITE` from its own file, and provisions its own tenant with `setup_isolated_tenant` (there is no shared fixture; `setup.ts` is deleted). See "Enrolling an isolated suite in the parallel pool" in `packages/public/sdk/CLAUDE.md`.

```typescript
export const ISOLATED_SUITE: IsolatedSuite = { name: 'Endpoint name', run: endpoint_name_checks }
```

Verify: `npm run test:modular -- endpoint_name` at the repo root runs it alone; `npm test` in `packages/public/sdk` runs it with every other suite. Example: `api_tests/load_inbox_data.test.ts`.
