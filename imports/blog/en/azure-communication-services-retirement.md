---
title: "Azure Communication Services Retirement: Dates and Alternatives"
summary: "Azure Communication Services retirement: chat, SMS, email and more end on September 30, 2028. See what still works with Teams and which replacements exist."
status: approved
publish: true
author: mirko-p
date: 2026-12-30
render: v2
topics: [azure-communication-services, teams, graph, entra-id, teams-phone]
video: _bNf-sWA__Y
video_title: "Azure Communication Services vs Teams APIs: The Identity Showdown"
video_date: 2026-12-28
keypoints:
  - "Microsoft is retiring Azure Communication Services as a standalone offering on September 30, 2028."
  - "Chat, SMS, Email, WhatsApp messaging, Rooms, Direct Offer numbers, Direct Routing, Job Router and the UI Library are being retired."
  - "The Calling SDK, Call Automation, Call Recording, Audio Streaming, Call Diagnostics and Closed Captions stay, but only with supported Teams scenarios."
  - "Since October 23, 2026, customers without an earlier ACS resource can't acquire phone numbers for PSTN calling or SMS."
  - "External users can still join Teams meetings through the Calling SDK without a Microsoft Entra account or a Teams license."
  - "Microsoft Graph chat needs Microsoft Entra and Teams identities, so it doesn't replace anonymous website chat."
faq:
  - q: "Does Azure Communication Services stop working right away?"
    a: "No. Existing resources can support current workloads during the transition, and Microsoft says SLAs, security updates and break-fix support continue in that period. Limits on new onboarding began on October 23, 2026, and Microsoft can add further limits at any time."
  - q: "Can I keep my Azure Communication Services phone numbers?"
    a: "You can port numbers to another provider or look at moving them to Teams Phone Extensibility. Remove the numbers before you delete an ACS resource. Otherwise, Microsoft warns, charges can continue on orphaned numbers."
  - q: "What happens to chat history and call recordings?"
    a: "Export chat history before September 30, 2028, because Microsoft will decommission the supporting data of retired services after that date. Recordings in built-in ACS storage can be downloaded for only 24 hours. Recordings already in your own Azure Blob Storage aren't deleted by this transition."
  - q: "What replaces Azure Communication Services Email?"
    a: "Microsoft names High Volume Email for mail inside your tenant and Exchange Online for normal internal and external business mail. Neither is a bulk service for external recipients. For that, the guide points to the partners Blip, Infobip and Telesign."
  - q: "Does the retirement affect Dynamics 365 Contact Center?"
    a: "Dynamics 365 workloads follow their own Microsoft guide, at aka.ms/acs-d365-migration. The general guide says Microsoft will offer equivalent alternative SMS services for Dynamics 365 Contact Center before the ACS retirement date. Check the Dynamics guide before you change voice or SMS channels."
---

Microsoft is retiring Azure Communication Services (ACS) as a standalone offering on September 30, 2028. Chat, SMS, email, WhatsApp messaging and several other services end. Calling features remain, but only with supported Microsoft Teams scenarios. Use Microsoft Graph for chat between Entra users, Teams Phone Extensibility for contact center calls, and another platform for anonymous customer chat.

## When is Azure Communication Services being retired?

- **September 23, 2026:** Microsoft announced the retirement.
- **October 23, 2026:** Microsoft began to limit onboarding to the retiring services.
- **September 30, 2028:** The retired services and support for standalone use end.

## Which Azure Communication Services features are being retired?

Microsoft splits ACS into retired services and services with breaking changes.

| Group | Services | After September 30, 2028 |
|---|---|---|
| Retired | Email, SMS, Advanced Messaging (WhatsApp), Chat including Teams interoperability, Rooms, number management (Direct Offer), Direct Routing, Job Router, web and mobile UI Library | Not available |
| Breaking changes | Voice and Video Calling SDK, Call Automation, Call Recording, Audio Streaming, Call Diagnostics, Closed Captions | Supported only with a Teams-aligned service |

Calls between your own ACS users are standalone. The guide says such scenarios "will no longer be supported". Microsoft's service notice, in a third-party archive, is blunter: standalone calling will stop functioning, and so will apps that haven't moved to the latest SDKs. Plan for the stricter reading. Teams scenarios need the new major SDK version too.

## What are the alternatives to Azure Communication Services?

Microsoft names no single replacement; its guide lists options by service.

| Your scenario | Options named by Microsoft | Check first |
|---|---|---|
| Chat among employees and guests | Microsoft Graph chat APIs | Everyone needs a usable Entra identity |
| Custom in-app chat | Evaluate Azure Web PubSub Chat | Not a drop-in replacement |
| Customer joins a video appointment | Teams meeting interoperability | Lobby settings, no reliance on ACS chat |
| Contact center calls | Teams Phone Extensibility | Licenses and PSTN connectivity |
| Phone numbers and Direct Routing | Teams Phone Extensibility, Teams Direct Routing, Infobip or Telesign | Number porting |
| Standalone voice and video calls | Infobip or Telesign | Feature match |
| Job Router | Dynamics 365 Contact Center, Luware or Talkdesk | Routing rules |
| SMS | Blip, Infobip or Telesign | Regulatory needs |
| WhatsApp | Dynamics 365 Contact Center, Blip, Infobip or Telesign | Provider support for number migration |
| Email | High Volume Email, Exchange Online, Blip, Infobip or Telesign | High Volume Email is internal only |
| Rooms | Teams meeting interoperability and Graph | No direct migration path |
| UI Library | None named | Fork it or build your own interface |

Azure Web PubSub Chat entered public preview in August 2026. It stores message history but needs an Azure Storage account. Plan to adapt your identity model and move ACS chat history separately.

For standalone call recording, audio streaming and closed captions, the guide says neither Microsoft nor Marketplace partners currently offer a similar standalone solution.

## Can new customers still use Azure Communication Services?

Yes, for supported Teams scenarios such as Teams Phone Extensibility and meeting interoperability. For retiring services, Microsoft is limiting access in stages. New ACS Email resources can still be onboarded for now.

If you had no ACS resource before October 23, 2026, you can't acquire phone numbers for SMS or PSTN calling (the public telephone network) or port numbers into ACS.

The guide is inconsistent: one passage requires only an existing resource, another also existing ACS phone numbers. If you need a new number, ask Microsoft support first.

## What still works with Microsoft Teams after the retirement?

Three paths remain supported:

- **Teams Phone Extensibility** connects contact center apps to a customer's Teams Phone. It requires Teams Phone licenses for agents, a licensed resource account and PSTN connectivity.
- **Teams meeting interoperability** lets people join a Teams meeting from your own app through the Calling SDK.
- **Click-to-call for Teams voice apps** connects a caller in your app to a Teams auto attendant or call queue.

Don't confuse ACS Direct Routing, which is retired, with Teams Direct Routing, which is a named alternative. [What is Teams Phone](https://www.m365.fm/community/u/mirko-p/blog/what-is-teams-phone-licenses-setup-calling-options/) explains the options.

### Can external users still join Teams meetings through ACS?

Yes. External users can join through your app without a Microsoft Entra identity or a Teams license. Teams treats them as anonymous external users, so the anonymous join setting applies. They can't enter until a Teams user is present, and then wait in the lobby unless the meeting lets everyone bypass it.

The video behind this article says ACS and Teams can't be bridged natively and that outside users must become guests. For meetings, Learn says otherwise. The real gap: a Teams user can't join a call started with the ACS Calling SDK.

Don't build on ACS Chat for Teams meetings. It is being retired.

## ACS user or Entra user: which identity do you need?

Use an Entra user for people who work in Teams and an ACS user for outsiders who join through your app.

- **An ACS user** is an entry in a lightweight ACS directory. Your app maps it to its own user, handles sign-in and issues access tokens, which last 24 hours by default. ACS identity continues to work with the supported services.
- **An Entra user** signs in through [Microsoft Entra ID](https://www.m365.fm/entity/entra-id/), which the video still calls Azure AD. Tenant policies apply, and custom calling apps for Teams users require Teams licenses.

Microsoft Graph chat uses Entra and Teams identities. It suits employees, guests and supported external users. According to Learn, it usually doesn't replace anonymous identities, white-label clients or large-scale customer-service chat. See [external access, guest access and anonymous join](https://www.m365.fm/community/u/mirko-p/blog/teams-external-access-vs-guest-access-vs-anonymous-join/) for the Teams side.

### When are the Microsoft Graph Teams APIs the better choice?

Choose Graph when the conversation should live in Teams. It works with teams, channels, chats, online meetings and presence.

Sending normally happens as a signed-in user with delegated permissions. The application permission for messages is meant for migration, so Learn recommends a bot for app-generated conversations.

## Does the hybrid model of ACS chat plus Teams still make sense?

Not for new projects. The video recommends ACS for customer chat, calling and SMS, Teams APIs for staff, and middleware between them. It doesn't mention the retirement, so that advice is out of date for chat. The pattern can survive with a different customer channel. My recommendation:

1. Keep middleware and identity mapping independent of ACS user IDs and message formats.
2. Replace the customer chat channel first.
3. Keep Teams for employees, and use the Calling SDK only in supported Teams scenarios.

## How do you prepare for the ACS retirement?

I recommend this order:

1. List every ACS resource and mark each feature as retired, Teams-aligned or standalone.
2. Choose a replacement for each retired or standalone feature, where one exists.
3. Export chat history, and archive built-in recordings within their 24-hour window.
4. Port or remove phone numbers before you delete a resource.
5. Update Teams-aligned apps to the new SDK version.
6. Finish well before September 30, 2028.

## Sources

- [Retirement and breaking changes guide for Azure Communication Services](https://learn.microsoft.com/en-us/azure/communication-services/acs-retirement-and-breaking-changes-guide)
- [Service notice AZ557117 (Message Center archive, third-party copy)](https://mc.merill.net/message/AZ557117)
- [Migrate from ACS Chat to Microsoft Graph chat](https://learn.microsoft.com/en-us/azure/communication-services/acs-chat-to-graph-chat-migration-guide)
- [Teams interoperability](https://learn.microsoft.com/en-us/azure/communication-services/concepts/teams-interop)
- [Join a Teams meeting as an external user](https://learn.microsoft.com/en-us/azure/communication-services/concepts/join-teams-meeting)
- [Teams Phone extensibility overview](https://learn.microsoft.com/en-us/azure/communication-services/concepts/interop/tpe/teams-phone-extensibility-overview)
- [Create and manage access tokens](https://learn.microsoft.com/en-us/azure/communication-services/quickstarts/identity/access-tokens)
- [Teams API overview in Microsoft Graph](https://learn.microsoft.com/en-us/graph/api/resources/teams-api-overview)
- [Azure Web PubSub Chat public preview announcement](https://techcommunity.microsoft.com/blog/appsonazureblog/announcing-azure-web-pubsub-chat-in-public-preview/4548907)
- [Azure Web PubSub Chat overview](https://learn.microsoft.com/en-us/azure/azure-web-pubsub/chat-overview)
