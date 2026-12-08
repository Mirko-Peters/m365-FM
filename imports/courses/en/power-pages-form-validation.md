# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Pages Form Validation: JavaScript and Copilot (51 characters) |
| Meta description | Fix Power Pages form validation with Page_Validators or the $pages client API, AI help after the @powerpages deprecation, and server checks. Dec 2026. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/power-pages-form-validation/` |
| Main keyword | Power Pages form validation |
| Search intent | How-to for developers: "My Power Pages basic or multistep form accepts bad input or shows useless error messages. How do I add custom JavaScript validation that works, which API should I use in 2026, how do I use GitHub Copilot for it, and what must still be checked on the server?" Audience: pro developers who maintain Power Pages sites |
| Secondary keywords | Power Pages custom JavaScript validation, Page_Validators Power Pages, entityFormClientValidate, Power Pages client API addValidator, $pages setRequired, @powerpages GitHub Copilot, Power Pages plugin for GitHub Copilot CLI, pac pages download upload, Power Pages server logic validation |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4557 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Power Pages form validation JavaScript custom validator" and "@powerpages GitHub Copilot form validation Power Pages". The first page holds the Microsoft Learn page "Add custom JavaScript to a form" in many language copies, a Learn training unit on extending Power Pages with scripts, several community forum threads ("What is the best place to put custom validation code?", custom error alerts), the Power Pages pro developer Copilot FAQ, the Learn pages on AI-generated forms, a 2024 Power Platform blog post on Copilot in VS Code, and generic web validation guides from MDN and others.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: "Add custom JavaScript to a form" | 500 | official `Page_Validators` and `entityFormClientValidate` samples | last updated 2023; no mention of the newer `$pages` client API; sample has whitespace errors in its error link; no server-side view |
| Community forum threads | 300 to 1,500 | real symptoms, placement questions | partial answers, old portal UI, no current API |
| Power Platform blog on Copilot in VS Code (2024) | 800 | shows the Copilot chat experience | outdated: the feature is now deprecated |
| Learn: AI-generated forms, Copilot FAQ | 600 to 1,200 | maker view of forms and Copilot | no custom validation code |
| MDN and generic guides | 2,000+ | sound validation principles | nothing about Power Pages forms, Liquid or Dataverse |

**Gaps this article fills:** No current page combines the two validation APIs (classic `Page_Validators` and the `$pages` client API with `addValidator`), a decision table between them, a worked phone number example from AI skeleton to production code, the December 2026 status of AI assistance (the `@powerpages` participant shown in the unit video is deprecated; the Power Pages plugin for GitHub Copilot CLI is the stated replacement), the local edit loop with `pac pages download` and `upload`, and the reminder that browser validation is not a security boundary. Dataverse plug-ins and the enhanced data model are covered in units 4 and 3 and are only linked.

---

# Power Pages Form Validation with JavaScript and GitHub Copilot

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Power Pages basic and multistep forms run ASP.NET-style client validators. You extend them with custom JavaScript in the form's **Custom JavaScript** field, either by pushing a validator into the global `Page_Validators` array or by wrapping `entityFormClientValidate` [1]. On current sites you can use the cleaner `$pages` client API instead: get the control by logical name and call `addValidator` or `setRequired` [2][3][4]. AI tools can write the first draft, but the `@powerpages` participant for GitHub Copilot Chat shown in this unit's video is deprecated as of December 2026, so test every generated line and keep real business rules on the server [6][7].

> **Key takeaways**
> - Field IDs on Power Pages forms equal the column logical names, so `#mobilephone` is the mobile phone input [1].
> - Classic pattern: create a validator object, set `controltovalidate` and `evaluationfunction`, push it into `Page_Validators`. Form-wide checks go into a wrapped `entityFormClientValidate` [1].
> - Modern pattern: `Microsoft.PowerPages.onPagesClientApiReady`, then `control.addValidator(id, fn, message)` and `control.setRequired(true, message)` [2][3][4].
> - A column that is required on the server stays required, even if your script calls `setRequired(false)` [4][5].
> - `@powerpages` in GitHub Copilot Chat and "Add AI-generated code using Copilot" are deprecated preview features. Microsoft points to the Power Pages plugin for GitHub Copilot CLI instead [6][7][8].
> - Browser checks improve the user experience. They do not protect data. Use table permissions, server logic or Dataverse logic for rules that must hold [11][12].

> **About this unit:** This is unit 13 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how to [deploy solutions with Power Platform Build Tools in Azure DevOps](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/). This unit fixes form validation on [Power Pages](https://www.m365.fm/entity/power-pages/) sites. The next unit moves to [Copilot Studio environments and governance](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-environment-strategy/).

## Why Power Pages form validation breaks

The video for this unit opens with a familiar ticket: a form that either rejects good input or lets "banana" through a phone field, and an error that says only "invalid input". It then shows how GitHub Copilot Chat in Visual Studio Code, with the `@powerpages` participant, can generate a phone number validator, improve the messages and handle edge cases. That workflow is still useful as a pattern. The tool itself has changed status, which we cover below.

Most broken validation in Power Pages has one of five causes:

1. **The script never runs.** It sits in the wrong record (web page instead of basic form step), or it fires before the form exists.
2. **The script targets the wrong element.** The developer guessed an ID. In Power Pages the HTML input ID of a table field is the column's logical name [1], so a display label like "Mobile Phone" is the wrong key.
3. **The validator is registered but ignored.** The classic sample exits early when `Page_Validators` is undefined [1], and a validator added to a subgrid is not supported [1].
4. **The message is useless.** "Invalid input" tells the user nothing, so they retry and then open a ticket.
5. **The rule only lives in the browser.** Someone calls the Web API directly or disables JavaScript, and bad data reaches Dataverse anyway.

The first four are coding problems you can fix in an afternoon. The fifth is a design problem, and it is the one that hurts in production.

## Where validation lives in a Power Pages form

Before writing code, know which layer already validates what. Many teams write JavaScript for checks that the form metadata already does.

| Layer | What it checks | Where you configure it |
|---|---|---|
| Dataverse column | Requirement level, data type, max length | Table designer in Power Apps or the solution |
| Basic form record | "Make All Fields Required", "Set Recommended Fields as Required", validation summary text and CSS, file size and file type for attachments [5] | Power Pages Management app, basic form or multistep form step |
| ASP.NET request validation | Blocks unencoded HTML and script blocks in submitted fields by default [5] | Site settings such as `Site/DisableFormDataSafeHtmlValidation` [5] |
| Custom JavaScript (classic) | Any rule you write: format, cross-field, conditional required [1] | **Custom JavaScript** field on the basic form or multistep form step [1] |
| Client API (`$pages`) | Same rules with a typed API: `addValidator`, `setRequired`, `setVisible` [3][4] | Custom JavaScript, web page script or web template |
| Server logic or Dataverse logic | Rules that must hold for every caller | Power Pages server logic [12], plug-ins (unit 4) |

Two basic form settings matter for every custom validator. **Validation Group** assigns input controls to a named group, and your custom validator must use the same group name if one is set [1][5]. **Enable Validation Summary Links** controls whether the summary at the top renders anchor links that scroll to the failing field [5]. If your custom messages look different from the built-in ones, check these first.

## Approach 1: the classic Page_Validators pattern

Basic forms and multistep form steps both have a **Custom JavaScript** field. Power Pages adds that block to the bottom of the page, just before the closing form tag [1]. This placement is why the classic pattern works: by the time your code runs, the inputs exist.

### Field validator

Microsoft's sample creates a hidden `span`, gives it the properties the validation framework expects, and pushes it into `Page_Validators` [1]. Here is a cleaned-up version for a conditional email rule. It follows the documented structure and fixes the stray spaces in the official sample's error link (`'emailaddress1 '` with a trailing space), which break the scroll-to-field behavior.

```javascript
if (window.jQuery) {
  (function ($) {
    $(document).ready(function () {
      if (typeof Page_Validators === 'undefined') return;

      var v = document.createElement('span');
      v.style.display = 'none';
      v.id = 'emailaddress1Validator';
      v.controltovalidate = 'emailaddress1';
      v.errormessage =
        "<a href='#emailaddress1_label' referencecontrolid='emailaddress1' " +
        "onclick='javascript:scrollToAndFocus(\"emailaddress1_label\",\"emailaddress1\");return false;'>" +
        "Enter an email address, because you chose email as your contact method.</a>";
      v.validationGroup = ''; // match the form's Validation Group if set
      v.initialvalue = '';
      v.evaluationfunction = function () {
        if ($('#preferredcontactmethodcode').val() != 2) return true; // 2 = Email
        var value = $.trim($('#emailaddress1').val() || '');
        return value.length > 0;
      };

      Page_Validators.push(v);
    });
  }(window.jQuery));
}
```

Points that the official page states and that developers miss [1]:

- The sample checks for `window.jQuery` and uses jQuery to read values.
- `controltovalidate` is the column logical name, not the label.
- `evaluationfunction` returns `true` for valid and `false` for invalid.
- Client-side field validation isn't supported in a subgrid.

### Form-wide validation

When the user selects **Next** or **Submit**, Power Pages runs a function named `entityFormClientValidate`. You extend it by keeping a reference to the original and wrapping it [1]:

```javascript
if (window.jQuery) {
  (function ($) {
    if (typeof entityFormClientValidate === 'function') {
      var original = entityFormClientValidate;
      entityFormClientValidate = function () {
        var ok = original.apply(this, arguments);
        if (ok === false) return false;          // keep built-in failures
        var start = $('#new_startdate').val();
        var end = $('#new_enddate').val();
        if (start && end && new Date(end) < new Date(start)) {
          alert('The end date must be on or after the start date.');
          return false;                          // block submit
        }
        return true;
      };
    }
  }(window.jQuery));
}
```

Microsoft's sample calls the original function but returns `true` afterwards [1]. In our version we keep its result, so a built-in failure is not silently overridden. Treat that as our recommendation, not documented behavior. The `alert` is a placeholder. In production, write the message into the page near the field or into the validation summary.

### Watch-outs for the classic pattern

- **Choice columns.** Adding extra values to a choice drop-down with JavaScript causes an "Invalid postback or callback argument" error on submit [1]. Validate the choice; don't extend it.
- **Order of scripts.** If two scripts wrap `entityFormClientValidate`, both must chain the original. One careless overwrite removes the other's check.
- **Global names.** `Page_Validators` and `entityFormClientValidate` are globals. Prefix your validator IDs to avoid collisions across steps.

## Approach 2: the Power Pages client API

Power Pages now documents a client API that covers forms, tabs, sections, controls, lists, user authentication, Dataverse records, languages, server endpoints and Copilot Studio agents [2]. Validation is one of its listed purposes: "Validate data that people enter in form controls" [2].

### Initialization

The API is not ready the moment the page loads. Use `Microsoft.PowerPages.onPagesClientApiReady`, either with a callback or with `await` [3]. The older alias `Microsoft.Dynamic365.Portal.onPagesClientApiReady` still works but is deprecated and writes a one-time console warning [3].

```javascript
Microsoft.PowerPages.onPagesClientApiReady(($pages) => {
  const forms = $pages.currentPage.forms.getAll();
  console.log(`Found ${forms.length} forms on the page.`);
});
```

You get a form with `getAll`, `getFormById` or `getFormByName`. On the form, `getControlByLogicalName` returns a control or `undefined` [4]. Multistep forms expose `controls` for the current step plus `goToNextStep` and `goToPreviousStep` [4].

### Validator methods

Every control implements a common set of methods [16]. The ones that matter for validation:

| Method | What it does |
|---|---|
| `setRequired(isRequired, errorMessage?)` | Registers or removes a required validator that runs on submit; default message is "`<field name>` is a required field." |
| `addValidator(id, evaluationFn, errorMessage)` | Adds a custom validator; the function receives the control value and returns `true` when valid. Reusing an ID replaces the validator. |
| `removeValidator(id)` | Removes one custom validator; does nothing if the ID doesn't exist. |
| `clearValidators()` | Removes all custom validators added with `addValidator`, not the required validator. |
| `getValue()`, `setValue()`, `setVisible()`, `setDisabled()` | Read and change the control. |

Two documented details prevent hours of debugging [16]:

- Keep and reuse the same `Control` object when you replace or remove validators. "Each access to `form.controls` and each call to `getControlByLogicalName` returns a new control facade."
- If your evaluation function or `getValue` throws, validation fails and the browser console records the error. A typo becomes a blocked form, not a silent pass.

### Classic vs client API: which one to use

| Question | Classic `Page_Validators` | Client API `$pages` |
|---|---|---|
| Documentation age | Learn page dated April 2023 [1] | Pages dated September 2026 [2][3][4][16] |
| Get a field | jQuery by logical name ID | `getControlByLogicalName` [4] |
| Required toggle | Build your own validator | `setRequired(true, message)` [16] |
| Replace a rule | Find and splice the array | Same ID replaces it [16] |
| Multistep navigation | Wrap `entityFormClientValidate` | `goToNextStep`, `hasNextStep` [4] |
| Server-required columns | Not overridable by design | `setRequired(false)` doesn't make them optional [5][16] |
| Best for | Existing sites with working scripts | New code and refactors |

Our advice: don't rewrite working classic validators just to modernize. Use the client API for new rules, and migrate a classic script when you touch it anyway.

## Worked example: phone validation from AI skeleton to production code

The video's central prompt is a good test case: "write JavaScript code for form field validation to verify the phone field value is in the valid format". Microsoft's own pages use almost the same example prompt [6][9]. The video then walks a four-step loop: generate a skeleton, ask for better error messages, handle edge cases, deploy. We follow that loop with the client API.

### Step 1: the skeleton

A typical first answer from any assistant looks like this:

```javascript
$('#mobilephone').on('change', function () {
  if (!/^\d{10}$/.test(this.value)) alert('Invalid input');
});
```

It runs, and it is wrong in three ways. It validates on change, not on submit, so the form still posts. It rejects `+49 170 1234567` and `(555) 123-4567`. And "Invalid input" is the message the video rightly calls a locked door without a sign.

### Step 2: hook into the form's validation

Ask the assistant to use the form's validator system instead of `alert`. With the client API:

```javascript
Microsoft.PowerPages.onPagesClientApiReady(async ($pages) => {
  const form = $pages.currentPage.forms.getFormByName('Contact Us');
  if (!form) return;
  const phone = form.getControlByLogicalName('mobilephone');
  if (!phone) return;

  phone.addValidator(
    'm365fm_phoneFormat',
    (value) => /^\+?[0-9\s().-]{7,20}$/.test((value || '').trim()),
    'Enter a phone number with 7 to 20 digits. You can use +, spaces, brackets and dashes.'
  );
});
```

The message now tells the user what is allowed. The validator runs when the form is submitted, together with the built-in checks [16].

### Step 3: edge cases

The video lists the inputs that real users type: emojis in a phone field, letters, a number that is too short. A format regex alone still accepts `+++((( )))`. Count digits after normalizing:

```javascript
function isValidPhone(raw) {
  const value = (raw || '').trim();
  if (value === '') return true;                 // required-ness is a separate rule
  if (!/^\+?[0-9\s().-]+$/.test(value)) return false;   // no letters, no emojis
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;     // E.164 allows up to 15 digits
}
```

Keep "is it filled in" and "is it well formed" apart. An empty optional field should pass the format rule; `setRequired` decides whether empty is allowed.

### Step 4: make it conditional and testable

The documented example in the client API makes a phone column required only when the preferred contact method is phone, and removes the format validator otherwise [10]. Combined with the function above:

```javascript
Microsoft.PowerPages.onPagesClientApiReady(async ($pages) => {
  const form = $pages.currentPage.forms.getFormByName('Contact Us');
  if (!form) return;
  const method = form.getControlByLogicalName('preferredcontactmethodcode');
  const phone = form.getControlByLogicalName('mobilephone');   // keep this instance
  if (!method || !phone) return;

  const apply = () => {
    const needsPhone = method.getValue() === '3';             // 3 = Phone in this example
    phone.setRequired(needsPhone, 'Enter a mobile phone number so we can call you back.');
    if (needsPhone) {
      phone.addValidator('m365fm_phoneFormat', isValidPhone,
        'Use digits only, optionally starting with +. Spaces, brackets and dashes are fine. 7 to 15 digits.');
    } else {
      phone.removeValidator('m365fm_phoneFormat');
    }
  };

  apply();
  form.getHtmlElement().addEventListener('change', apply);
});
```

Check the option value in your own environment; `3` is the value in Microsoft's example, not a universal constant [10]. Then test with a short table of inputs before you deploy:

| Input | Expected | Why |
|---|---|---|
| empty, method Email | pass | not required |
| empty, method Phone | fail, required message | `setRequired` |
| `+49 170 1234567` | pass | 12 digits |
| `(555) 123-4567` | pass | 10 digits |
| `12345` | fail | too few digits |
| `0170 CALL ME` | fail | letters |
| `📞 0170 1234567` | fail | emoji |
| `+++((()))` | fail | no digits |

Because `isValidPhone` is a plain function, you can run this table in the browser console or in a unit test runner before the code ever reaches the site.

## Getting the code into the site

### Local edit loop with pac pages

The video stresses one setup step above all others: download the site content with the [Power Platform CLI](https://www.m365.fm/entity/power-platform-cli/) after you authenticate to Dataverse, so your editor and your AI assistant see the real files. The documented loop is [13]:

```powershell
pac auth create --environment https://contoso-dev.crm.dynamics.com
pac pages list
pac pages download --path C:\sites --webSiteId <website-guid> --modelVersion 2
# edit the form's custom JavaScript file in VS Code
pac pages upload --path C:\sites\contoso-portal --modelVersion 2
```

Use `--modelVersion 1` for standard and `2` for enhanced data model sites; `pac pages list -v` shows which one a site uses [13]. Upload only sends content that changed [13]. For several environments, add a `deployment-profiles` folder with files such as `dev.deployment.yml` and pass `--deploymentProfile dev` on upload [13]. The CLI renamed `pac paportal` to `pac pages` in version 1.27; the old name still works [13].

If you are still on the standard data model, read [unit 3 on the enhanced data model](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-pages-enhanced-data-model/) first. Solution-based ALM for your scripts depends on it, and the pipeline from [unit 12](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/) can then carry them.

### Quick fixes in the browser

From design studio you can open **Visual Studio Code for the Web** and edit JavaScript for basic forms, multistep forms, lists, web pages and web templates [14]. It is a preview feature, and it can't create new metadata records, only edit content [14]. It is fine for a one-line fix in a dev environment. It is not a replacement for source control.

## AI assistance in December 2026: what changed since the video

### @powerpages is deprecated

The unit video uses the `@powerpages` chat participant: install VS Code, the Power Platform Tools extension and GitHub Copilot Chat, download the site, then prefix prompts with `@powerpages`. Microsoft documented exactly this setup [6]. As of December 2026 the same page carries a banner: "Use @powerpages within GitHub Copilot Chat for Visual Studio Code is deprecated and will be removed in a future release. The feature continues to work until it's removed" [6][7]. The sister feature "Add AI-generated code using Copilot", including the **Explain** command for code such as `{% include 'Page Copy' %}`, is deprecated too [7][9].

Two more statements in the video need a correction:

- **"Tenant admins enable these preview features in governance settings."** The Power Pages governance control **Enable Generative AI usage in websites** (Power Platform admin center > **Resources** > **Power Pages sites** > **Governance Controls**) covers AI features for site visitors, such as intelligent forms and search summaries. Maker experiences are explicitly "governed separately" [15]. If a Copilot feature is missing in your editor, check the extension, the GitHub Copilot license and organization policies, not that toggle.
- **"Code from @powerpages compiles against your Dataverse bindings."** Microsoft's own page says the generated code "might not have the correct names for tables or columns, so verify these details" [9]. Treat it as a draft.

### The replacement: Power Pages plugin for GitHub Copilot CLI and Claude Code

Microsoft now points to the Power Pages plugin for [GitHub Copilot CLI](https://www.m365.fm/entity/github-copilot-cli/) and Claude Code for AI coding help on site code [7][8]. It is a set of skills that run in a terminal agent. Relevant for this unit [8]:

- Prerequisites: Node.js 18 or later, PAC CLI 2.6.3 or later, Azure CLI, and an authenticated `pac auth` profile.
- `/edit-site` (preview) plans and applies local changes to a non-SPA site downloaded with `pac pages download`, for both data models, without converting the site to an SPA.
- `/add-server-logic` generates server-side endpoints, including for validation.
- `/deploy-site` uses `pac pages upload` for non-SPA sites, and `/test-site` runs a browser-based test after deployment.
- Microsoft warns that generated code "can be inaccurate" and tells you to review agent proposals before approving.

You can also keep using plain [GitHub Copilot](https://www.m365.fm/entity/github-copilot/) Chat in VS Code without the participant. It will not know Power Pages conventions unless you give them, so put them in the prompt.

### Prompt pattern that works

A prompt that carries the context the deprecated participant used to add:

```text
Power Pages basic form "Contact Us", enhanced data model.
Use Microsoft.PowerPages.onPagesClientApiReady and the $pages client API.
Get controls with form.getControlByLogicalName('mobilephone').
Add a validator with control.addValidator(id, fn, message). No alert().
Rules: optional unless preferredcontactmethodcode is '3'. 7 to 15 digits,
optional leading +, spaces, brackets and dashes allowed, no letters.
Write user-facing messages that say what is allowed.
Return a pure function isValidPhone(value) and a test table of 8 inputs.
```

Then ask for the refinements the video recommends, one at a time: clearer messages, edge cases, then an explanation of any Liquid or framework call you don't recognize. Review each change before you upload.

## Debugging validation that "does nothing"

Work through this list in the browser developer tools on the live page:

1. **Is the script on the page?** Search the page source for a unique string from your script. If it's missing, it's in the wrong record or the upload didn't include it.
2. **Does the control exist?** Run `document.getElementById('mobilephone')`. A `null` means the column isn't on that form or step.
3. **Is the API ready?** If `$pages` calls fail, you are calling before `onPagesClientApiReady` [3].
4. **Is the classic validator registered?** Run `Page_Validators.map(v => v.id)` and look for your ID. If `Page_Validators` is undefined, the classic sample exits without registering anything [1].
5. **Is the validation group right?** A validator with the wrong `validationGroup` never runs [1][5].
6. **Is an exception hiding?** With the client API, an exception in your function fails validation and logs to the console [16]. Read the console before you blame the platform.
7. **Is Liquid changing the markup?** If the form is rendered through a web template with `{% include %}` tags, check which template actually renders. AI "explain" features were built for this; any chat assistant can still explain a pasted Liquid block.
8. **Is caching involved?** Configuration changes such as form scripts can take up to 15 minutes to appear. To see them at once, select **Preview** in design studio, or open `<site URL>/_services/about` with an administrator web role and select **Clear cache** [17]. Avoid doing that on a busy production site at peak hours [17].

## Client-side validation is not security

Everything in this article runs in the user's browser. A user can change or skip it. The Power Pages Web API lets authenticated and anonymous callers create and update records directly, subject to table permissions and site settings [11]. A rule like "the discount can't exceed 10 percent" or "only one application per contact" must therefore also exist where the browser can't reach.

Your options, from lightest to heaviest:

- **Table permissions and column settings.** Decide who can create or update which rows and which columns are exposed through the Web API [11]. Since September 14, 2026, the wildcard `*` in the `Webapi/<table>/fields` setting is no longer supported on any site, so list columns explicitly [7].
- **[Server logic](https://www.m365.fm/entity/power-pages-server-logic/).** JavaScript that runs on the server, hidden from the browser, protected by web roles and table permissions. Microsoft lists "validate business rules" as a use case [12]. Calls need a CSRF token, and the default timeout is 120 seconds, configurable up to 240 [12].
- **Dataverse logic.** Plug-ins and business rules apply to every channel, including the site, Power Apps and integrations. [Unit 4 on Dataverse for developers](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/) covers plug-ins.

Keep the user-facing message in the browser and the enforcement on the server. Both should share one written rule, so a change request updates both.

## Common mistakes

| Mistake | Effect | Fix |
|---|---|---|
| Using the label instead of the logical name | Validator never finds the field | Use the logical name as ID [1] |
| Validating on `change` with `alert` | Form still submits | Use `Page_Validators` or `addValidator` [1][16] |
| Overwriting `entityFormClientValidate` without chaining | Built-in or other custom checks disappear | Keep and call the original [1] |
| Calling `getControlByLogicalName` again before `removeValidator` | Validator stays on the old facade | Reuse the same control instance [16] |
| Trying to make a server-required column optional | Field stays required | Change the column or form metadata [5][16] |
| Adding options to a choice drop-down | "Invalid postback or callback argument" [1] | Validate, don't extend |
| Pasting AI code without checking column names | Silent failures | Verify names; Microsoft warns they can be wrong [9] |
| Relying on the deprecated `@powerpages` workflow in new runbooks | Breaks when removed | Use the plugin or plain Copilot with context [6][8] |
| Enforcing business rules only in JavaScript | Bad data through the Web API | Server logic or Dataverse logic [11][12] |

## Limits and licensing (as of December 2026)

- **Client API:** documented on Learn without a preview label; pages dated September 2026 [2][3][4][16]. The deprecated `Microsoft.Dynamic365.Portal.onPagesClientApiReady` alias still works [3].
- **Classic validators:** documented and supported; not supported in subgrids [1].
- **`@powerpages` participant and "Add AI-generated code using Copilot":** preview features, deprecated, working until removal; no removal date published [6][7][9].
- **Power Pages plugin for GitHub Copilot CLI and Claude Code:** non-SPA editing is in preview [8]. You need a GitHub Copilot CLI or Claude Code subscription from the respective vendor; we do not list prices here because they are outside Microsoft's documentation.
- **Visual Studio Code for the Web:** preview [14].
- **Server logic:** documented on Learn without a preview label [12]; the Power Pages planned features list marks it generally available (see unit 3). Site settings `ServerLogic/Enabled`, `ServerLogic/AllowedDomains` and `ServerLogic/TimeoutInSeconds` [12]. Admins can block outbound HTTP calls from server logic per site [12].
- **Power Pages licensing** for authenticated and anonymous users is unchanged by anything in this article. Validation code doesn't change what you pay.

## FAQ

### How do I add custom validation to a Power Pages form?

Open the basic form or multistep form step in the Power Pages Management app or design studio code editor and add JavaScript to the **Custom JavaScript** field [1][14]. Either push a validator into `Page_Validators` [1] or, on current sites, use `$pages` and `control.addValidator` [16].

### What is entityFormClientValidate in Power Pages?

It is the function that runs when the user selects **Next** or **Submit** on a basic or multistep form. Wrap it, call the original, and return `false` to block submission [1].

### How do I make a field required conditionally in Power Pages?

Use the client API: get the control, then call `setRequired(true, message)` when the condition is met and `setRequired(false)` otherwise. Columns required on the server stay required [16][10].

### Why does my Power Pages validator not fire?

Common reasons: wrong field ID (use the logical name), the script runs before the client API is ready, a different validation group, `Page_Validators` is undefined, or the field is in a subgrid [1][3][5].

### Is @powerpages in GitHub Copilot still available?

It still works as of December 2026, but Microsoft has deprecated it and will remove it in a future release. Microsoft recommends the Power Pages plugin for GitHub Copilot CLI for AI coding help [6][7].

### Can users bypass Power Pages form validation?

Yes. Client-side checks run in the browser. Protect data with table permissions, explicit Web API column lists, server logic or Dataverse plug-ins [11][12].

### Can I edit Power Pages form JavaScript locally?

Yes. Run `pac pages download`, edit the files in VS Code, and run `pac pages upload` with the right `--modelVersion` [13].

## Conclusion and next steps

Form validation in Power Pages fails for ordinary reasons: wrong IDs, wrong timing, lost validators and vague messages. Fix those with one of two documented patterns. Keep classic `Page_Validators` code that works, and write new rules with the `$pages` client API, where `addValidator` and `setRequired` remove most of the plumbing. Use AI to get from a blank file to a skeleton fast, but know that the `@powerpages` participant from the video is on its way out, and that any generated column name needs checking. Then put the rules that protect data on the server.

Next steps:

1. Inventory the custom JavaScript on your forms with `pac pages download` and a text search for `Page_Validators` and `entityFormClientValidate`.
2. Pick one form and rewrite its newest rule with the client API, using the test table method above.
3. Move one business rule into server logic or a plug-in and keep only the message in the browser.
4. Continue with [unit 14 on Copilot Studio environments and governance](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-environment-strategy/), or go back to the [course overview](https://www.m365.fm/learn/course/power-platform-developer-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (S, GitHub) = opened today as the Markdown source of the Microsoft Learn page on raw.githubusercontent.com/MicrosoftDocs, because WebFetch has an hourly limit; the date is the page's `ms.date`.

1. Add custom JavaScript to a form (ms.date April 6, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/add-custom-javascript (S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/configure/add-custom-javascript.md)
2. Power Pages client APIs overview (ms.date September 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/client-api/ (S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/configure/client-api/index.md)
3. Client API initialization (ms.date September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/client-api/initialization (S, GitHub: .../configure/client-api/initialization.md)
4. Client API forms, tabs, and sections (ms.date September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/client-api/forms-tabs-sections (S, GitHub: .../configure/client-api/forms-tabs-sections.md)
5. Define basic forms (ms.date June 5, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/basic-forms (S, GitHub: .../configure/basic-forms.md)
6. Use @powerpages within GitHub Copilot Chat for Visual Studio Code (preview) (ms.date December 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/github-copilot-chat (S, GitHub: .../configure/github-copilot-chat.md)
7. Important upcoming changes and deprecations in Power Pages (ms.date December 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/important-changes-deprecations (S, GitHub: MicrosoftDocs/power-pages-docs/main/power-pages-docs/important-changes-deprecations.md)
8. Get started with the Power Pages plugin for GitHub Copilot CLI and Claude Code (ms.date December 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/create-code-site-using-claude-code (S, GitHub: .../configure/create-code-site-using-claude-code.md)
9. Add AI-generated code using Copilot (preview) (ms.date October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/add-code-copilot (S, GitHub: .../configure/add-code-copilot.md)
10. Power Pages client API examples (ms.date September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/client-api/examples (S, GitHub: .../configure/client-api/examples.md)
11. Portals Web API overview (ms.date October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/web-api-overview (S, GitHub: .../configure/web-api-overview.md)
12. Power Pages server logic overview (ms.date May 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/server-logic-overview (S, GitHub: .../configure/server-logic-overview.md)
13. Tutorial: Use Microsoft Power Platform CLI with Power Pages (ms.date July 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/power-platform-cli-tutorial (S, GitHub: .../configure/power-platform-cli-tutorial.md)
14. Edit code with Visual Studio Code for the Web (preview). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/visual-studio-code-editor (S, GitHub: .../configure/visual-studio-code-editor.md)
15. Control use of Generative AI features for users (preview) (ms.date July 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/admin/copilot-governance (S, GitHub: .../admin/copilot-governance.md)
16. Client API controls (ms.date September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/client-api/control-methods (S, GitHub: .../configure/client-api/control-methods.md)
17. Clear the server-side cache for a website. Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/admin/clear-server-side-cache (S, GitHub: .../admin/clear-server-side-cache.md)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 13 "Power Pages form validation". Video: fbf2voNehGg "Power Pages Form Validation with GitHub Copilot" (English summary and chapters, German transcript reviewed).
- Video flags: the `@powerpages` participant is deprecated since the Learn update of December 2, 2026 [6][7]; text says so. The video's "tenant admins control these preview features in governance settings" is imprecise: the Power Pages generative AI control excludes maker experiences [15]. "Dataverse bindings won't throw errors" and "natural 20" claims not repeated; Microsoft warns generated column names can be wrong [9]. Video's "at least 10 characters, digits only" message replaced with a digit count rule.
- Not from a source (our guidance): the five causes list, chaining the result of `entityFormClientValidate`, the fix of the whitespace in Microsoft's sample error link (observed in [1]), `isValidPhone` and the test table, the 15-digit E.164 bound (ITU standard, not cited), the debugging checklist, the prompt pattern.
- Server logic GA: taken from the unit 3 article's source (Power Pages planned features list); [12] itself carries no preview label. Recheck.
- Boundaries: enhanced data model (unit 3), Build Tools (unit 12), plug-ins (unit 4) only linked. No exam codes, no em dashes, no YouTube links.
- Volatile: deprecation removal date, plugin preview status, client API changes. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from sources [1] to [16], all opened today as GitHub Markdown sources of the Learn pages. Competitive analysis from two web searches.
- Internal links checked: course page (About box and conclusion), units 3, 4, 12, 14 (slug list). Entities power-pages, power-platform-cli, github-copilot, github-copilot-cli, power-pages-server-logic, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4507.

### Round A: fact check 2026-12-04

- Re-opened [6], [7], [8], [12], [13], [15] as GitHub sources and the `pac pages` CLI reference. Confirmed: `@powerpages` and "Add AI-generated code using Copilot" deprecated (banner text, ms.date December 2, 2026), plugin prerequisites (Node.js 18, PAC CLI 2.6.3, Azure CLI) and skills, server logic timeout 120/240 s and CSRF, governance control excludes maker experiences, `--webSiteId` (alias `-id`), `--modelVersion`, deployment profiles, `pac paportal` rename in 1.27.
- Corrected: the Web API wildcard is not just deprecated; support was removed for all sites on September 14, 2026 [7].
- Softened: server logic status now says "no preview label on Learn [12]" plus the planned features list; no GA announcement page opened.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2; meta title 51 and description 150 characters; keyword in H1, intro and H2s; 7 FAQs; course page linked twice; prev (unit 12) and next (unit 14) links match the slug list.
- Expert fix: debugging step 8 named a cache clear in the Power Pages Management app that doesn't exist. Replaced with the documented options (design studio **Preview**, `/_services/about` **Clear cache**, 15-minute automatic refresh) and added source [17], opened today as GitHub source. Checked `getHtmlElement` and the `'3'` option value against [4] and [10].
- Word count (`wc -w`, H1 to end of conclusion): 4557.
