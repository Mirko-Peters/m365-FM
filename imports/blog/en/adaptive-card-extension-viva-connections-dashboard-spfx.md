---
title: "Adaptive Card Extension: Build Viva Connections Dashboard Cards"
summary: "An Adaptive Card Extension (ACE) is an SPFx component that adds a custom card to the Viva Connections dashboard. How to build, load data and deploy it."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [adaptive-card-extensions, viva-connections, sharepoint-framework, sharepoint-home-site, graph]
video: SEWunnpAh4o
video_title: "Extending Microsoft Viva Connections   How to Build Custom Dashboards with SPFx and Adaptive Cards T"
video_date: 2026-12-09
keypoints:
  - "An Adaptive Card Extension (ACE) is a SharePoint Framework component that renders a card on the Viva Connections dashboard, now called the SharePoint app in Teams."
  - "Microsoft Learn says SPFx is the only extensibility and customization option for the SharePoint app in Teams."
  - "Each ACE has a card view on the dashboard and optional quick views that open with a QuickView action."
  - "You scaffold an ACE with yo @microsoft/sharepoint, choose Adaptive Card Extension and the Generic Card Template."
  - "Projects on SPFx 1.22 or later use Heft commands. The latest release listed by Microsoft is SPFx 1.24.2 from November 20, 2026."
  - "Microsoft recommends keeping a dashboard to about 20 cards and previewing it on all devices before publishing."
faq:
  - q: "Do I need a separate Viva license to use custom ACEs?"
    a: "Microsoft Learn says users with an E, F or A Microsoft 365 license can create and use one SharePoint app in Teams experience. Two or more experiences, up to 50, require a Viva Suite or Viva Communications and Communities license for every user. The ACE itself is an SPFx package and has no separate license."
  - q: "Can an ACE open a Teams app instead of a quick view?"
    a: "Yes. Microsoft's tutorial returns an ExternalLink action with isTeamsDeepLink set to true from onCardSelection. The deep link uses the format https://teams.microsoft.com/l/entity/{appID}/{entityID}, and the Teams desktop client opens the personal app."
  - q: "Why can't I click my ACE while editing the page?"
    a: "Microsoft Learn notes that ACE interaction is disabled in Edit mode. Save the page and test the buttons and quick views in read mode."
  - q: "Does the card keep its data between visits?"
    a: "The properties bag is persisted with the card configuration, while state is only kept for the session. Since SPFx 1.14 you can override getCacheSettings and getCachedState so the dashboard can show a cached card before fresh data arrives."
  - q: "Are ACEs only for the Viva Connections dashboard?"
    a: "The dashboard is the main host, and Microsoft Learn says it can also be used as a web part on SharePoint home sites. The mobile experience renders the same ACEs as desktop, optimized for small screens."
---

An adaptive card extension (ACE) is a SharePoint Framework (SPFx) component that adds a custom, interactive card to the Viva Connections dashboard, which Microsoft now calls the SharePoint app in Teams. You scaffold it with the SPFx Yeoman generator, build a card view and optional quick views, load data in `onInit`, then deploy the package through the tenant app catalog and add the card to the dashboard.

## What is an adaptive card extension in Viva Connections?

An ACE is the extensibility model for dashboard cards. Microsoft Learn describes ACEs, built with SPFx, as the way to add new cards to the Viva Connections dashboard. The same cards appear on desktop, tablet and mobile in Teams.

Two terms matter before you write code:

| Part | What it is | When users see it |
|---|---|---|
| Card view | The card on the dashboard: card bar with title and icon, header, body and footer buttons | Always, on the dashboard |
| Quick view | An optional, larger view built from an Adaptive Card JSON template | When the user selects the card or a button |

A note on naming: the Microsoft Learn overview now calls the product **the SharePoint app in Teams, formerly Viva Connections**, built on SharePoint home site technology. The same page says SPFx is the only extensibility and customization option for it. The developer docs still say Viva Connections, so both terms mean the same thing. For the admin side (home site, Teams pin, licenses), see the [SharePoint app in Teams setup guide](https://www.m365.fm/community/u/mirko-p/blog/viva-connections-sharepoint-app-in-teams-setup-guide/).

## What do you need before building an ACE?

You need an SPFx development environment, a SharePoint home site with a dashboard, and rights to upload to the tenant app catalog.

The newest release notes on Microsoft Learn are for **SPFx 1.24.2 (November 20, 2026)**. The roadmap lists React 18.3.1 and Node.js 22, 24 and 26 support for SPFx 1.24. For SPFx 1.25, the roadmap names a target window of December 2026 through January 2027 and a planned transition from the Yeoman generator to the open-source SPFx CLI. Microsoft calls these plans, not commitments, so check the generator steps before you start.

Microsoft's ACE tutorial says Heft commands apply to SPFx 1.22 and later. Older projects still use Gulp.

## How do you build an adaptive card extension step by step?

1. **Scaffold.** Run `yo @microsoft/sharepoint`. When asked "Which type of client-side component to create?", select **Adaptive Card Extension**, then the **Generic Card Template**. The generator creates `HelloWorldAdaptiveCardExtension.ts`, a `cardView` folder and a `quickView` folder with `QuickViewTemplate.json`.
2. **Register views.** In `onInit()` (or the constructor), register views with `this.cardNavigator.register(...)` and `this.quickViewNavigator.register(...)`. `renderCard()` returns the ID of the card view to show.
3. **Design the card view.** The card view functions include `BasicCardView` and `PrimaryTextCardView`, built from components such as `cardBar`, `text` and `cardButton`. A footer button with `action: { type: 'QuickView', parameters: { view: QUICK_VIEW_REGISTRY_ID } }` opens the quick view. `onCardSelection` handles clicks on the card itself.
4. **Handle card sizes.** Views respond to the card size automatically, but you can return a separate, simpler view for **Medium** cards with `this.cardSize === 'Medium' ? MEDIUM_VIEW_REGISTRY_ID : CARD_VIEW_REGISTRY_ID`. Microsoft's medium view uses a single footer button.
5. **Build the quick view.** A quick view extends `BaseAdaptiveCardQuickView`. Its `data` getter feeds values into the `template` getter, which returns the Adaptive Card JSON (the samples use schema version 1.5). `onAction` receives `Submit` actions, and `quickViewNavigator.push()`, `pop()`, `replace()` and `close()` move between views.
6. **Test.** Run `heft start` with `initialPage` in `config/serve.json` set to a real SharePoint page, load the debug manifests and add the card from the toolbox. Save the page first: ACE interaction is disabled in Edit mode.

## How does an ACE load live data?

An ACE loads data in `onInit()` and writes it to state with `setState()`, which re-renders the card. Microsoft's card view tutorial reads a SharePoint list with `this.context.spHttpClient` and refetches in `onPropertyPaneFieldChanged` when the list ID changes.

| Item | Persisted? | Use it for |
|---|---|---|
| `properties` | Yes, with the card configuration | Settings editors choose: title, icon, list ID, filter |
| `state` | No, session only | Fetched items, current index, UI status |
| Cache (`getCacheSettings`, SPFx 1.14+) | Yes, for the configured time | Showing a card instantly before fresh data loads |

For Microsoft Graph data, an ACE uses the same building blocks as other SPFx components. `AdaptiveCardExtensionContext` extends `BaseComponentContext`, which provides `msGraphClientFactory`, `aadHttpClientFactory` and `spHttpClient`. Scopes go into `webApiPermissionRequests` in `config/package-solution.json`, and a Global Administrator approves Microsoft Graph requests under **API access** in the SharePoint admin center. Microsoft's MSGraphClientV3 page explains the client with a web part, mentions SPFx extensions, not ACEs, and requires SPFx 1.15.0 or later. The full pattern, including `$select` and throttling, is in [Call Microsoft Graph from SPFx](https://www.m365.fm/community/u/mirko-p/blog/call-microsoft-graph-from-spfx-web-part-live-data/).

My rule of thumb: the card view shows one number or one status, never a list. A card that says "3 approvals waiting" gets clicked. A card with six lines of truncated text gets scrolled past. Put the detail in the quick view.

## How do you deploy an ACE to the Viva Connections dashboard?

You package the solution, upload it to the tenant app catalog and add the card on the home site dashboard. Microsoft's ACE and Teams tutorial uses `heft build --production` and `heft package-solution --production`, then uploads the `.sppkg` from `./sharepoint/solution` and selects **Make this solution available to all sites in the organization**.

On the dashboard, an editor selects **Edit**, then **+ Add a card**, picks the custom card, sets label, icon and audience targeting with the pencil icon, previews on all devices and selects **Publish** or **Republish**. Editing requires operator or member permissions. Microsoft recommends limiting the dashboard to about 20 cards.

If the card should open a Teams app instead of a quick view, return an `ExternalLink` action with `isTeamsDeepLink: true` and a deep link in the format `https://teams.microsoft.com/l/entity/{appID}/{entityID}`.

## Where do custom dashboard cards usually fail?

- **Mobile.** The mobile experience shows the same ACEs as desktop. Test the quick view on a phone before publishing, especially long text and many buttons.
- **Silent auth failures.** If an external API token expires, the card shows stale or empty data. Show an explicit error state in the card view.
- **Too many API calls.** Every card on the dashboard loads at once. Use the cache settings and `$select` instead of fetching full objects.
- **No owner.** A card tied to an external system needs someone who notices when that API changes.

My recommendation: build one card for one daily task (approvals, ticket status, shift info), target it to the audience that needs it, and measure use before adding a second.

## Related

- [Adaptive Card Extensions](https://www.m365.fm/entity/adaptive-card-extensions/)
- [Viva Connections](https://www.m365.fm/entity/viva-connections/)
- [SharePoint Framework](https://www.m365.fm/entity/sharepoint-framework/)

## Sources

- [Build your first SharePoint Adaptive Card Extension (Microsoft Learn)](https://learn.microsoft.com/sharepoint/dev/spfx/viva/get-started/build-first-sharepoint-adaptive-card-extension)
- [Advanced Card View Functionality (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/viva/get-started/advanced-card-view-functionality)
- [Advanced Quick View Functionality (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/viva/get-started/advanced-quick-view-functionality)
- [Adaptive Card Extensions and Teams Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/viva/get-started/adaptive-card-extensions-and-teams)
- [Overview of Viva Connections Extensibility (Microsoft Learn)](https://learn.microsoft.com/sharepoint/dev/spfx/viva/overview-viva-connections)
- [Overview of the SharePoint app in Teams (Microsoft Learn)](https://learn.microsoft.com/en-us/viva/connections)
- [Edit the SharePoint app in Teams dashboard (Microsoft Learn)](https://learn.microsoft.com/en-us/SharePoint/homesites/create-dashboard)
- [Use the MSGraphClientV3 to connect to Microsoft Graph (Microsoft Learn)](https://learn.microsoft.com/sharepoint/dev/spfx/use-msgraph)
- [SharePoint Framework roadmap (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/roadmap)
- [SharePoint Framework v1.24.2 release notes (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/release-1.24.2)
- [BaseComponentContext class (Microsoft Learn)](https://learn.microsoft.com/en-us/javascript/api/sp-component-base/basecomponentcontext)
