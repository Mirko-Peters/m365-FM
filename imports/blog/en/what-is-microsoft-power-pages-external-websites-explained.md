---
title: "What Is Microsoft Power Pages? External Websites Explained"
summary: "Microsoft Power Pages is a low-code SaaS platform for external business websites on Dataverse, the successor of Power Apps portals. Licensing and security."
status: approved
publish: true
author: mirko-p
date: 2026-12-04
render: v2
topics: [power-pages, dataverse, power-apps, power-platform, entra-external-id]
video: LpMEQiPNgMo
video_title: "Microsoft Power Pages Explained: Build External Portals Fast"
video_date: 2026-10-20
keypoints:
  - "Power Pages is Microsoft's low-code SaaS platform for external-facing business websites. It was formerly called Power Apps portals."
  - "Sites read and write the same Dataverse data your internal apps and flows use. External users are mapped to Dataverse contact records."
  - "Dataverse access is restricted by default. Nothing shows up in a list or form until you add table permissions and attach them to web roles."
  - "Licensing is capacity based: authenticated users and anonymous users per website per month, as prepaid capacity or pay-as-you-go."
  - "New sites are private by default. The Web Application Firewall is a separate setting for production sites, so check it before go-live."
faq:
  - q: "What is Microsoft Power Pages?"
    a: "Power Pages is a low-code software as a service platform for building, hosting and administering external-facing business websites. It's part of Power Platform, stores its data in Dataverse and replaced Power Apps portals."
  - q: "What's the difference between Power Apps and Power Pages?"
    a: "Power Apps is for internal users who sign in with their organization account and need a Power Apps license. Power Pages is for customers, partners and the public, who sign in with external identity providers or browse anonymously. It's licensed by monthly user capacity per website."
  - q: "How are Power Pages users counted?"
    a: "Authenticated users are unique contacts who log in during a calendar month, and anonymous users are unique visitors (cookie ID) on anonymous pages. A user who logs in several times in a month counts once, and one who visits anonymously and signs in on the same UTC day counts as authenticated only."
  - q: "Do internal users need a Power Pages license?"
    a: "Not if they have the right license in the same tenant. Power Apps per app users get one Power Pages website in the environment where the per app capacity is assigned. Power Apps per user users get unlimited websites, and so do Dynamics 365 enterprise users if the site maps to the licensed Dynamics 365 app and environment. They must sign in with their Entra ID through the built-in Microsoft Entra provider to be recognized."
  - q: "Is a new Power Pages site public?"
    a: "No. All new sites are private by default. Only makers, up to 50 organization users they grant access to, and system administrators can view them until an admin changes the site visibility to public. Tenant admins can block making non-production sites public."
---

What is Microsoft Power Pages? It's Microsoft's low-code platform for websites that people outside your company use: customer portals, partner portals, registration and self-service sites. Microsoft Learn describes it as a "secure, enterprise-grade, low-code software as a service (SaaS) platform for creating, hosting, and administering modern external-facing business websites." It is the successor to Power Apps portals, now sold as a standalone product.

The site works directly on your Dataverse data. That is its biggest strength, and one wrong table permission can expose your CRM data to the internet.

## How does Microsoft Power Pages work?

A Power Pages site lives in a Power Platform environment. Its forms and lists read and write Dataverse tables directly. A customer's support request lands in the same table your service team uses, and Power Automate can pick it up from there.

Two facts shape everything else:

- **Users are contacts.** An external user who signs in is mapped to a record in the Dataverse contact table. Licensing counts them by that contact ID.
- **Data is closed by default.** Microsoft Learn states that access to Dataverse records is automatically restricted in forms, lists, Liquid, the Portals Web API and other components. You open it with table permissions.

In practice: if your website has no business data behind it, you don't need Power Pages. A marketing site belongs in a CMS. Power Pages earns its price when outsiders need to see or change records.

## Power Pages vs Power Apps

Both use Dataverse. The audience is the deciding difference.

| | Power Apps | Power Pages |
|---|---|---|
| Audience | Employees and internal users | Customers, partners, suppliers, the public |
| Sign-in | Organization account in Microsoft Entra ID | External providers, local sign-in (no password rotation; Microsoft points to Entra ID/B2C), Entra ID, or anonymous |
| User identity in Dataverse | System user with security roles | Contact with web roles |
| Licensing | Per user or per app license for each user | Authenticated and anonymous users per website per month |
| Typical output | Canvas or model-driven app | Website with pages, forms and lists |

The two overlap for internal users. Power Apps per app covers one website in the environment holding the per app capacity. Power Apps per user and Dynamics 365 enterprise cover unlimited websites (for Dynamics 365, only sites mapped to the licensed app and its environment), and those users don't count against Power Pages capacity. The catch: they must sign in with their Entra ID through the built-in Microsoft Entra provider. Their license must also be in the same tenant as the site.

## What are the building blocks of a Power Pages site?

**Design studio.** The maker tool has five workspaces: Pages (content, forms, lists), Styling (themes and branding), Data (Dataverse tables, forms and views), Set up (identity providers, permissions, go-live settings) and Security (monitoring and protection of the site).

**Dataverse.** Every form and list points to a table. Plan relationships first, because table permissions follow them.

**Web roles.** A web role is a collection of permissions. A site can have one Authenticated Users role, the default for every signed-in user, and one Anonymous Users role for visitors who aren't signed in. Users can hold several roles.

**Table permissions.** They grant privileges on a table to one or more web roles. The access type decides which rows a user gets:

- **Global:** all records.
- **Contact:** records related to the signed-in contact.
- **Account:** records related to the user's account.
- **Self:** only the user's own contact record.
- **Custom (preview):** records matching FetchXML filters, for sites with enhanced authorization.

Parent is a separate type only in the Portal Management app; the design studio uses child permissions.

A table permission without a web role can't be saved, so every grant is tied to a role.

**Identity providers.** Built in are Microsoft, LinkedIn, Facebook, Google and Twitter accounts. You can add SAML 2.0, OpenID Connect and WS-Federation providers. For customer sign-in at scale, [Microsoft Entra External ID](https://www.m365.fm/community/u/mirko-p/blog/entra-external-id-b2b-b2c-and-pricing-explained/) is the obvious match. The protocol basics are in [What Is OpenID Connect?](https://www.m365.fm/community/u/mirko-p/blog/what-is-openid-connect-microsoft-entra-sign-in-explained/).

## How much does Power Pages cost?

Power Pages is licensed by capacity, not seats, per website per month. At tier 1 commercial list price, a pack of 100 authenticated users costs $200 and a pack of 500 anonymous users $75 per month, or you use the pay-as-you-go meters:

| | Authenticated users | Anonymous users |
|---|---|---|
| Counted as | Unique contacts who log in during a calendar month | Unique visitors (cookie ID) on anonymous pages in a calendar month |
| Prepaid pack size | 100 users | 500 users |
| List price, tier 1 (commercial) | $200 per pack per month | $75 per pack per month |
| Minimum per environment | 25 | 200 |
| Pay-as-you-go | Authenticated user meter | Anonymous user meter |

Higher tiers lower the per-pack price at 100 and 1,000 authenticated packs, or 20 and 200 anonymous packs. Capacity doesn't carry over to the next month. A user who visits anonymously and signs in on the same UTC day counts as authenticated only. Trial and private sites, sign-in pages, error responses and bots aren't counted as anonymous users. Both licenses include some Dataverse database and file capacity. CDN and WAF need no extra license.

My recommendation: size by active users per month, not by registered users. Unsure about traffic? Start on pay-as-you-go, then switch to packs.

## What should you check before a Power Pages site goes live?

- **Visibility.** All new sites are private. Only makers, up to 50 organization users they invite, and system administrators can see them. Making a site public is an admin decision, and tenant admins can block it for non-production sites.
- **WAF.** The Web Application Firewall only works on production sites. It's on by default when you convert a trial to production, but admins can opt out. Check it in the Power Platform admin center under **Performance & protection** > **Enable Web Application Firewall**.
- **Deep scan.** In the Security workspace, **Run Deep Scan** checks the site and lists failed checks with fixes. By default it only scans anonymous pages. Select **Include authenticated pages in scan** to cover the rest.
- **Anonymous role.** It respects only table permissions. Any table permission you give it is open to the internet.

My rule of thumb: Global access plus the Anonymous Users role is the most dangerous combination in Power Pages. Use it only for reference data you would publish on a public website anyway.

## When should you use Power Pages?

Choose it when external users need to work with Dataverse data: case portals, partner onboarding, applications, registrations, supplier updates. It fits best if your organization already runs Dynamics 365 or model-driven apps on Dataverse.

Look elsewhere when the site is mostly content. An employee-only site rarely needs Power Pages either, unless users already hold Power Apps per user licenses and need a web-style interface.

## Related

- [Power Pages](https://www.m365.fm/entity/power-pages/)
- [Dataverse](https://www.m365.fm/entity/dataverse/)
- [Power Apps](https://www.m365.fm/entity/power-apps/)

## Sources

- [What is Power Pages (Microsoft Learn)](https://learn.microsoft.com/power-pages/introduction)
- [Power Platform licensing FAQ, Power Pages section (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq)
- [Design studio workspaces (Microsoft Learn)](https://learn.microsoft.com/power-pages/configure/design-build-overview)
- [Configure table permissions (Microsoft Learn)](https://learn.microsoft.com/power-pages/security/table-permissions)
- [Create and assign web roles (Microsoft Learn)](https://learn.microsoft.com/power-pages/security/create-web-roles)
- [Site visibility in Power Pages (Microsoft Learn)](https://learn.microsoft.com/power-pages/security/site-visibility)
- [Configure a site's authentication (Microsoft Learn)](https://learn.microsoft.com/power-pages/security/authentication/configure-site)
- [Configure Web Application Firewall (Microsoft Learn)](https://learn.microsoft.com/power-pages/security/configure-web-application-firewall)
- [Security scan (Microsoft Learn)](https://learn.microsoft.com/power-pages/security/security-scan)
- [Power Pages general availability (Microsoft Licensing News)](https://www.microsoft.com/en-us/licensing/news/power_pages_general_availability)
