---
title: "Shadow IT Discovery in Microsoft 365: Step-by-Step Guide"
summary: "Shadow IT discovery in Microsoft 365 runs through Cloud Discovery: connect Defender for Endpoint or firewall logs, check app risk and usage, then decide."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [shadow-it, cloud-discovery, microsoft-defender-for-cloud-apps, microsoft-defender-for-endpoint, admin-consent, shadow-ai]
video: eAHSZQ7XuIU
video_title: "Modern Work: The Infrastructure Illusion. What Your People Actually Do"
video_date: 2026-12-05
keypoints:
  - "Cloud Discovery in Microsoft Defender for Cloud Apps finds shadow IT by matching traffic data against a catalog of more than 31,000 cloud apps."
  - "The Defender for Endpoint integration is one toggle under Settings > Endpoints > General > Advanced features, and data can take up to two hours to appear."
  - "A snapshot report accepts up to 20 log files at once, no single file over 1 GB, and events no older than 90 days."
  - "Tagging an app as Unsanctioned blocks it only when an enforcement path exists, such as Defender for Endpoint with Enforce app access turned on."
  - "Blocking an app through Defender for Endpoint can take up to three hours after you tag it as Unsanctioned."
  - "OAuth apps need a separate review in Microsoft Entra enterprise apps or app governance, because their access rests on granted permissions."
faq:
  - q: "Can I discover shadow IT without Microsoft 365 E5?"
    a: "Yes, with limits. Cloud App Discovery is included in Microsoft Entra ID P1, EMS E3 and Microsoft 365 E3. It uses manual or automatic log upload and includes the app catalog and risk assessment. The native Defender for Endpoint integration needs a Defender for Cloud Apps license."
  - q: "Can shadow IT discovery show which employee uses an app?"
    a: "Yes. Open the app under Discovered apps, go to the Usage tab and select Total active users. If privacy rules require it, you can anonymize usernames under Settings > Cloud Apps > Cloud Discovery > Anonymization. Resolving a name then requires a justification and is audited. Involve your privacy team before you start."
  - q: "Does Cloud Discovery find shadow AI tools?"
    a: "Yes, if the tool is in the cloud app catalog. Microsoft recommends filtering the catalog by the app category Generative AI, reviewing risk score and usage, and then tagging each app. Apps missing from the catalog aren't discovered by default, but you can add them as custom apps."
  - q: "How often is Cloud Discovery data updated?"
    a: "Microsoft analyzes and updates discovery data four times a day. After you turn on the Defender for Endpoint integration, allow up to two hours for the first data. Uploaded logs also need processing time before the report appears."
  - q: "How do I get alerts about new shadow IT apps?"
    a: "In the Defender portal, go to Cloud Apps > Policies > Policy management, open the Shadow IT tab and create an app discovery policy. You can set daily thresholds such as number of users or uploaded data, send an email alert and apply a tag automatically. I would start with alerts only and leave automatic tagging off."
---

Shadow IT discovery is the process of finding cloud apps that people use at work without IT approval. In Microsoft 365, you do this with Cloud Discovery in Microsoft Defender for Cloud Apps: connect Defender for Endpoint or upload firewall and proxy logs, then review the discovered apps by risk and usage. Check OAuth apps separately in Microsoft Entra. Before you block anything, ask users what the app does for them.

## Which license and data source do you need for shadow IT discovery?

You need a license that includes discovery, such as Defender for Cloud Apps or Microsoft Entra ID P1, and at least one source of traffic data.

| Your situation | Discovery route | Good to know |
|---|---|---|
| Defender for Cloud Apps plus Defender for Endpoint Plan 2 or Defender for Business | Native endpoint integration | Covers onboarded Windows 10, Windows 11 and macOS devices, including outside the corporate network |
| Defender for Cloud Apps, many devices not onboarded | Log collector, API or a supported secure web gateway | Continuous reports from firewalls and proxies |
| Microsoft Entra ID P1, EMS E3 or Microsoft 365 E3 only | Cloud App Discovery | Subset with manual and automatic log upload, no native endpoint integration |
| One-off check | Snapshot report | Manual log upload for a fixed period |

For the full product scope, see [What Is Microsoft Defender for Cloud Apps](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-defender-for-cloud-apps/).

## How do you turn on Cloud Discovery with Defender for Endpoint?

Turn it on in the Defender portal:

1. Go to **Settings > Endpoints > General > Advanced features**.
2. Switch **Microsoft Defender for Cloud Apps** to **On**.
3. Select **Save preferences**.
4. Wait up to two hours, then open **Cloud Apps > Cloud discovery**.

macOS devices also need network protection turned on, and UDP traffic isn't covered on macOS. This route also misses private devices that you don't manage.

## How do you discover shadow IT from firewall logs?

Upload logs once for a snapshot report, or automate uploads with a log collector for continuous reports.

**Snapshot:** Go to **Cloud Apps > Cloud discovery**, then **Actions > Create Cloud Discovery snapshot report**. Choose your firewall or proxy as the source, compare your log with the sample and upload it. You can add up to 20 files at once. Each file can be up to 1 GB, and events can't be more than 90 days old.

**Log collector:** This is a container that receives logs over Syslog or FTP. It needs 2 CPU cores, 4 GB of RAM and 250 GB of disk space.

With Microsoft Entra Internet Access, [Global Secure Access](https://www.m365.fm/community/u/mirko-p/blog/what-is-global-secure-access-microsoft-entra/) discovers apps from its own traffic. See **Global Secure Access > Applications > Insights & Analytics** in the Entra admin center. For third-party firewalls, use Defender for Cloud Apps.

## How do you evaluate discovered shadow IT apps?

Evaluate each app by risk and usage together. The risk score rates the app and its vendor, while usage hints at how much your business depends on it.

1. Open **Cloud Apps > Cloud discovery > Discovered apps**.
2. Use **Advanced filters**. Microsoft's example is all apps with a risk score lower than 8.
3. Select an app and read the **Info** tab for security and compliance details. The catalog rates apps on more than 90 risk factors.
4. Open the **Usage** tab for active users and traffic, then select **Total active users** for details.

If all users sit in one department, there may be a business need. If the app is risky, Microsoft advises discussing an alternative before blocking it.

I recommend sorting by category first. I read five file-sharing services in one company as one unsolved external sharing problem.

## How do you find risky OAuth apps in Microsoft 365?

Review enterprise apps in Microsoft Entra, because an OAuth app reaches Microsoft 365 data through the permissions it was granted.

Go to **Entra ID > Enterprise apps > All applications**, select an app and open **Permissions**. The **Admin consent** tab shows permissions for the whole organization. The **User consent** tab shows grants by individual users, which you can revoke only through Microsoft Graph or PowerShell. Revoking a permission doesn't stop a user from consenting again, so review your user consent settings too.

With a Defender for Cloud Apps license, app governance adds insights, policies and alerts for OAuth apps registered in Entra ID, Google and Salesforce. Turn it on under **Settings > Cloud Apps > App governance**. It can take up to 10 hours to appear, and it isn't offered in every billing region.

## What does shadow IT discovery miss?

Cloud Discovery identifies cloud apps from traffic. It doesn't show business processes that run inside approved tools.

A price list sent back and forth by email, or a tracking spreadsheet that replaced the official system, runs in sanctioned apps. In my view, discovery won't flag either as shadow IT. To find them, ask a team to show you its last three real cases.

For apps and flows built in Power Platform, use **Manage > Inventory** in the Power Platform admin center. See [Power Platform shadow IT governance](https://www.m365.fm/community/u/mirko-p/blog/power-platform-shadow-it-governance/).

## Should you block shadow IT apps right away?

No, unless the app is clearly dangerous. First ask why people use it. In my view, a block without an alternative tends to push the work to another tool.

I ask four questions about each app that matters:

- Which task does it solve, and how often?
- Which data goes into it?
- What was too slow or missing in the approved tool?
- Who outside the company depends on it?

Then choose a response (my rule of thumb, not Microsoft's):

| Finding | Response |
|---|---|
| Real need, acceptable risk | Tag as **Sanctioned**, assign an owner, set up single sign-on if the app is in the Microsoft Entra gallery |
| Real need, high risk | Tag as **Monitored**, offer an approved alternative, set an end date |
| No need, or unacceptable risk | Tag as **Unsanctioned** and block |

With the Defender for Endpoint integration, the **Monitored** tag shows users a warning that they can bypass, with a link that you define.

## How do you block an unsanctioned app in Microsoft 365?

Tag the app as **Unsanctioned** and make sure something enforces it. With Defender for Endpoint, you need two settings:

1. **Settings > Cloud Apps > Cloud Discovery > Microsoft Defender for Endpoint > Enforce app access**
2. **Settings > Endpoints > General > Advanced features > Custom network indicators**

Devices also need Microsoft Defender Antivirus with real-time protection, cloud-delivered protection and network protection in block mode. A block can take up to three hours to reach the device.

Once enforcement is on, an Unsanctioned tag affects all devices unless you select a scoped profile that includes or excludes device groups. Device groups don't appear with a Defender for Business license.

Without Defender for Endpoint or an integrated gateway, use **Actions > Generate block script** on the Cloud discovery page and import the file into your firewall.

## Sources

- [Tutorial: Discover and manage shadow IT (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/tutorial-shadow-it)
- [Set up cloud discovery (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/set-up-cloud-discovery)
- [Defender for Endpoint integration (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/mde-integration)
- [Create snapshot cloud discovery reports (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/create-snapshot-cloud-discovery-reports)
- [Configure automatic log upload (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/discovery-docker)
- [Defender for Cloud Apps vs Cloud App Discovery (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/editions-cloud-app-security-aad)
- [Govern discovered apps with Defender for Endpoint (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/mde-govern)
- [Govern discovered apps and block scripts (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/governance-discovery)
- [Create cloud discovery policies (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/cloud-discovery-policies)
- [Cloud discovery data anonymization (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/cloud-discovery-anonymizer)
- [Turn on app governance (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/app-governance-get-started)
- [App governance overview (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/app-governance-manage-app-governance)
- [Review permissions granted to enterprise applications (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions)
- [Global Secure Access and Defender for Cloud Apps coexistence (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/reference-microsoft-defender-cloud-apps-coexistence)
- [Discover applications and shadow IT with Global Secure Access (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/tutorial-internet-access-application-discovery)
- [Discover AI apps (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-data-leak-shadow-ai-step1)
- [Power Platform inventory (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/power-platform-inventory)
