# TypeScript Tests for the QA Team

This repo is meant to include examples, tests, pipelines, reports, etc., for anyone interested in using TypeScript with [Playwright](https://playwright.dev)

## Setup

If you're using [Gitpod](https://gitpod.io), then the setup is already complete! Otherwise, follow the instructions below.

1. Install packages/dependencies from `package.json`

    ```bash
    npm install
    ```

2. Install browsers for Playwright

    ```bash
    npx playwright install
    ```

3. Run some tests to validate setup. For example:

    ```bash
    npx playwright test tests/unit
    ```

4. Run Playwright UI tests

    > 💡 [Playwright Docs for running and debugging tests](https://playwright.dev/docs/running-tests)

    ```bash
    npx playwright test tests/qualiti/ui --project staging
    ```

    - If using Gitpod, open `Port 6080` to see any tests running with a _headed_ browser. Tests are "headless" by default

### VS Code

Install the official Playwright extension which comes with all the support you in the IDE.
