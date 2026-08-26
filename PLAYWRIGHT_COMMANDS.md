# Playwright Command Reference

> A practical command card for this project. Run commands from the project root.

## Start Here

| Goal | Command |
| --- | --- |
| Run everything | `npx playwright test` |
| See the browser | `npx playwright test --headed` |
| Debug a test | `npx playwright test --debug` |
| Rerun failures | `npx playwright test --last-failed` |
| Open the HTML report | `npx playwright show-report` |
| Check TypeScript | `npm run typecheck` |

## Contents

- [Install](#install)
- [Run Tests](#run-tests)
- [Debug and Control](#debug-and-control)
- [Reports and Traces](#reports-and-traces)
- [Generate Tests](#generate-tests)
- [Validate the Project](#validate-the-project)
- [Quick Recipes](#quick-recipes)

## Install

| Command | Use it for |
| --- | --- |
| `npm install` | Install project dependencies. |
| `npx playwright install` | Install all Playwright browsers. |
| `npx playwright install chromium` | Install only the configured Chromium browser. |
| `npx playwright --version` | Display the installed Playwright version. |

## Run Tests

### Everything and specific areas

```powershell
npx playwright test
npm run allTestCase
npm run test:secureBank
```

The first two commands run all tests. The last command runs tests in `tests/SecureBank`.

```powershell
npx playwright test "tests/F01-Login Form.spec.ts"
npx playwright test tests/SecureBank/BANK-LOGIN.spec.ts

npx playwright test tests/SecureBank
```

Runs one file, one SecureBank file, or a whole test folder.

### Find tests by title

```powershell
npx playwright test -g "login"
npx playwright test -g "invalid email"
npx playwright test --grep-invert "login"
```

Runs matching tests, a specific title, or tests excluding the matching title.

## Debug and Control

| Command | Use it for |
| --- | --- |
| `npx playwright test --headed` | Run with the browser visible. |
| `npx playwright test --debug` | Open Playwright Inspector and pause execution. |
| `npx playwright test --ui` | Use interactive UI mode. |
| `npx playwright test --browser=chromium` | Run in Chromium. |
| `npx playwright test --browser=firefox` | Run in Firefox, if installed. |
| `npx playwright test --browser=webkit` | Run in WebKit, if installed. |
| `npx playwright test --workers=1` | Run sequentially, useful for debugging. |
| `npx playwright test --workers=4` | Run with four parallel workers. |
| `npx playwright test --list` | List tests without running them. |
| `npx playwright test --list tests/SecureBank` | List tests in a specific folder. |
| `npx playwright test --config=playwright.config.ts` | Select a configuration file explicitly. |

### Retries and failures

| Command | Use it for |
| --- | --- |
| `npx playwright test --retries=2` | Retry failed tests twice. |
| `npx playwright test --last-failed` | Run only tests failed in the previous run. |
| `npx playwright test --max-failures=1` | Stop after the first failure. |
| `npx playwright test --repeat-each=3` | Repeat every test three times to find flaky tests. |
| `npx playwright test --forbid-only` | Fail if `test.only` is present, useful in CI. |

## Reports and Traces

### Playwright reports

```powershell
npx playwright show-report
npx playwright test --reporter=html
npx playwright test --reporter=line
npx playwright test --reporter=list
npx playwright test --reporter=json
```

Use `show-report` to open the existing HTML report. The other commands select the report format for a new run.

### Trace viewer

This project enables tracing in `playwright.config.ts`.

```powershell
npx playwright test --trace=on
npx playwright test --trace=retain-on-failure
npx playwright test --trace=off
npx playwright show-trace "test-results\\<test-folder>\\trace.zip"
```

Use `retain-on-failure` for a practical default: it keeps traces only when a test fails.

### Allure

```powershell
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
npx allure serve allure-results
```

Generates an Allure report, opens an existing report, or generates and opens one automatically.

## Generate Tests

```powershell
npx playwright codegen https://example.com
npx playwright codegen --browser=chromium https://example.com
npx playwright codegen --save-storage=auth.json https://example.com
npx playwright codegen --load-storage=auth.json https://example.com
```

Codegen records browser actions. The storage options save or load authentication state.

## Validate the Project

```powershell
npm run typecheck
npx tsc --noEmit
```

Both commands check TypeScript without creating JavaScript files.

## Quick Recipes

### Run visibly and sequentially

```powershell
npx playwright test --headed --workers=1
```

### Debug SecureBank

```powershell
npx playwright test tests/SecureBank --headed --debug
```

### Rerun failed tests visibly

```powershell
npx playwright test --last-failed --headed
```

### Run login tests and create HTML output

```powershell
npx playwright test --grep "login" --reporter=html
```

### Check TypeScript, then run all tests

```powershell
npm run typecheck; npx playwright test
```

### Retry failures and preserve their traces

```powershell
npx playwright test --retries=2 --trace=retain-on-failure
```

## Project Notes

- Tests live in `tests`.
- Page objects live in `pageObject`.
- Test data lives in `testData`.
- HTML output is written to `playwright-report`.
- Failure artifacts are written to `test-results`.
- Allure results are written to `allure-results`.

