---
title: "Power Apps Automated Testing: Which Tool to Use and How"
summary: "Power Apps automated testing now means Playwright: Test Engine is deprecated since April 2026. Compare it with Test Studio and EasyRepro, then set up CI."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [power-apps, playwright, canvas-app, model-driven-app, power-platform-alm, end-to-end-testing]
video: zv99A4pqDQk
video_title: "The Hidden Risks of Low-Code: Why Power Apps Need Automated Testing"
video_date: 2026-12-29
keypoints:
  - "Microsoft deprecated Power Apps Test Engine effective April 2026 and names the Power Platform Playwright samples as the replacement."
  - "The pac test run command belongs to Test Engine, so Microsoft's CLI reference marks the pac test command group as deprecated too."
  - "EasyRepro is a Selenium-based UI testing framework for model-driven apps. It is not a tool for canvas apps."
  - "Test Studio records and plays tests for canvas apps only. It doesn't support components, PCF code components or nested galleries, among others."
  - "The Power Platform Playwright samples cover canvas apps, model-driven apps, custom pages and AI-generated apps in TypeScript."
  - "For CI/CD pipelines, Microsoft recommends certificate-based authentication for the test user instead of a password."
faq:
  - q: "Can I still use pac test run in an existing pipeline?"
    a: "The command is still in the CLI reference, but it is marked as deprecated. Microsoft says the Test Engine documentation and GitHub repository are no longer maintained and will be removed in a future release. My recommendation: write no new YAML test plans and move the existing ones with Microsoft's migration guide."
  - q: "Do I need to know TypeScript to test Power Apps with Playwright?"
    a: "You need to be able to read and adjust it, because the Playwright samples use TypeScript instead of Power Fx. Microsoft also documents AI-assisted authoring through the Playwright MCP server. If nobody in the team can maintain code, Test Studio is the more realistic start for a canvas app."
  - q: "Can automated Power Apps tests run with multifactor authentication?"
    a: "It depends on the tool. Microsoft says certificate authentication in the Playwright samples supports multifactor scenarios. The older Azure Pipelines sample for Test Studio doesn't support multifactor authentication. EasyRepro can generate codes if you store the account's MFA secret key in its configuration."
  - q: "Does solution checker replace automated tests?"
    a: "No. Solution checker runs a static analysis of the solution with the Power Apps Checker service. It doesn't sign in as a user, submit a form or check whether the right row was saved. Run it before the import and the end-to-end tests after it."
---

For Power Apps automated testing, use Microsoft's Power Platform Playwright samples for new projects. They cover canvas and model-driven apps and run in GitHub Actions or Azure Pipelines. Test Engine, including `pac test run`, has been deprecated since April 2026. Test Studio still suits small canvas apps, and EasyRepro suits existing model-driven test suites.

## Which tool should you use for Power Apps automated testing?

Choose by app type first, then by who maintains the tests.

| Tool | App types | Tests written in | Status (December 2026) | Use it for (my recommendation) |
|---|---|---|---|---|
| Power Platform Playwright samples | Canvas, model-driven, custom pages, AI-generated apps | TypeScript | Microsoft's named replacement for Test Engine | New test suites |
| Test Studio | Canvas | Recorded steps, Power Fx | Documented, no deprecation notice on its page | A few checks written by the maker |
| EasyRepro | Model-driven | C# on Selenium | No deprecation notice found, dated README | Existing suites only |
| Test Engine, `pac test run` | Canvas, model-driven | YAML with Power Fx | Deprecated since April 2026 | Nothing new |

Test Studio is the quickest start for a canvas app because it records your clicks. It doesn't support components, PCF code components, nested galleries or media controls, among others.

Still choosing? See [canvas vs model-driven apps](https://www.m365.fm/community/u/mirko-p/blog/canvas-vs-model-driven-apps-which-to-pick/).

## Is Power Apps Test Engine deprecated?

Yes. Microsoft deprecated Test Engine effective April 2026. Its documentation and GitHub repository are no longer maintained and will be removed in a future release.

The Power Platform CLI reference also labels `pac test` as deprecated, so check the date of any tutorial that ends with `pac test run`. The notice covers only Test Engine, not the whole CLI.

## Should you still use EasyRepro?

Not for a new project. EasyRepro is Microsoft's open-source UI testing framework for model-driven apps, built on Selenium. I found no deprecation notice on Learn or in the repository, but its README lists Selenium 3.11.2 from April 2018.

The m365 Show video on this topic recommends EasyRepro and PAC CLI. Some of its points need correcting:

- **EasyRepro isn't an alternative to Selenium.** It uses Selenium underneath.
- **It doesn't test canvas apps.** It targets model-driven apps only.
- **It doesn't absorb every form change.** Learn says it makes tests resilient to changes in the HTML of app pages. If you remove a field, you still have to update the tests that fill it.
- **PAC CLI isn't a general test runner.** Its only test command, `pac test run`, executes Test Engine plans and is deprecated.

Keep a stable EasyRepro suite running, but write new tests in Playwright and move old ones when they break.

## How do you set up Playwright tests for Power Apps?

Clone Microsoft's sample repository, connect it to a test environment and sign in with a test user. You need Node.js 20 or later, Git and a deployed app.

The commands come from Microsoft's documentation. I haven't run them.

```bash
git clone https://github.com/microsoft/power-platform-playwright-samples.git
cd power-platform-playwright-samples
node common/scripts/install-run-rush.js install
node common/scripts/install-run-rush.js build --to power-platform-playwright-toolkit
cd packages/e2e-tests
npx playwright install msedge
cp .env.example .env
```

Then:

1. Enter the environment, app and test user in `.env`.
2. Run `npm run auth:headful` for canvas apps or `npm run auth:mda:headful` for model-driven apps. The session is saved to a file and reused until it expires.
3. Run `npx playwright test` with the path to your own tests. Without a path, it also runs the included samples, which need Microsoft's Northwind Traders solution.

For your own model-driven tests, change one setting first. In `playwright.config.ts`, the `model-driven-app` project only looks in `tests/northwind/mda`. Point it to your folder and add `--project=model-driven-app`, or the tests start with the wrong sign-in session.

The session files contain tokens, so keep `.playwright-ms-auth/` out of source control. See [test credentials in browser tests](https://www.m365.fm/community/u/mirko-p/blog/secrets-in-automated-browser-tests/).

In canvas apps, tests address controls by their `data-control-name` attribute. Waits are explicit, and Microsoft uses a 60-second timeout for galleries that load Dataverse data.

## How do you run Power Apps tests in a CI/CD pipeline?

Import the solution into a test environment first, then run the tests against that app. Microsoft's sample workflow has no import step, so on its own it tests the version that is already deployed.

My recommended order:

1. Run `pac solution check` on the solution file.
2. Import it with `pac solution import` and a `--settings-file` for connection references and environment variables.
3. Reset the test data.
4. Sign in with `npm run auth` and, for model-driven apps, `npm run auth:mda`.
5. Run `npx playwright test` for your own test folder and publish the results, even if tests fail.
6. Deploy to production only if the run is green.

Microsoft recommends a certificate for the test user in pipelines, stored in Azure Key Vault. The pipeline's service principal needs the **Key Vault Certificate User** role. For deployment, see [GitHub Actions for Power Platform](https://www.m365.fm/community/u/mirko-p/blog/github-actions-for-power-platform-alm-setup/).

## Which Power Apps tests should you automate first?

Start with saved data and permissions, where failures are easy to miss. My first five tests:

1. **Save:** submit the main form, reopen the record and compare every value.
2. **Rejected save:** enter invalid data and expect a visible error. In canvas apps, Microsoft recommends `IfError` and `IsError` to detect a failed `Patch`.
3. **Role:** sign in as a standard user and confirm that restricted buttons are missing and restricted values can't be read. A secured Dataverse column can still appear on the form, with a lock icon and masked value.
4. **Follow-up:** confirm that the flow behind the app created its result.
5. **Limits:** test an empty field, a very long text and a date outside the allowed range.

Create one test account and one session file per role. Don't test permissions as a system administrator: Dataverse column-level security doesn't apply to that role. A hidden button is not a security control, so check the data source too.

Two failure examples in the video can't happen as described in Dataverse. You can't change a saved money column to text, and you can only change a column's display name, not its name. The realistic risk is a replacement column that some flows don't use yet.

## Is automated testing worth it for a Power App?

Usually yes for apps you release often, rarely for apps you change twice a year. My rule of thumb:

**Net hours per year = (manual test hours per release × releases) + avoided incident hours − build hours − maintenance hours**

An invented example without avoided incidents: 6 manual hours × 20 releases gives 120 hours. With 40 hours to build and 30 to maintain, you save 50 hours. With two releases, you lose 58.

## Sources

- [Important changes (deprecations) coming in Power Platform](https://learn.microsoft.com/en-us/power-platform/important-changes-coming#deprecation-of-test-engine)
- [Power Platform CLI: pac test](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/test)
- [Power Platform CLI: pac solution](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution)
- [Power Platform Playwright samples overview](https://learn.microsoft.com/en-us/power-platform/developer/playwright-samples/overview)
- [Get started with the Playwright samples](https://learn.microsoft.com/en-us/power-platform/developer/playwright-samples/get-started)
- [Authentication for the Playwright samples](https://learn.microsoft.com/en-us/power-platform/developer/playwright-samples/authentication)
- [CI/CD integration for the Playwright samples](https://learn.microsoft.com/en-us/power-platform/developer/playwright-samples/cicd)
- [Migrate from Test Engine to Playwright](https://learn.microsoft.com/en-us/power-platform/developer/playwright-samples/migration-guide)
- [Page Object Model for the Playwright samples](https://learn.microsoft.com/en-us/power-platform/developer/playwright-samples/page-object-model)
- [Power Platform Playwright samples on GitHub](https://github.com/microsoft/power-platform-playwright-samples)
- [Solution checker](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker)
- [Test Studio](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/test-studio)
- [Automate Test Studio tests with Azure Pipelines](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/test-studio-classic-pipeline-editor)
- [Testing tools for client-side development (EasyRepro)](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/testing-tools-client)
- [EasyRepro on GitHub](https://github.com/microsoft/EasyRepro)
- [Patch function](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/functions/function-patch)
- [Create and edit Dataverse columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal)
- [Column-level security](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security)
