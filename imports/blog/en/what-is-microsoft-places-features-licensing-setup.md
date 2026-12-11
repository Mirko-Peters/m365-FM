---
title: "What Is Microsoft Places? Features, Licensing and Setup"
summary: "Microsoft Places is the hybrid work app in Teams and Outlook for work plans, room and desk booking and office analytics. What's included and what costs extra."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [microsoft-places, teams, outlook, teams-shared-space, teams-rooms, teams-premium, hybrid-work, exchange-online]
video: HucrS2MAUHk
video_title: "Microsoft Places Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Microsoft Places is a workplace app inside Teams, Outlook and the web for coordinating office days, booking rooms and desks, and measuring space use."
  - "Work plans, room and desk pool booking, desk assignment, Places finder and the Places management portal come with Microsoft 365, Office 365 and Teams base licenses."
  - "Since April 1, 2026, individual desk booking, auto-release and occupancy reports are licensed per space, not per user with Teams Premium."
  - "One paid Teams Shared Space license entitles you to three free single-space licenses, so a desk costs about $2 per month at Microsoft's listed price."
  - "Most Places features only work after you build the directory of buildings, floors, rooms and desks."
  - "Automatic work location detection is off by default and can't be used to monitor attendance."
faq:
  - q: "Is Microsoft Places free?"
    a: "The core features are included in common Microsoft 365, Office 365 and Teams licenses. Desk booking, auto-release and occupancy reports need a space license. Quick book, which recommends and adds rooms to meetings, moved from Teams Premium to a Microsoft Copilot license on April 1, 2026."
  - q: "Do I still need Teams Premium for Microsoft Places?"
    a: "Not for the features that moved to per-space licensing. Since April 1, 2026, desk booking, auto-release and occupancy reports are licensed through Teams Shared Space or Teams Rooms licenses. Customers who bought Teams Premium before that date keep these features until renewal."
  - q: "Can I book a desk without a Shared Space license?"
    a: "Individual desk booking requires a space license on the desk. Users with a Teams Premium license acquired before April 1, 2026 can still book and check in to desks without one, until renewal. Booking from a desk pool needs no extra license."
  - q: "Does Microsoft Places work with existing room mailboxes?"
    a: "Yes. If your rooms already have Exchange resource accounts, the Initialize-Places cmdlet builds the Places hierarchy from them. Microsoft recommends one room list per building, named exactly like the building, and each room must be linked to its floor and building to appear in Places finder."
  - q: "Does Microsoft Places work on mobile?"
    a: "Yes, with limits. Microsoft says Places runs on desktop and mobile as an app inside Outlook, Teams and the Microsoft 365 app. Some features are desktop-only: Places finder is documented for Outlook on Windows and the web and for Teams on Windows, macOS and the web, and workplace check-in and automatic work location update need the Teams desktop app on Windows or macOS."
---

Microsoft Places is a workplace app built into Microsoft Teams and Outlook that helps hybrid teams plan office days, book rooms and desks, and see how office space is actually used. Most features come with standard Microsoft 365 and Teams licenses. Individual desk booking, auto-release and occupancy reports cost extra, licensed per space since April 2026.

## What does Microsoft Places do?

Places connects people's calendars with the physical office. Users say when they plan to be in, see which colleagues are in the building, and book the right room or desk.

The main building blocks:

- **Work plans and workplace presence.** Users set recurring work plans in Outlook or Teams settings, or one-off plans in the calendar. Colleagues see work locations on profile cards and in chats.
- **Places finder.** Book rooms and desks with photos, floor plans, A/V equipment and accessibility details.
- **Places explorer.** One view of the people, spaces and experiences at a workplace location.
- **Check-in and auto-release.** A booked desk or room that nobody claims is released so others can use it.
- **In-person events.** Organizers ask invitees to attend in person, and invitees answer in person or online.
- **Analytics.** Planned versus actual occupancy for buildings, rooms and desk pools.
- **Copilot room booking.** With a Microsoft Copilot license, Copilot recommends rooms and rebooks them when meetings change.

## Where do users find Microsoft Places?

Places runs as an app inside Microsoft Teams, Outlook and the Microsoft 365 app, and on the web at aka.ms/places. It is available on desktop and mobile, though Places finder works only on desktop and the web, and automatic check-in needs the Teams desktop app on Windows or macOS. Admins can preinstall and pin it with Teams app setup policies.

Places finder, the booking view, is available in classic and new Outlook on Windows, in Outlook on the web, and in Teams on Windows, macOS and the web. Analytics are only visible to users an admin adds to a mail-enabled security group with `Set-PlacesSettings`.

## Is Microsoft Places included in Microsoft 365?

Yes, the core of Places is included. Microsoft Learn lists Microsoft 365 Business Basic, Standard and Premium, Microsoft 365 or Office 365 E1, E3 and E5, Education A1, A3 and A5, frontline F1 and F3, and Teams Enterprise, Essentials and standalone.

The paid features need a space license, assigned to the room or desk instead of a person. There are three types: **Microsoft Teams Rooms (MTR)** for meeting rooms, **Microsoft Teams Shared Space (MTSS)**, formerly Shared Device, and **Teams Shared Space – Single Space (MTSS-SS)**, a free add-on that comes three per paid MTSS license.

| Feature | Included in base license | Extra license needed |
|---|---|---|
| Work plans, presence, in-person events | Yes | No |
| Room and desk pool booking, desk assignment | Yes | No |
| Places finder and Places explorer | Yes | No |
| Check-in to a building (workplace presence) | Yes | No |
| Analytics (except occupancy reports) | Yes, after enablement | No |
| Occupancy reports for rooms | No | MTR, MTSS or MTSS-SS |
| Auto-release for rooms | No | MTR, MTSS or MTSS-SS |
| Individual desk booking, auto-release, occupancy | No | MTSS or MTSS-SS |
| Auto-release for desk pools | No | Space license |
| Copilot room booking and Quick book | No | Microsoft Copilot license |

Buildings, floors and assigned desks need no license.

## How much does Microsoft Places cost?

The core features cost nothing extra. Microsoft's purchase guide lists the paid Teams Shared Space license at **$8 per desk per month**, and each one entitles you to three single-space licenses at $0. That brings the effective rate to **about $2 per desk per month**, before taxes and regional differences.

How you get the free licenses depends on your agreement. With a Microsoft Customer Agreement (MCA), you buy both in the Microsoft 365 admin center under **Marketplace**, and you must order the single-space licenses yourself. With an Enterprise Agreement, you reserve the paid licenses and request the single-space licenses in the Volume Licensing Center.

Microsoft's pages differ on where single-space licenses may go. The license overview allows BYOD rooms and individual desks, while the purchase guide says desks only. Using an MTSS license for a common area phone costs you the three free single-space licenses.

My rule of thumb: license only the desks you want people to reserve individually. Open-plan areas work well as desk pools, which need no extra license for booking. Auto-release on a pool needs a space license.

## What do you need to set up Microsoft Places?

You need a Places admin role, PowerShell 7 and a complete building directory. Microsoft Learn states that most Places features depend on a fully established hierarchy of buildings, floors, rooms, workspaces and desks.

1. **Roles.** The admin needs the Exchange management roles *TenantPlacesManagement* and *MailRecipient*. Built-in Places Administrator, Places Building Administrator and Places Desk Administrator roles allow delegation.
2. **PowerShell.** Places requires PowerShell 7.4.0 or later with the Exchange Online, Microsoft Teams and *MicrosoftPlaces* modules. Windows PowerShell is not supported.
3. **Directory.** If rooms already have Exchange resource accounts, `Initialize-Places` builds the hierarchy from them. Fix broken room mailboxes first; see [room mailbox shows free but declines bookings](https://www.m365.fm/community/u/mirko-p/blog/room-mailbox-shows-free-but-declines-bookings/).
4. **Optional extras.** Floor maps, desk peripherals for auto check-in, Wi-Fi mapping, and badge data for building analytics.

Microsoft recommends PowerShell for initial deployments at scale and for automation. After that, the Places management portal lets building and floor admins update desks, reassign them or take one offline without scripts.

Start with one pilot building. A half-finished directory makes Places look broken.

## How do check-in and auto-release work?

When auto-release is enabled, a reservation that nobody checks in to is released and becomes bookable again. The default policy is 10 minutes, and you can set a longer window.

Users check in to a desk by plugging their laptop into a desk peripheral linked to it, or by confirming a reminder email before release. Changes made in the Places management portal can take up to 48 hours to apply, so plan changes at least two days ahead. For room hardware, see [Teams Rooms and meeting room hardware](https://www.m365.fm/community/u/mirko-p/blog/teams-rooms-and-meeting-room-hardware-what-you-need/).

## Does Microsoft Places track employees?

No. Automatic work location update is off by default, and Microsoft states it is not a tracking tool and can't be used to monitor attendance. Admins get no monitoring views or historical location data.

When enabled, Teams detects the office through corporate Wi-Fi or a desk peripheral such as a monitor. It needs the Teams desktop app on Windows or macOS and the user's consent to the operating system's location API. For Wi-Fi, admins choose *Inform* mode (shared unless the user opts out) or *Ask* mode (not shared unless the user opts in). Wi-Fi detection is still in preview and doesn't work over Ethernet, including through a dock.

My recommendation: start in Ask mode and tell employees and works councils exactly which signals you use.

## Related

- [Microsoft Places](https://www.m365.fm/entity/microsoft-places/)
- [Teams Rooms](https://www.m365.fm/entity/teams-rooms/)
- [Hybrid work](https://www.m365.fm/entity/hybrid-work/)

## Sources

- [What is Microsoft Places? (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/what-is-places/what-is-places)
- [Places license requirements (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/what-is-places/license-requirements)
- [Buy and set up Teams Shared Space licenses for desks (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks)
- [Set up your account as a Places admin (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/what-is-places/set-up-your-account-places-admin)
- [Planning your Places end user experience (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/what-is-places/plan-places)
- [Add the Places app to Outlook and Teams (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/add-places-app-outlook-teams)
- [Enable work plans (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/configuring-places/enable-work-plans)
- [Enable check-in and autorelease for desks (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/room-desk-booking/enable-checkin-desks)
- [Enable Places analytics (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/enable-places-analytics/enable-places-analytics)
- [Places Admin Portal (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/day-to-day-admin/administration-portal)
- [Microsoft Places FAQ (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/places/frequently-asked-questions)
