---
title: "What Is RPA? Robotic Process Automation Explained"
summary: "What is RPA? Robotic process automation is software that clicks and types through apps like a person, for repetitive, rule-based work with structured data."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [rpa, power-automate, desktop-flow, unattended-desktop-flow, power-automate-process-license, cloud-flows]
video: 9TlLljzJ9lU
video_title: "What is RPA? Robotic Process Automation Explained for Beginners"
video_date: 2026-12-04
keypoints:
  - "Robotic process automation (RPA) is software that repeats a person's clicks and keystrokes in existing applications, without changing those applications."
  - "RPA is not artificial intelligence: a bot follows the steps it was given and can't make judgment calls or learn from its mistakes."
  - "RPA fits work that is frequent, rule-based and built on structured data. Free text, scans, handwriting and many exceptions break it."
  - "In Microsoft 365, RPA is called desktop flows in Power Automate. They automate web, desktop and legacy apps, Excel files and folders."
  - "Attended desktop flows with sharing and cloud flows need Power Automate Premium. Unattended runs need a Process license, and parallel runs on one machine need more Process licenses."
  - "Unattended desktop flows need a machine with all users signed out. A locked Windows 10 or 11 session also blocks the run."
faq:
  - q: "Is RPA the same as a macro?"
    a: "It is close. A macro usually works inside one application, while an RPA bot drives several applications in a row, for example reading an email, copying values into Excel and typing them into a finance system. Both repeat fixed steps and neither understands what it is doing."
  - q: "Can RPA read scanned invoices or PDFs?"
    a: "Not on its own. A bot needs data in a predictable place, such as a field or a cell. For invoices, Microsoft's RPA learning path adds AI Builder to process the invoice forms first, and the bot then types the clean data into the target system."
  - q: "Do I need to code to build an RPA bot?"
    a: "No. In Power Automate for desktop you build a flow from prebuilt drag-and-drop actions or record the task once. Variables, conditions and error handling become important as soon as the process has exceptions, so plan time to learn them."
  - q: "Is Power Automate for desktop included in Windows?"
    a: "Windows 11 users can try desktop flows in attended mode for personal productivity in the default environment. They can't share those flows, can't use other environments and don't get cloud flows. Windows 10 and Windows Server 2016 users can download it and have usage rights for it."
  - q: "Will AI agents replace RPA?"
    a: "They cover different parts of the work. Agents add judgment where rules run out, while RPA is still the cheapest way to type into a system that has no API. In practice, an agent or cloud flow decides and a desktop flow executes the fixed part."
---

RPA (robotic process automation) is software that does the clicking and typing a person would do: it opens applications, reads values from the screen and enters them into other systems, in the same order every time. The "robot" is a script, not hardware. RPA works best for repetitive, rule-based tasks with structured data.

## What is RPA in simple terms?

RPA is a software bot that copies a human routine across your existing applications. It uses the user interface, so nothing behind those systems has to change.

A typical example: a colleague opens an email, reads an amount, types it into a spreadsheet and then types it again into an accounting system. A bot does the same steps all day. The bot comes in through the front door instead of rewiring the building. Many core systems were never built to talk to each other, and a person ends up as the wire between them.

## How does RPA work?

A bot follows a recorded or designed sequence of actions, finds elements on the screen and moves data from one system to another.

You teach a bot in one of two ways. You record yourself doing the task once, or you build the sequence from drag-and-drop actions. Microsoft Learn describes both options for desktop flows in Power Automate. Recording is faster to start but captures every misclick, so a designed flow is usually easier to maintain.

To find things on the screen, Power Automate desktop flows interact with "application UI elements, images, or coordinates". In practice, they get less sturdy in that order. A named UI element survives a redesign much better than a picture of a button, and a fixed screen position breaks with almost any change.

## RPA vs AI: what is the difference?

RPA follows rules; AI learns patterns. A bot repeats the steps a person wrote down and can't recognize a case nobody taught it. AI models learn from examples, so they handle variation that stops a bot.

| | RPA bot | AI model or agent |
|---|---|---|
| How it works | Fixed steps on the user interface | Learns patterns from data |
| Input it needs | Structured data in predictable places | Can read free text, images, documents |
| Handles exceptions | No, it stops | Partly, with judgment |
| Result | Same every run | Can vary between runs |
| Best use | High-volume, stable, rule-based tasks | Classification, extraction, decisions |

They work well together: Microsoft's RPA learning path includes a module that uses AI Builder to process invoice forms inside an automated invoice process. For a closer look at where rule-based automation ends and agents begin, see [AI agents vs automation](https://www.m365.fm/community/u/mirko-p/blog/ai-agents-vs-automation-difference/).

## What is the difference between attended and unattended RPA?

An attended bot runs on a user's machine while that user works and starts the bot on demand. An unattended bot runs on its own, on a schedule or trigger, with nobody signed in.

In Power Automate, unattended desktop flows start from a cloud flow. Microsoft Learn sets clear conditions: the machine must have all users signed out, Windows 10 and 11 devices can't run unattended flows if any user session is active "(even a locked one)", the screen stays locked during the run, and unattended desktop flows can't run with elevated privileges. The account in the desktop flow connection needs permission to open a remote desktop session on the machine.

My rule of thumb: start attended. A bot you can watch shows you every weak selector and missing exception before you hand it a 2 a.m. schedule.

## Which tasks are good for RPA?

Good RPA tasks happen often, follow the same rules every time, use clean structured data and need no judgment. If the task changes depending on the customer or the wording of an email, a bot is the wrong tool.

Typical candidates:

- **Invoice entry:** reading an amount and a reference number and typing both into a finance system.
- **Onboarding and offboarding:** creating accounts, adding groups, requesting hardware, in nearly the same order for every hire.
- **Reporting:** collecting numbers from several sources into one file, while a person keeps the interpretation.

A quick test: write the steps down as if you were explaining them to a new colleague. If you keep writing "it depends", you have found the part that will break the bot.

## What are the benefits of RPA?

The main benefit of RPA is that it automates work in systems you can't or won't change. Because a bot uses the same screens as a person, it needs no API and no integration project.

- **No changes to existing systems:** the bot works through the user interface, so old applications stay as they are.
- **Same result every run:** a bot follows the same steps in the same order, without typos from tired hands.
- **Runs without a person:** unattended bots work on a schedule or trigger, for example overnight.
- **Low entry barrier:** in Power Automate for desktop you record a task or build it from drag-and-drop actions instead of writing code.

## Where does RPA break?

RPA breaks when the work stops looking the same. Four limits cause most failures:

1. **Unstructured data:** scans, PDFs with moving totals, free text and handwriting give the bot nothing to grab.
2. **Exceptions:** a bot handles the standard path only. When a case doesn't fit, it stops, often silently.
3. **Brittleness:** a moved button, a renamed field or an extra login step breaks a bot that ran fine for months.
4. **Scale:** each new bot needs an owner, monitoring and access control.

Most failed projects are process and ownership problems, not software problems. My recommendation: before you automate a process, ask whether it should exist at all, name one owner per bot, define who handles the cases the bot rejects, and track which account each bot signs in with.

## What is RPA in Microsoft 365 and Power Automate?

In Microsoft 365, RPA is called desktop flows in Power Automate. Microsoft Learn says desktop flows can automate "legacy applications, such as terminal emulators, modern web and desktop applications, Excel files, and folders."

Cloud flows connect services through connectors, while desktop flows drive the screen of a Windows machine. A common design uses both: a cloud flow receives a form, checks it and hands the record to a desktop flow that types it into an old system without a connector. The [Power Automate beginner's guide](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) covers the cloud side, and the [desktop flow](https://www.m365.fm/entity/desktop-flow/) entry the RPA side.

Licensing decides how far you can scale:

| Need | License per Microsoft Learn |
|---|---|
| Try attended desktop flows for personal productivity | Windows 11, default environment only |
| Attended RPA with sharing and cloud flows | Power Automate Premium (one attended bot) |
| Unattended RPA on your own machine | Power Automate Process (one unattended bot per license) |
| Unattended RPA on Microsoft-hosted Azure machines | Hosted Process license |

Office 365 licenses don't include attended or unattended RPA. A Process license allocated to a machine "can run one desktop flow at a time". Microsoft advises adding more Process licenses if you need concurrent runs on the machine.

## Sources

- [Introduction to desktop flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction)
- [Run unattended desktop flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows)
- [Prerequisites and limitations for Power Automate for desktop (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements)
- [Introduction to Power Automate hosted RPA (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/hosted-rpa-overview)
- [Types of Power Automate licenses (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types)
- [Power Automate licensing FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs)
- [Automate processes with Robotic Process Automation and Power Automate for desktop, learning path (Microsoft Learn)](https://learn.microsoft.com/en-us/training/paths/work-automation-flow/)
