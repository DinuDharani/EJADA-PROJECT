# Sauce Demo + Simple Books API Test Automation Framework

This repository contains a TypeScript-based Playwright automation framework designed for cross-browser UI tests and API tests.

## What is included

- UI automation using Playwright and Page Object Model (POM)
- Cross-browser execution for Chrome and Firefox
- Parallel test execution
- Built-in Playwright HTML report generation
- API automation using Playwright request fixtures
- Clean project structure with reusable page objects

## Project structure

- `pages/` - Page object classes for Sauce Demo flows
- `tests/ui/` - UI validations and purchase flow tests
- `tests/api/` - REST API tests for the Simple Books API
- `playwright.config.ts` - Playwright configuration with cross-browser projects
- `tsconfig.json` - TypeScript configuration

## Install

```bash
npm install
```

## Run tests

Run all tests:

```bash
npm test
```

Run only UI tests:

```bash
npm run test:ui
```

Run only API tests:

```bash
npm run test:api
```

Run tests in headed mode:

```bash
npm run test:headed
```

## Reports

After test execution, open the HTML report:

```bash
npm run show-report
```

## Notes

- The UI tests target `https://www.saucedemo.com/`.
- The API tests target the public Simple Books API at `https://simple-books-api.click`.
- The framework is designed for maintainability with reusable page objects and clear separation of UI and API tests.
