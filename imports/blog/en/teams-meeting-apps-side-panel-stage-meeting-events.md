---
title: "Teams Meeting Apps: Side Panel, Stage and Meeting Events"
summary: "Teams meeting apps are tabs and bots in a meeting's side panel, stage, chat or details tab. Compare the surfaces, bot vs. Graph meeting events and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [teams-meeting-apps, teams-meeting-lifecycle-events, teams-app-manifest, change-notifications, graph, teams]
video: YRNoNoG4isA
video_title: "Teams Meeting Extensibility   How Custom Apps, Side Panels and Graph Events Turn Meetings into Real"
video_date: 2026-12-08
keypoints:
  - "A Teams meeting app is a configurable tab whose manifest context lists meeting surfaces such as meetingChatTab, meetingDetailsTab, meetingSidePanel and meetingStage."
  - "An app from the meetingSidePanel context can be shared to the meeting stage, but Teams Rooms clients can't use the meetingStage context."
  - "Only an organizer or presenter can add, remove or uninstall apps in a Teams meeting; attendees can only view and interact."
  - "Bots receive meeting start and end events for scheduled and channel meetings, and participant join and leave events only for scheduled meetings."
  - "Microsoft Graph sends callStarted, callEnded and rosterUpdated events for a meeting through a meetingCallEvents subscription that expires after at most three days."
  - "Graph meeting call event subscriptions support only application permissions: OnlineMeetings.Read.All or OnlineMeetings.ReadWrite.All."
faq:
  - q: "Do Teams meeting apps work on mobile?"
    a: "Partly. Microsoft says to include meetingChatTab or meetingDetailsTab in the manifest context so the app works on mobile. The side panel and meeting stage are supported in the Teams desktop client, and in the web client only with developer preview enabled. Test every surface on the clients your users actually join from."
  - q: "Can guests and anonymous users use a meeting app?"
    a: "Guests and anonymous users can interact with apps in scheduled or instant calendar meetings, but they can't create, update or delete them. Anonymous users aren't available in one-on-one calls, group calls or scheduled channel meetings. Design the app so it doesn't depend on a sign-in for every participant."
  - q: "Are there meetings where apps don't work at all?"
    a: "Yes. Microsoft lists end-to-end encrypted Teams calls, instant channel meetings and meetings in shared channels as unsupported. Also note that apps added to a one-on-one call aren't available once a third person joins and the call becomes a group call."
  - q: "Can my app show a pop-up to specific participants during a meeting?"
    a: "Yes, with a targeted in-meeting notification sent by the bot. It needs the OnlineMeetingNotification.Send.Chat RSC permission, supports only the task content type with a dialog URL, and the URL must be listed in validDomains. An empty recipients list returns a 400 error."
  - q: "Does a channel meeting inherit the app tabs of its channel?"
    a: "No. Channel meeting tabs are separate from channel tabs, so a channel meeting doesn't get a tab automatically even when the parent channel has it. Add the app to the meeting itself, which needs the team scope in the manifest."
---

Teams meeting apps are configurable tabs and bots that run inside a Teams meeting: in the meeting chat, the details page, the side panel or on the shared stage. Combined with meeting events from a bot or from Microsoft Graph, they let the meeting load live data when it starts and hand off follow-up work when it ends.

This article explains which surface does what, which event source to pick, and the limits that break most first designs. If you are new to Teams tabs, start with [building a Teams personal tab with SSO](https://www.m365.fm/community/u/mirko-p/blog/teams-personal-tab-react-build-sso-deploy/).

## What is a Teams meeting app?

A Teams meeting app is a Teams app whose manifest declares meeting surfaces in the `context` array of a configurable tab, usually with a bot for meeting events. [Meeting apps](https://www.m365.fm/entity/teams-meeting-apps/) use the same app model as any other Teams app, not a separate product.

Microsoft describes three phases: pre-meeting, in-meeting and post-meeting. The [app manifest](https://www.m365.fm/entity/teams-app-manifest/) controls where the app appears. The `groupchat` scope lets users add it to a scheduled private meeting, an instant meeting or a call. The `team` scope adds it to a team, a channel or a scheduled channel meeting.

## Where can a meeting app appear: side panel, stage or tab?

A meeting app can appear in four places, each set by one `context` value. Pick the surface by asking who needs to see it and when.

| Context value | Where it shows | Best for |
|---|---|---|
| `meetingDetailsTab` | Meeting details page, before and after the call | Agendas, prep material, follow-up lists |
| `meetingChatTab` | Meeting chat | Content that must also work on mobile |
| `meetingSidePanel` | Panel next to the call | Personal working view: CRM record, ticket, form |
| `meetingStage` | Main stage, shared for all participants | One shared view everyone discusses |

An app from the `meetingSidePanel` context can be shared to the meeting stage. Teams Rooms clients can't use `meetingStage`. The side panel and stage are supported in the Teams desktop client; in the web client only with developer preview enabled.

My rule of thumb: the side panel is for the individual, the stage is for the group. If three people stare at the same ticket, share it to the stage instead of asking everyone to open their own panel.

## How do I build a Teams meeting app?

1. **Manifest:** add a configurable tab and list the surfaces you need in its `context` array, for example `meetingSidePanel` and `meetingStage`. Add `meetingChatTab` or `meetingDetailsTab` so the app also works on mobile.
2. **Scope:** use `groupchat` for scheduled private meetings, instant meetings and calls, and `team` for scheduled channel meetings.
3. **Bot:** add a bot with the resource-specific consent (RSC) permissions from the table below if the app reacts to meeting events.
4. **Sign-in:** use Teams single sign-on. SSO in the side panel requires the Teams JavaScript library (TeamsJS) 1.11 or later. If the app comes from another tenant, first-time users may see a consent prompt. Have an admin grant consent for the tenant before the meeting, because a consent dialog mid-call stops the discussion.
5. **Test:** open every surface in the desktop client, the web client with developer preview, and on mobile.

## Bot meeting events or Graph meeting call events: which should I use?

Use bot meeting events when your app is already installed in the meeting, and Graph meeting call events when a back-end service must watch a meeting without a bot in it. Both report start, end and participant changes, but their requirements differ.

| | Bot meeting events (Teams SDK) | Graph `meetingCallEvents` subscription |
|---|---|---|
| Events | `meetingStart`, `meetingEnd`, participant join and leave | `callStarted`, `callEnded`, `rosterUpdated` |
| Meeting types | Start/end: scheduled and channel meetings. Join/leave: scheduled only | Per meeting, identified by its `joinWebUrl` |
| Permissions | RSC: `OnlineMeeting.ReadBasic.Chat`, `ChannelMeeting.ReadBasic.Group`, `OnlineMeetingParticipant.Read.Chat` | Application only: `OnlineMeetings.Read.All` or `OnlineMeetings.ReadWrite.All` |
| Setup | Bot added to the meeting; join/leave subscribed in Developer Portal | Subscription to `/communications/onlineMeetings(joinWebUrl='...')/meetingCallEvents` |
| Expiry | No subscription to renew; events arrive while the bot is in the meeting | Maximum three days, then renew or recreate |

Two details from Microsoft's documentation cause most bugs. For bot events, take the meeting ID from `ChannelData`; don't use the conversation ID or the ID in the event payload. For participant events, the bot must already be in the meeting before someone joins.

For Graph, Microsoft recommends rich notifications: set `includeResourceData` to `true` and supply an encryption certificate. Basic notifications only contain a resource ID, and there is no API to fetch meeting call data with it. The subscription mechanics are the same as for other [change notifications](https://www.m365.fm/entity/change-notifications/); see [setting up Graph change notifications with webhooks](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-change-notifications-setup-webhooks/).

My recommendation: start with bot events. They need only RSC permissions scoped to the meeting, while the Graph route needs tenant-wide application permissions that most admins will question. Use Graph when you can't put a bot in every meeting.

## How do meeting apps and meeting events work together?

The event is the trigger, the tab is the display. A start event tells your service to prepare data; the side panel or stage then shows it; an end event starts the follow-up.

A practical pattern for a recurring account review:

1. **Before:** a `meetingDetailsTab` shows the agenda and the open items from last time.
2. **Start:** the `meetingStart` event makes your service load current account data into its own store.
3. **During:** the side panel reads that store, and a presenter shares the summary view to the stage.
4. **End:** the `meetingEnd` event triggers your service to write tasks into your planning tool.

Keep state in your own back end, not in the tab. Tabs reload, participants join late, and the event and the tab run in different processes. Microsoft also warns not to cache participant roles, because the organizer can change them at any time.

## Who can add and use apps in a Teams meeting?

Only an organizer or presenter can add, remove or uninstall apps in a meeting. Attendees can view and interact. Guests, federated users and anonymous users can interact in scheduled meetings but can't create, update or delete apps.

### What are the limits of Teams meeting apps?

- Not supported: end-to-end encrypted calls, instant channel meetings and meetings in shared channels.
- The Get participant API works only for rosters under 350 participants.
- Anonymous users inherit the global default app permission policy, so admins control them centrally.

If an app is missing for some users, check app permission policies first; see [Teams custom app not available](https://www.m365.fm/community/u/mirko-p/blog/teams-custom-app-not-available-check-app-access/).

## Sources

- [Build apps for Teams meetings and calls (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/platform/apps-in-teams-meetings/teams-apps-in-meetings)
- [Build tabs for meeting (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/platform/apps-in-teams-meetings/build-tabs-for-meeting)
- [Meeting apps APIs (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/platform/apps-in-teams-meetings/meeting-apps-apis)
- [Get change notifications for Teams meeting call events (Microsoft Learn)](https://learn.microsoft.com/graph/changenotifications-for-onlinemeeting)
- [Enable SSO for tab apps (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/platform/tabs/how-to/authentication/tab-sso-overview)
- [Change notifications API overview (Microsoft Learn)](https://learn.microsoft.com/graph/api/resources/change-notifications-api-overview)
