---
title: "Teams Phone Migration: PBX Move Plan and 5 Mistakes to Avoid"
summary: "Teams Phone migration from a PBX in six phases: discovery, connectivity model, number porting, emergency calling, pilot and cutover, plus 5 mistakes."
status: approved
publish: true
author: mirko-p
date: 2026-12-21
render: v2
topics: [teams-phone, teams-calling-plans, operator-connect, direct-routing, teams-call-queues, teams-admin-center]
video: i8z0nzM08oM
video_title: "Microsoft Teams Phone Migration: 5 Mistakes to Avoid"
video_date: 2026-12-05
keypoints:
  - "Users need a Teams Phone license plus a PSTN connectivity option before they can make or receive calls to the public phone network."
  - "Teams Phone connects to the PSTN through Calling Plans, Operator Connect, Teams Phone Mobile or Direct Routing, and one tenant can combine several of them."
  - "Microsoft says a Calling Plan port order typically takes 7 to 14 days and can take up to 30 days, depending on the current provider."
  - "Mismatched account information is the most common cause of errors and delays in a number port order, according to Microsoft Learn."
  - "Analog devices such as fax machines and overhead pagers connect to Direct Routing through an analog telephony adapter supported by the certified SBC vendor."
  - "Every auto attendant and call queue needs a resource account, and a resource account needs a Microsoft Teams Phone Resource Account license."
faq:
  - q: "How long does a Teams Phone migration take?"
    a: "It depends on the size of the estate and the number of sites. The porting step alone typically takes 7 to 14 days per order for Calling Plans and can take up to 30 days. Discovery, pilot and per-site cutover waves usually take longer than the technical setup."
  - q: "Can the old PBX and Teams Phone run side by side during migration?"
    a: "Yes. Direct Routing is the usual way to do it: Microsoft Learn says the SBC can connect to third-party telephony systems such as PBXs as well as to Teams, so you can design routing that lets users move in waves while colleagues stay on the old system. With Calling Plans, a number moves to Teams only when its port order completes, so plan waves around port dates."
  - q: "Should I disconnect my old phone service before porting numbers?"
    a: "No. Microsoft Learn says not to arrange the disconnection before you submit the port request. Don't schedule any termination until all porting is complete. After a full port, the old service might end automatically, but Microsoft recommends working with the old provider to confirm account closure."
  - q: "Do I need to migrate call recording?"
    a: "If lines were recorded for regulatory reasons, yes. Teams supports compliance recording only through certified third-party partner solutions, assigned to users with a compliance recording policy. Plan this before cutover, not after the first audit."
  - q: "What happens to numbers used by auto attendants and hunt groups?"
    a: "In Teams, an auto attendant or call queue is reachable by phone number only through a resource account that has the number assigned. Port those numbers like user numbers, then assign them to licensed resource accounts."
---

A Teams Phone migration moves calling from an on-premises PBX to Microsoft Teams in six phases: discovery, choosing a connectivity model, number porting, emergency calling, a pilot and staged cutover. The hard part is rarely the Teams configuration. It is the undocumented behavior of the old PBX, which you have to find and rebuild.

Below is the six-phase plan, the output each phase must deliver and the five mistakes behind most cutover-day incidents. Facts come from Microsoft Learn, linked at the end.

## What does a Teams Phone migration involve?

A Teams Phone migration replaces a box-bound phone system with a cloud workload that depends on identity, policy and network. Microsoft Learn states that users must be licensed for Teams Phone and equipped with a PSTN solution before they can make or receive calls to the public phone network.

That shift changes the questions you ask. A PBX tied a phone to a port and a desk. Teams ties a number to a user account, applies calling policies to that user and sends audio over whatever network the client is on. For the license and feature basics, see [What Is Teams Phone?](https://www.m365.fm/community/u/mirko-p/blog/what-is-teams-phone-licenses-setup-calling-options/).

## How do you plan a Teams Phone migration step by step?

Plan in six phases and finish each before the next one starts. The table shows what each phase produces.

| Phase | Goal | Output |
|---|---|---|
| 1. Discovery | Find every number, device and integration | Number register with an owner per line |
| 2. Connectivity model | Pick Calling Plans, Operator Connect, Direct Routing or a mix | Model per country or site |
| 3. Number porting | Move existing numbers to Microsoft or the operator | Confirmed port dates per account |
| 4. Emergency calling | Make emergency calls route correctly with a location | Emergency addresses and network locations |
| 5. Pilot | Test client, network and call flows with real users | Fix list and sign-off |
| 6. Cutover and decommission | Move users in waves, then retire the PBX | Closed carrier accounts, empty PBX |

### Phase 1: What should the discovery inventory include?

The inventory should include every DID, extension, hunt group, analog line and integration, not only the numbers users know. Look for fax machines, lift phones, alarm dialers, door entry panels, overhead paging and recorded lines.

The PBX admin knows what is configured, but not always what is still used. Compare configuration against call detail records. My rule of thumb: pull at least 90 days of call records and ask the business which calls happen only at quarter-end or once a year. Then give every number an owner by asking one question: who is hurt if this stops working?

### Phase 2: Which PSTN connectivity model should you choose?

The connectivity model decides who owns the numbers, the trunk and the session border controller (SBC). Microsoft Learn lists four options:

- **Calling Plans:** Microsoft is the operator and provides numbers and PSTN access.
- **Operator Connect:** a certified operator connects to Teams, and you manage users and numbers in the Teams admin center.
- **Teams Phone Mobile:** the number on the user's mobile SIM is also their Teams number.
- **Direct Routing:** any PSTN operator, connected through a certified SBC that you or a partner run.

One tenant can combine several options. Our comparison of [Operator Connect and Direct Routing](https://www.m365.fm/community/u/mirko-p/blog/teams-phone-sip-voip-operator-connect-vs-direct-routing/) covers the trade-offs. My recommendation: mix models only where a country, device or contract forces it, because every extra model adds a support path.

### Phase 3: How long does number porting take?

Porting is usually the critical path because the old carrier controls the date. For Calling Plans, Microsoft Learn says a port order typically takes 7 to 14 days and can take up to 30 days. It recommends a target date at least 15 business days after submission.

The account number, billing telephone number, business name and service address must match the losing carrier's records exactly. Mismatched information is the most common cause of delays. Disable routing features such as Call Hunt or Distinctive Ring before porting, and lift any account freeze early, which can take one to three weeks.

### Phase 4: What has to be ready for emergency calling?

Every user needs a registered emergency address before go-live, and mobile or hybrid workers need dynamic emergency calling. Microsoft Learn describes an emergency location as a civic address with an optional place such as a floor.

For dynamic emergency calling, the Location Information Service (LIS) maps subnets, Wi-Fi access points, switches and ports to emergency locations. You manage them in the Teams admin center under **Locations** > **Networks & locations**. The client is only located dynamically when its external IP address is in your trusted IP list. With Direct Routing, you also configure emergency call routing policies yourself.

### Phases 5 and 6: How should the pilot and cutover run?

Run the pilot with real users from several departments, including at least one call queue and one front desk. Test inbound, outbound, transfers, voicemail, after-hours routing and an emergency test call where your carrier allows it.

Then cut over in waves by site or port order. Keep a named owner and a time-boxed rollback plan for each wave. Decommission the PBX only after every number in the register shows a confirmed Teams target.

## What are the most common Teams Phone migration mistakes?

These five mistakes cause most cutover-day incidents:

1. **Migrating features instead of behaviors.** "Hunt group" is a feature. "If reception doesn't answer in four rings, the call goes to the back office, then to a mobile" is a behavior. Document the behavior, then rebuild it with auto attendants and call queues. Each one needs a resource account with a Microsoft Teams Phone Resource Account license. If calls land in the wrong place later, use our [auto attendant and call queue troubleshooting checklist](https://www.m365.fm/community/u/mirko-p/blog/teams-auto-attendant-and-call-queue-routing-failures-checklist/).
2. **Forgetting analog devices.** Fax machines and overhead pagers don't run Teams. With Direct Routing, they connect through an analog telephony adapter supported by your certified SBC vendor.
3. **Treating porting as an admin task.** One wrong field in a port order restarts the carrier's response time.
4. **Leaving emergency calling to the end.** Addresses, network locations and trusted IPs are part of the design, not a post-launch fix.
5. **Losing compliance recording.** Teams supports compliance recording only through certified third-party partner solutions with a recording policy. Lines the PBX recorded quietly will not be recorded in Teams unless you plan for it.

## Related

- [Teams Phone](https://www.m365.fm/entity/teams-phone/)
- [Direct Routing](https://www.m365.fm/entity/direct-routing/)
- [Operator Connect](https://www.m365.fm/entity/operator-connect/)

## Sources

- [PSTN connectivity options (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/pstn-connectivity)
- [Port order overview (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/phone-number-calling-plans/port-order-overview)
- [Manage emergency addresses, locations and call routing (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/what-are-emergency-locations-addresses-and-call-routing)
- [Plan and configure dynamic emergency calling (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/configure-dynamic-emergency-calling)
- [Manage resource accounts in Teams (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/manage-resource-accounts)
- [Plan Direct Routing (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/direct-routing-plan)
- [How to use analog devices with Direct Routing (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/direct-routing-analog-devices)
- [Introduction to Teams policy-based recording for calls and meetings (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/teams-recording-compliance)
