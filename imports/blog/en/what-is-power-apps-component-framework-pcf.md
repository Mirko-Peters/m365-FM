---
title: "Power Apps Component Framework: What PCF Is and When to Use It"
summary: "The Power Apps component framework (PCF) lets developers build coded controls for forms, views and canvas screens: what it is, when to use it, licensing."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [power-apps-component-framework, code-component, power-apps, power-platform-cli, typescript, react]
video: OZ3tf6dVYcg
video_title: "The Hidden Half of Power Apps: PCF Explained"
video_date: 2026-12-03
keypoints:
  - "The Power Apps component framework (PCF) lets developers build code components for model-driven apps, canvas apps and Power Pages."
  - "A code component consists of a manifest, a TypeScript implementation and resources such as CSS and localized strings."
  - "The lifecycle methods are init, updateView, getOutputs and destroy. Only getOutputs is optional."
  - "Code components are packaged in a solution and imported into Microsoft Dataverse. PCF is not supported for on-premises environments."
  - "Canvas apps need the environment feature \"Power Apps component framework for canvas apps,\" which a system administrator turns on."
  - "A code component that calls external services directly from the browser makes the app premium, so users need Power Apps licenses."
  - "PCF reached general availability for model-driven apps in October 2019, according to the 2019 release wave 2 plan."
faq:
  - q: "Can a maker without coding skills use a PCF control?"
    a: "Yes. Once a developer has imported the solution, a maker adds the code component to a form, view or canvas screen much like a standard control. Building or changing the component still needs TypeScript and a build process."
  - q: "Does a PCF control make my canvas app premium?"
    a: "Only if the component connects to external services or data directly from the browser instead of through connectors. Microsoft Learn says such components make the app premium. Components without external calls keep a standard app standard."
  - q: "Can I use PCF controls without Dataverse?"
    a: "Not really. Microsoft Learn says you import the solution that contains the code components into Dataverse before you add them to a canvas app. In addition, Dataverse-dependent APIs such as WebAPI are not available in canvas apps yet."
  - q: "Do React PCF controls work in Power Pages?"
    a: "Not with platform libraries. Microsoft Learn states that React controls and platform libraries currently work only with canvas and model-driven apps, and that in Power Pages React controls don't update based on changes in other fields."
  - q: "How do I test a code component before deploying it?"
    a: "Run npm start watch to open the local test harness from Power Platform CLI. It shows changes live, but it can't test WebAPI calls, dataset paging or model-driven specifics. Those need a deployed component in Dataverse."
---

The Power Apps component framework (PCF) is Microsoft's framework for building your own controls, called code components, and using them in model-driven apps, canvas apps and Power Pages. You need it when a standard control or a canvas component can't deliver the interaction your users need, such as an editable grid, a map or a signature pad.

## What is the Power Apps component framework?

PCF is a developer framework that turns HTML, CSS and TypeScript into reusable controls that run inside Power Apps. To the person using the app, a code component looks and behaves like any other control.

Microsoft Learn describes the goal as enhancing "the user experience for users working with data on forms, views, dashboards, and canvas app screens." Unlike HTML web resources, code components render in the same context and load at the same time as the other components on the page, so a well-built PCF control feels native rather than embedded.

PCF is not new: the 2019 release wave 2 plan lists general availability for model-driven apps on October 7, 2019. Canvas app support followed.

### PCF code components vs canvas components

Both are called components, so they are often confused.

| | Canvas component | PCF code component |
|---|---|---|
| Built by | Makers, inside Power Apps Studio | Professional developers |
| Built with | Controls and Power Fx formulas | TypeScript, HTML, CSS (optionally React and Fluent UI) |
| Reuse | Component library | Solution imported into Dataverse |
| Runs in | Canvas apps, custom pages | Model-driven apps, canvas apps, custom pages, Power Pages |
| Typical use | Headers, menus, repeated layouts | Editable grids, maps, rich inputs, device features |
| Maintenance | Maker can change it | Needs a developer and a build pipeline |

My rule of thumb: if a canvas component gets you 90 percent of the way, ship it. Reach for PCF only for the missing 10 percent that standard controls can't draw.

## How does a PCF code component work?

A code component has three parts: a manifest, the component implementation and resources. The manifest (`ControlManifest.Input.xml`) declares the name, the properties and whether the component is bound to a `field` or a `dataset`.

The implementation follows a fixed lifecycle:

- **init** (required): the platform calls it when the page is ready.
- **updateView** (required): called whenever the data changes, with a new context object.
- **getOutputs** (optional): returns the values the user changed after the component calls `notifyOutputChanged`.
- **destroy** (required): called when the page closes, so the component can remove event handlers and clean up.

The framework also provides APIs for contextual data, metadata, formatting and device features such as camera, location and microphone.

## When do you need PCF in Power Apps?

You need PCF when no built-in control or canvas component can provide the interaction. Typical cases:

- A form field that should be a star rating, slider, color picker or signature pad.
- A view or grid that users want to edit like a spreadsheet.
- A visualization the built-in charts can't draw, such as a floor plan or an interactive map.
- One complex control inside an otherwise standard custom page or form.

You don't need PCF for layout, branding or repeated screen elements. Use canvas components, custom pages or themes. For a whole screen, compare the options in [Power Apps UI options: PCF vs custom pages vs code apps](https://www.m365.fm/community/u/mirko-p/blog/power-apps-ui-options-pcf-custom-pages-code-apps/).

## What do you need to build a PCF control?

You need Visual Studio Code, Node.js (LTS) and Microsoft Power Platform CLI. You scaffold a project with one command:

```console
pac pcf init --namespace Contoso --name SampleComponent --template field --run-npm-install
```

Build with `npm run build`, and run `npm start watch` to open the local test harness. The harness reloads on code and resource changes; manifest changes need a restart. It can't test WebAPI calls, dataset paging, sorting and filtering, or model-driven specifics such as field-level security. Those need a deployed component.

For React, add `--framework react` (`-fw react`). Platform libraries then let every control share the React and Fluent UI instance that Power Apps already loads, which reduces bundle size. Microsoft Learn says this approach becomes the preferred way "after this feature reaches general availability."

To ship, you package the component in a solution with `pac solution init` and `pac solution add-reference`, build it with `msbuild` or `dotnet build` (which needs the .NET SDK 6 or later), and import it into Dataverse. A debug build produces an unmanaged solution and a release build a managed one. For moving those solutions through dev, test and production, read [deploy React PCF controls across Power Apps environments](https://www.m365.fm/community/u/mirko-p/blog/deploy-react-pcf-controls-across-power-apps-environments/).

## What are the licensing and environment requirements for PCF?

According to Microsoft Learn, licensing depends on what the component connects to:

- A code component that connects to external services or data **directly from the browser**, not through connectors, is premium. The app becomes premium, and users need Power Apps licenses. The component declares this with `external-service-usage` in the manifest.
- A code component without external connections keeps a standard app standard. Users then need at least an Office 365 license.
- Code components in model-driven apps connected to Dataverse require Power Apps licenses for end users.

Environment requirements:

- PCF is not supported for on-premises environments.
- The solution with the component must be imported into Dataverse.
- For canvas apps, a system administrator turns on **Power Apps component framework for canvas apps** in the Power Platform admin center under **Environments** > your environment > **Settings** > **Product** > **Features**. Model-driven apps have it enabled by default.
- In canvas apps, Dataverse-dependent APIs such as WebAPI are not available yet, and custom authentication inside a code component isn't supported. Use connectors instead.
- Power Pages supports code components built for model-driven apps on forms, with limits: no device APIs such as `getBarcodeValue` or `getCurrentPosition`, no Utility API, and no component bound to multiple fields.

## What are the limits and common mistakes with PCF?

The biggest limit is ownership, not technology. A code component is custom software that someone must build, version and update across environments.

Microsoft's limitations list adds technical rules: bundle external libraries into the component or use platform libraries, and don't store data in `window.localStorage` or `sessionStorage`, because data on the client is neither secure nor reliably available.

Before you start a PCF project, answer three questions in writing: Who owns the code? Where is the source repository? Which apps depend on it? A control nobody can change becomes a black box the first time its developer leaves. If your team is still deciding how much code it wants to own at all, [low-code vs pro-code: which to choose](https://www.m365.fm/community/u/mirko-p/blog/low-code-vs-pro-code-which-to-choose/) is a good starting point. More background is on the [Power Apps component framework entity page](https://www.m365.fm/entity/power-apps-component-framework/).

## Sources

- https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview
- https://learn.microsoft.com/en-us/power-apps/developer/component-framework/custom-controls-overview
- https://learn.microsoft.com/en-us/power-apps/developer/component-framework/component-framework-for-canvas-apps
- https://learn.microsoft.com/en-us/power-apps/developer/component-framework/limitations
- https://learn.microsoft.com/en-us/power-apps/developer/component-framework/create-custom-controls-using-pcf
- https://learn.microsoft.com/en-us/power-apps/developer/component-framework/debugging-custom-controls
- https://learn.microsoft.com/en-us/power-apps/developer/component-framework/import-custom-controls
- https://learn.microsoft.com/en-us/power-apps/developer/component-framework/react-controls-platform-libraries
- https://learn.microsoft.com/en-us/power-pages/configure/component-framework
- https://learn.microsoft.com/powerapps/maker/canvas-apps/create-component
- https://learn.microsoft.com/en-us/power-platform-release-plan/2019wave2/microsoft-powerapps/component-framework-model-driven-apps
