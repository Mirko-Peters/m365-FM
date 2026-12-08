---
title: "Power Apps Code Apps vs Canvas Apps: What Is the Difference?"
summary: "Power Apps code apps are web apps you write in React, Vue or TypeScript and host in Power Platform, with Entra sign-in, connectors and DLP. When to use them."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [code-apps, power-apps, power-apps-sdk, pro-code-development, power-apps-premium, dlp]
video: mAg-uTC27LU
video_title: "What are Code Apps? Power Apps vs Code Apps Explained"
video_date: 2026-11-01
keypoints:
  - "A Power Apps code app is a web app built in a code-first IDE with frameworks like React or Vue and published to run in Power Platform."
  - "The Power Apps host handles Microsoft Entra sign-in and app loading, so you don't build hosting or a login screen yourself."
  - "Code apps reach data through Power Platform connectors, and DLP, sharing limits and Conditional Access policies still apply."
  - "Admins must turn on Enable code apps per environment under Settings > Product > Features in the Power Platform admin center."
  - "Users running a code app need Power Apps Premium or an equivalent, such as pay-as-you-go, an App Pass or a Dynamics license with Power Apps rights."
  - "The current toolchain is the Power Apps CLI with pa commands such as pa app init, pa app run, pa app add data-source and pa app push."
  - "Code apps don't support Power Platform Git integration, Power Apps for Windows, SharePoint forms integration or the Excel Online connectors."
faq:
  - q: "Are Power Apps code apps still in preview?"
    a: "Microsoft Learn documents code apps without a preview label, and the support page says code apps use fully supported Microsoft technologies, with SDK or CLI behavior that doesn't match the documentation going to the standard Microsoft Support channel. The overview was last updated in September 2026. Check the limitations list before you commit, because several platform features are still marked as not supported yet."
  - q: "Can I convert an existing canvas app into a code app?"
    a: "Microsoft doesn't document a conversion path. A code app is a separate project built from a template in your IDE, so you rebuild the user interface in code. You can keep the same data sources, because code apps use the same connectors and Dataverse tables."
  - q: "Do I still use npx power-apps or pac code commands?"
    a: "Many tutorials and videos show older commands. The current Microsoft Learn quickstart installs the @microsoft/power-apps-cli package globally and uses pa commands, for example pa app init, pa app run and pa app push. Follow the Learn quickstart if a tutorial command fails."
  - q: "Can I restrict a code app to the corporate network by IP address?"
    a: "Not through the IP firewall setting. Published code app assets sit on a publicly accessible endpoint that doesn't support IP-based restrictions, and the SAS IP binding setting doesn't apply. Because code apps sign in with Microsoft Entra ID, use Conditional Access to control access by location or IP."
  - q: "Can a code app call a Power Automate flow?"
    a: "Yes. The Power Apps CLI has pa app add flow, which adds a Power Automate flow to the code app and generates typed TypeScript models and services for it. pa app list-flows lists the solution-aware flows in the current environment."
---

Power Apps code apps are custom web apps you write in a code-first IDE such as Visual Studio Code, with frameworks like React or Vue, and then publish to run inside Power Platform. Unlike canvas apps, there is no drag-and-drop designer. The platform still handles Microsoft Entra sign-in, hosting, connectors and governance policies.

Code apps solve one specific problem: a team needs full control over the user interface but doesn't want to build and secure its own hosting, sign-in and data access layer.

## What are Power Apps code apps?

A code app is a Power App whose front end is your own code. Microsoft describes it as bringing Power Apps capabilities into custom web apps, developed locally and run in Power Platform.

According to Microsoft Learn, a running code app has three parts:

1. **Your code**: the user interface and logic, for example a React app built with Vite.
2. **The Power Apps client library for code apps**: the `@microsoft/power-apps` npm package. It provides generated models and services that send data requests through Power Platform connectors.
3. **The Power Apps host**: it manages end-user authentication, app loading and error messages when an app fails to load.

Status: Microsoft Learn documents code apps without a preview label, and SDK or CLI issues go to the standard Microsoft Support channel. Several platform features are still listed as not supported yet (see below).

## Code apps vs canvas apps: what is the difference?

Canvas apps are built visually in Power Apps Studio with Power Fx formulas. Code apps are built in a text editor with JavaScript or TypeScript and published with a command-line tool.

| | Canvas app | Code app |
|---|---|---|
| Built in | Power Apps Studio (browser) | Your IDE, for example VS Code |
| Language | Power Fx formulas | JavaScript or TypeScript, React, Vue and others |
| UI control | Platform controls and properties | Full HTML, CSS and any npm library |
| Data access | Connectors, Patch, Filter | Same connectors via generated typed services |
| Sign-in and hosting | Power Platform | Power Platform (Power Apps host) |
| DLP, sharing limits, Conditional Access | Yes | Yes |
| SharePoint forms integration | Yes | Not supported |
| Who builds it | Makers | Developers comfortable with Node.js and a terminal |

The practical difference is freedom versus speed. In a code app you can use your own charting library, animations, routing and design system. You also take on everything a web developer owns: state management, a build step, dependency updates and debugging in the browser console.

My rule of thumb: if a maker can build the screen with canvas controls in a day, stay with canvas. Pick a code app when the UI requirement is the actual blocker, not because developers prefer code.

## What do you need to build a Power Apps code app?

You need a Power Platform environment with code apps enabled, Node.js (LTS), Git, an IDE and the Power Apps CLI. End users need a Power Apps Premium license or an equivalent.

**Enable code apps (admin):** in the Power Platform admin center, go to **Manage** > **Environments**, select the environment, then **Settings** > **Product** > **Features**, turn on **Enable code apps** and select **Save**. For many environments, Microsoft points to environment groups and rules.

**Licensing:** Microsoft lists Power Apps Premium, pay-as-you-go, an App Pass, auto-claim of an available premium license, or Dynamics licenses that include Power Apps use rights. There is no separate code app license.

**Workflow:** the current Learn quickstart looks like this:

```bash
npx degit github:microsoft/PowerAppsCodeApps/templates/vite my-app
cd my-app
npm install --global @microsoft/power-apps-cli
npm install --global @microsoft/power-apps
npm install
pa app init
pa app run
npm run build
pa app push
```

`pa app init` links the project to an environment, `pa app run` starts the local host, and `pa app push` publishes the compiled app so it can be shared and run from Power Apps. Older videos and blog posts show `npx power-apps` or `pac code` commands. If those fail, use the `pa` commands from Learn.

## How do code apps connect to data?

Code apps use Power Platform connectors and Dataverse. Microsoft supports all connectors except Excel Online (Business) and Excel Online (OneDrive).

You add a source with `pa app add data-source`, passing the connector ID (for example `shared_sharepointonline` or `shared_sql`) and a connection. The CLI generates a typed model and a service file per source, such as `Office365UsersModel.ts` and `Office365UsersService.ts`. Your code imports the service and calls its methods instead of writing raw API calls.

Two more commands matter in real projects. `pa app add flow` adds a Power Automate flow (find solution-aware flows with `pa app list-flows`), so a code app can start an approval or a back-end process. `pa app add dataverse-api` adds a Dataverse action or function. For pipelines, note that connectors with both tables and actions (SharePoint, SQL Server) need `--as table` or `--as action` in non-interactive mode, or the command fails.

## Are code apps governed like other Power Apps?

Yes. Code apps follow the same managed platform policies, including app sharing limits, Conditional Access, data loss prevention, App Quarantine and tenant isolation. A connector blocked by a data policy stays blocked.

Know these gaps before a security review:

- Published app assets are on a publicly accessible endpoint without IP restrictions. Use Conditional Access for location rules, and don't put sensitive data in the app bundle itself.
- Secure Implicit Connections aren't supported yet.
- Power Platform Git integration, Power Apps for Windows and SharePoint forms integration aren't supported.
- Power BI data integration (the PowerBIIntegration function) isn't supported yet, but you can embed a code app in a report with the Power Apps visual.

My recommendation: keep code apps in a dedicated development environment first, give them source control in your own Git repository, and promote them through solutions. If your team already ships custom UI to Power Apps through [PCF controls across environments](https://www.m365.fm/community/u/mirko-p/blog/deploy-react-pcf-controls-across-power-apps-environments/), the same ALM discipline applies.

## When should you choose a code app over a canvas app?

Choose a code app when you need a custom web UI, existing React or Vue skills, or npm libraries, and you want Power Platform to own identity, hosting and data policies. Choose a canvas app when makers maintain the app and speed matters more than pixel control.

| Situation | Better fit |
|---|---|
| Form-over-data app maintained by business makers | Canvas app |
| Complex dashboard with a custom chart library | Code app |
| One custom control inside an existing app | [PCF component](https://www.m365.fm/entity/power-apps-component-framework/) |
| App must open in Power Apps for Windows or as a SharePoint list form | Canvas app |
| Developer team with an existing React design system | Code app |

If a canvas app is slow, fix it before rewriting. [Most canvas performance problems](https://www.m365.fm/community/u/mirko-p/blog/fix-slow-power-apps-canvas-app-lag-and-memory/) come from data calls and formulas, not from the platform. More background on the concept is on the [code apps entity page](https://www.m365.fm/entity/code-apps/).

## Sources

- https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview
- https://learn.microsoft.com/en-us/power-apps/developer/code-apps/architecture
- https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/create-an-app-from-scratch
- https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-data
- https://learn.microsoft.com/en-us/power-apps/developer/code-apps/reference/cli
- https://learn.microsoft.com/en-us/power-apps/developer/code-apps/system-limits-configuration
- https://learn.microsoft.com/en-us/power-apps/developer/code-apps/feedback-support
