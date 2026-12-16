---
title: "Power Automate Desktop Free vs Paid: What Each License Covers"
summary: "Power Automate Desktop is free for local, attended desktop flows on Windows. Cloud triggers, sharing and unattended runs need Premium or Process licenses."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [power-automate-desktop, desktop-flow, unattended-desktop-flow, power-automate-process-license, rpa]
video: ShKxj30yMXY
video_title: "Power Automate Desktop: The Free Robot on Your PC"
video_date: 2026-12-06
keypoints:
  - "Power Automate for desktop is free to author desktop flows and run them locally in attended mode, with a Microsoft account or a work or school account."
  - "Free use has no connectivity with cloud flows, no sharing and no centralized management. Those features need an Organization premium account."
  - "Microsoft Learn lists Office 365 licenses with No for attended RPA and No for unattended RPA. They cover cloud flows with standard connectors."
  - "Power Automate Premium includes one attended bot on a registered machine, but no unattended RPA."
  - "Power Automate Process is a capacity license: allocated to a machine, it becomes an unattended bot that runs one desktop flow at a time."
  - "Hosted Process is a superset of Process and adds a Microsoft-hosted machine, so you run RPA without your own infrastructure."
  - "Windows 10 Home and Windows 11 Home can author and run desktop flows locally, but can't run them from the cloud."
faq:
  - q: "Can I use Power Automate for desktop with a personal Microsoft account?"
    a: "Yes. With a Microsoft account, Learn says desktop flows are stored in your OneDrive Personal account, and you get the recorder, the designer and the prebuilt actions. You can't connect those flows to cloud flows, share them or manage them centrally."
  - q: "Do I need a Process license for every desktop flow?"
    a: "No. Microsoft's licensing FAQ says one Process license per machine, and several cloud flows can queue their desktop flows on that machine one after another. You add more Process licenses only when runs must execute in parallel on the machine."
  - q: "Can I try unattended RPA before buying?"
    a: "Yes, but there are two different trials. The Power Automate Trial user license is valid for 90 days, and free users in an organization start it with Start trial in Power Automate for desktop or the portal. It covers premium features, not an unattended bot. For unattended runs, a global admin can start a free 30-day trial of the Process license in the Microsoft 365 admin center under Billing > Purchase services."
  - q: "Does the free version run on Windows Server?"
    a: "Learn lists Windows Server 2016, 2019, 2022 and 2025 as supported devices for Power Automate for desktop. The licensing FAQ says Windows 10 and Windows Server 2016 users have usage rights but must download the app from the download center. ARM devices aren't supported."
  - q: "Is pay-as-you-go an option for desktop flows?"
    a: "Learn says desktop flow users in a pay-as-you-go-enabled environment get most of the premium RPA features, but only within that environment. The licensing FAQ adds that Process licenses can't currently be used in a pay-as-you-go environment."
---

Yes, Power Automate Desktop is free. Anyone with a Microsoft account or a work or school account can build desktop flows and run them locally in attended mode on their own Windows PC. You pay once the robot has to start from a cloud flow, be shared, use premium connectors or run unattended. Attended cloud-triggered runs need Power Automate Premium; unattended runs also need a Process or Hosted Process license.

## What is Power Automate Desktop?

Power Automate for desktop is the Windows app for desktop flows, Microsoft's robotic process automation (RPA). It clicks and types like a person, so it suits apps with no API and no connector.

Microsoft Learn says desktop flows automate "legacy applications, such as terminal emulators, modern web and desktop applications, Excel files, and folders." You build a flow from 400+ prebuilt actions in a drag-and-drop designer or with the recorder. If RPA itself is new to you, read [what RPA is and where it breaks](https://www.m365.fm/community/u/mirko-p/blog/what-is-rpa-robotic-process-automation/) first.

## Is Power Automate Desktop free?

Yes, for authoring and local attended runs. Microsoft Learn lists the recorder, designer, prebuilt actions, browser automation and exception handling for every account type, including a personal Microsoft account.

Accounts differ in where flows live and what they connect to:

| Capability | Microsoft account | Work or school account (free) | Organization premium account |
|---|---|---|---|
| Storage of desktop flows | OneDrive Personal | Dataverse of the default environment | Dataverse across environments |
| Recorder, designer, 400+ actions | Yes | Yes | Yes |
| Run locally, attended | Yes | Yes | Yes |
| Trigger or schedule from cloud flows | No | No | Yes |
| Sharing with co-owners or run-only users | No | No | Yes |
| Centralized management and run logs | No | No | Yes |
| Premium and custom connectors, AI Builder | No | No | Yes |
| Unattended RPA | No | No | With Process or Hosted Process |

In short, the free version stops at your desk. You start the flow, you watch it run, and nobody else can use it.

One catch for work or school accounts: Learn says only users with a Dataverse database in their default environment can create desktop flows. Otherwise, they're prompted to create one.

## Does Microsoft 365 include Power Automate Desktop?

No, Microsoft 365 and Office 365 licenses don't include RPA. In Microsoft's licensing FAQ, the Office 365 column says No for attended RPA and No for unattended RPA.

A Microsoft 365 E3 user can still run Power Automate for desktop locally under the free use rights. The same FAQ table lists attended RPA under the Windows column as "Default environment only." Once a cloud flow must start the desktop flow, that user needs Premium.

## Which paid license do you need for desktop flows?

You need Power Automate Premium for attended RPA with cloud integration, and a Process or Hosted Process license for unattended RPA. Learn recommends Premium for all users.

| License | Type | Attended RPA | Unattended RPA | Machine |
|---|---|---|---|---|
| Free use rights | User | Local only, default environment | No | Your PC |
| Power Automate Premium | Per user | One attended bot | No | Your registered workstation |
| Power Automate Process | Capacity, per machine | No | One unattended bot | Your own machine or VM |
| Hosted Process | Capacity | No | One unattended bot, plus one hosted bot | Microsoft-hosted machine or machine group |

Premium lets a user "register their workstation, to create unlimited desktop flows, and to execute their desktop flows in attended mode on their registered machine," according to Learn. The licensing FAQ says Process replaces the per flow plan and the unattended RPA add-on, which were removed from the price list on February 1, 2024. Premium includes all the benefits of the older per user with attended RPA plan.

For current prices, check Microsoft's Power Automate pricing page.

### How many flows can one Process license run?

A Process license allocated to a machine is an unattended bot that runs one desktop flow at a time. Several cloud flows can queue desktop flows on that machine, so one license can serve a nightly batch.

For parallel runs, buy one Process license per concurrent run. Allocating Process capacity still requires that a Premium user registered the machine. My rule of thumb: size Process licenses by concurrent runs, not flows.

### When is Hosted Process worth it?

Hosted Process is a superset of Process that adds Microsoft-hosted machine capacity. The licensing FAQ describes this as "enabling RPA with zero infrastructure." Choose it if you don't want to patch, secure and monitor your own VMs.

## What does unattended mode require on the machine?

Unattended desktop flows need a machine with all users signed out. Learn states that "Windows 10 and Windows 11 devices can't run unattended desktop flows if any active Windows user sessions are present (even a locked one)."

More rules from Microsoft Learn:

- Unattended desktop flows can't run with elevated privileges.
- Power Automate creates its own remote desktop (RDP) session, and the screen stays locked during the run.
- The connection account must be allowed to create a remote desktop session, which usually means membership in the Remote Desktop Users group.
- The RDP session's default resolution can differ from the one you built against, so set the screen resolution for unattended mode explicitly.

Windows Home editions can author flows and run them locally attended, but Learn lists cloud runtime, attended or unattended, as not supported on Home. For credentials and connection errors, see [securing unattended desktop flows](https://www.m365.fm/community/u/mirko-p/blog/secure-unattended-power-automate-desktop-credentials-and-fix-errors/).

## How do cloud flows start a desktop flow?

A cloud flow starts a desktop flow with the action "Run a flow built with Power Automate for desktop". In that action you choose attended or unattended mode. This is why Premium matters. Without it, the robot runs only when you press start.

Input variables send data in; output variables return results. Learn documents two limits: up to 70 desktop flow runs per minute for every connection, and an input size limit of 2 MB (1 MB for China regions). Pass file paths or IDs. The cloud side is covered in [what Power Automate is](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-automate/).

## Free or paid: which one should you start with?

Start free for a personal task you can watch, such as copying website data into Excel or tidying folders. Buy Premium once a flow must start on a trigger, be shared or use premium connectors. Buy Process only for work that must run without anyone signed in.

My recommendation: build and harden the flow in free attended mode first. Watching it run exposes weak selectors and missing waits before you pay for an unattended bot that fails at 2 a.m. More on the product at the [Power Automate Desktop entity page](https://www.m365.fm/entity/power-automate-desktop/).

## Sources

- [Power Automate for desktop: prerequisites and limitations, sign-in account comparison (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements)
- [Introduction to desktop flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction)
- [Power Automate license types (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types)
- [Power Automate licensing FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs)
- [Premium RPA features (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/premium-features)
- [Run unattended desktop flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows)
- [Trigger desktop flows from cloud flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/trigger-desktop-flows)
