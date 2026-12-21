---
title: "SharePoint Audience Targeting: Set Up Links, News and Web Parts"
summary: "SharePoint audience targeting shows links, news and web parts only to chosen Entra groups. Turn it on per menu, library and web part, then republish."
status: review
publish: false
author: mirko-p
date: 2026-12-21
render: v2
topics: [audience-targeting, sharepoint, sharepoint-global-navigation, sharepoint-hub-sites, viva-connections, microsoft-365-groups]
video: 3vl7utOpo9w
video_title: "Intranet Search That Works   Information Architecture, Metadata and Why Your SharePoint IA Is Failin"
video_date: 2026-12-08
keypoints:
  - "SharePoint audience targeting supports Microsoft Entra security groups, Microsoft 365 groups and dynamic groups as audiences."
  - "A SharePoint navigation link can be targeted to up to 10 Microsoft 365 groups or security groups."
  - "Audience targeting must be enabled for site navigation (covering all menus on the site), each pages library and each web part."
  - "Only a site owner can enable audience targeting for site navigation or for a library for the first time; once navigation targeting is on, any site editor can target menu links."
  - "Microsoft states that audience targeting filters content and isn't a security measure for permissions or confidential content."
  - "Changes to audience settings take effect only after the page or news post is published or republished."
faq:
  - q: "Why do I still see targeted content that isn't meant for me?"
    a: "Authors see all content in edit mode, because filtering only applies in read mode. Check the page in read mode or with a test account. Also confirm the page was republished after you changed the audience, and give newly created or changed groups some time before testing."
  - q: "Can I use a dynamic group as an audience?"
    a: "Yes. Microsoft lists Microsoft Entra dynamic groups as supported audiences, next to security groups and Microsoft 365 groups. The SharePoint support article notes that dynamic groups are only partially supported for some tenants, so test one before you build a whole navigation on them."
  - q: "Does audience targeting work in the SharePoint app in Teams?"
    a: "Yes. Dashboard cards, resource links and news posts in the SharePoint app in Teams (documented by Microsoft under Viva Connections) can be targeted. Resource links accept up to 10 audiences. News posts still need audience targeting enabled on their pages library first."
  - q: "What happens to content that has no audience set?"
    a: "Untargeted content stays visible to everyone. In the News web part, Microsoft states that non-targeted news posts are seen by all audiences. That is a safe default: start with a few targeted items and leave general content open."
  - q: "Can I target a whole submenu at once?"
    a: "Yes. When you target a parent link in site or hub navigation, the targeting also applies to its sub-links. That keeps a regional or role-based submenu tidy without editing each child link."
---

SharePoint audience targeting shows navigation links, news posts, pages and web part content only to the Microsoft Entra groups you choose. To set it up, enable it on the menu, the pages library or the web part, assign up to 10 groups per navigation link, and republish. Untargeted content stays visible to everyone.

It is the personalization layer of SharePoint [information architecture](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-information-architecture-for-copilot/): each group sees its content without duplicate pages per region or role.

## What is SharePoint audience targeting?

[Audience targeting](https://www.m365.fm/entity/audience-targeting/) is a SharePoint feature that prioritizes specific content for specific groups through web parts, page libraries and navigation links. Microsoft lists it as one of the personalization elements of modern SharePoint information architecture.

An audience is a Microsoft Entra group. Supported types are security groups, [Microsoft 365 groups](https://www.m365.fm/entity/microsoft-365-groups/) and dynamic groups. The SharePoint support article adds that dynamic groups are partially supported for some tenants.

Three rules shape every setup:

- Targeting is off by default. You switch it on once for site navigation (it then applies to all menus on the site, including hub and footer menus), per library and per web part.
- Content without an audience is shown to everyone.
- Authors see everything in edit mode. Filtering only applies in read mode.

## Which SharePoint elements support audience targeting?

It works in site, hub and global navigation, pages and news, library documents and several web parts.

| Element | Where you enable it | Audience limit | Who can set it |
|---|---|---|---|
| Site or hub navigation links | Edit menu > Enable site navigation audience targeting | Up to 10 groups per link | Site owner enables, site editors target links |
| Global navigation (app bar) | Menu links in global navigation | Not stated by Microsoft | Owner of the home site |
| Pages and news posts | Site Pages library > Settings > Audience targeting settings | No maximum stated | Site owner enables the library first |
| Documents, folders in libraries | Library > Audience targeting settings | No maximum stated | Site owner enables the library first |
| Highlighted content, News, Quick links, Events web parts | Web part settings in edit mode | No maximum stated | Page editors |
| SharePoint app in Teams dashboard cards and resources | Card or link edit pane, "Audience to target" | Up to 10 for resource links | Home site owner for the dashboard |

## How do you set up audience targeting for SharePoint navigation?

Turn it on in the menu editor, then target each link. Microsoft documents these steps:

1. Select **Edit** on the menu. On team sites it sits at the bottom of the left menu, on communication and hub sites to the right of the top menu.
2. Turn on **Enable site navigation audience targeting** and select **Save**. You must be the site owner for this step, and the setting applies to all menus on the site.
3. Select the ellipses (...) next to a link, then **Edit**.
4. Add up to 10 Microsoft 365 groups or security groups and select **OK**.
5. Select **Save** on the menu.

Targeting a parent link also applies to its sub-links. In the menu editor you still see all links. Global navigation in the SharePoint app bar requires a home site, and Microsoft notes that changes to global navigation can take up to 24 hours to reach all users.

For hubs, Microsoft gives a specific tip: if you add private sites to [hub navigation](https://www.m365.fm/entity/sharepoint-hub-sites/), use audience targeting so the link only appears for members of that site. If you don't target such links, add "(restricted)", "(private)" or "(external)" to the link name.

## How do you target news, pages and web parts to an audience?

Enable targeting on the Site Pages library once, set the Audience property on each page or news post and republish. Then turn on targeting in the web part that shows the content.

1. Go to **Settings** > **Site contents** > **Site Pages**.
2. Select **Settings** > **Audience targeting settings**, check **Enable audience targeting** and select **OK**.
3. On a page, select the ellipses > **Details**, set **Audience** and **Republish**.

You must be the site owner to enable targeting on a library for the first time. The same setting exists for other document libraries, so documents and folders can carry an audience too.

Next, switch on the **Audience targeting** toggle at the bottom of the News web part's settings panel. Without it, the web part ignores the audiences on the posts. Highlighted content, Quick links and Events support audience targeting too, and Quick links can target individual links. Microsoft covers their settings in each web part's own article.

My rule of thumb: target news only where it really differs by group, such as site-specific shift changes or regional HR updates. Keep company-wide news untargeted, so nobody misses it because of a wrong group.

## Is SharePoint audience targeting a security feature?

No. Microsoft states in its SharePoint app in Teams documentation that audience targeting filters content and isn't a security measure. It isn't meant to manage permissions, access or confidential content.

A hidden link still points to a site with its own permissions. Protection comes from permissions, sensitivity labels and, in regulated industries, information barriers, which Microsoft describes as policies that stop specific groups from communicating and collaborating.

The reverse also holds. Hub content is security trimmed: people only see rolled-up content from sites they can access, and associating a site with a hub doesn't change its permissions. Targeting decides relevance. Permissions decide access.

## Does audience targeting affect search and Copilot?

Microsoft's audience targeting documentation doesn't describe any effect on search or Copilot. Targeting filters what menus and web parts display, and Microsoft states that it doesn't manage permissions or access. Treat it as a way to reduce noise on landing pages, not as a way to hide content from search.

Targeting works best on top of clean metadata. A status column and a region column let you keep outdated policies out of roll-ups, and the Highlighted content web part can then show the current file to the right group. The details are in [SharePoint metadata vs folders](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-metadata-vs-folders/).

In my experience many employees never customize their intranet, so put role and region differences into group-based targeting and keep personal quick links as a small extra.

## How do you test audience targeting, and why might it not work?

Use a test account in each important group, open the home site and one hub in read mode, and compare what they see. If targeting seems to fail, check three things:

1. Global and hub navigation show the right links for each group, and private site links are either targeted or labeled.
2. The News and Highlighted content web parts have the audience toggle on and show group-specific items.
3. Newly targeted pages were republished. New or changed groups can take some time before targeting applies.

In the SharePoint app in Teams, dashboard cards, resource links and news posts accept audiences too; see the [SharePoint app in Teams guide](https://www.m365.fm/community/u/mirko-p/blog/viva-connections-sharepoint-app-in-teams-setup-guide/).

## Sources

- [Target navigation, news, files, links and web parts to specific audiences (Microsoft Support)](https://support.microsoft.com/office/target-navigation-news-files-links-and-web-parts-to-specific-audiences-33d84cb6-14ed-4e53-a426-74c38ea32293)
- [Target content to a specific audience on a SharePoint site (Microsoft Support)](https://support.microsoft.com/office/target-content-to-a-specific-audience-on-a-sharepoint-site-68113d1b-be99-4d4c-a61c-73b087f48a81)
- [Use audience targeting to personalize the SharePoint app in Teams experience (Microsoft Learn)](https://learn.microsoft.com/en-us/viva/connections/use-audience-targeting-in-viva-connections)
- [Set up global navigation in the SharePoint app bar (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-app-bar)
- [Information architecture in modern SharePoint (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/information-architecture-modern-experience)
- [Planning your SharePoint hub sites (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/planning-hub-sites)
