---
title: "Dynamics 365 Contact Center vs Customer Service: Which to Buy"
summary: "Dynamics 365 Contact Center vs Customer Service: Contact Center runs voice and digital conversations, Customer Service runs cases. Premium bundles both."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [dynamics-365-contact-center, dynamics-365-customer-service, unified-routing, azure-communication-services, salesforce]
video: KOl05KBJO70
video_title: "What is Dynamics 365 Contact Center? Microsoft's New Cloud Solution"
video_date: 2026-12-07
keypoints:
  - "Dynamics 365 Contact Center handles live voice and digital conversations. Dynamics 365 Customer Service handles cases, knowledge and the service record."
  - "Microsoft describes Contact Center as working with Dynamics 365 Customer Service or with the CRM solution of your choice."
  - "Customer Service Premium combines Customer Service Enterprise with Dynamics 365 Contact Center in one license."
  - "Microsoft's pricing page lists Contact Center at $110 and Customer Service Premium at $195 per user per month, paid yearly."
  - "Azure Communication Services is required for first-party voice and SMS in production, and its pricing is separate from the Dynamics 365 license."
  - "The Salesforce connector syncs Contacts and Accounts from Salesforce into Dataverse. Changes made in Dataverse are not synced back."
faq:
  - q: "Can I use Dynamics 365 Contact Center without Customer Service?"
    a: "Yes. Microsoft calls Contact Center a standalone contact center as a service that works with existing CRMs. For Salesforce there is a connector and an embedded conversation widget, so representatives can take chats and calls from the Salesforce Service Console."
  - q: "Does Customer Service Enterprise include voice and chat channels?"
    a: "No. The pricing page lists unified routing for Enterprise but not the contact center channels. Voice, live chat, messaging and IVR come with Customer Service Premium or with a separate Dynamics 365 Contact Center license."
  - q: "Is there a discount if I add Contact Center to Customer Service Enterprise?"
    a: "Microsoft's pricing page notes discount pricing for Contact Center when it's purchased with Dynamics 365 Customer Service Enterprise. Ask your licensing partner for the actual figure and compare it with the Premium price before you decide."
  - q: "Are voice minutes included in the Contact Center license?"
    a: "No. The pricing page states that Azure Communication Services pricing is separate and not included. Digital messaging capacity is bought through Microsoft Copilot Studio, so budget for both alongside the per-user license."
  - q: "Where do admins configure Contact Center?"
    a: "In the Copilot Service admin center. Microsoft Learn says it's installed automatically in all Dynamics 365 Contact Center organizations and is where you set up unified routing, channels, voice, knowledge articles and experience profiles."
---

Dynamics 365 Contact Center vs Customer Service comes down to conversation versus record. Contact Center is Microsoft's cloud product for live voice and digital conversations: IVR, chat, SMS, social messaging and routing to the right representative. Customer Service is the case management application that stores cases, knowledge and service history. Customer Service Premium bundles both into one license.

Short answer: buy Contact Center alone if you keep Salesforce or another CRM. Buy Customer Service Premium if the same team works cases and live channels. Buy Customer Service Professional or Enterprise if you only work cases.

## What is the difference between Dynamics 365 Contact Center and Customer Service?

Contact Center runs the live conversation; Customer Service keeps the case.

Customer Service is the filing cabinet that holds the customer's story over time. Contact Center is the front desk where calls and messages arrive. On Microsoft's contact center page, Contact Center is "an agentic contact center that works with existing CRMs" with voice, SMS, web, mobile, email and social channels. Microsoft's general availability announcement called it a "standalone Contact Center as a Service (CCaaS) solution."

Customer Service covers case management, knowledge management and, in the Enterprise plan, unified routing, Copilot in Customer Service, analytics and portals. For the case side in detail, see [Dynamics 365 case management](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-case-management-features-licenses-limits/).

| Question | Dynamics 365 Contact Center | Dynamics 365 Customer Service (Enterprise) | Customer Service Premium |
|---|---|---|---|
| Core job | Live voice and digital conversations | Cases, knowledge, service records | Both in one license |
| Voice channel and IVR | Included | Not included | Included |
| Live chat, messaging, social | Included | Not included | Included |
| Unified routing | Included | Included | Included |
| Case management | Through Customer Service or your own CRM | Included | Included |
| Works with Salesforce | Yes, connector and embedded widget | Not documented | Not documented |
| Listed price (user/month, paid yearly) | $110 | $105 | $195 |
| Base Copilot Credit capacity for agents | Not listed | No, credits sold separately | Included |

Prices are from Microsoft's Customer Service pricing page and are marked as informational. Where voice is included, Azure Communication Services is billed separately.

## Do you need Customer Service to use Dynamics 365 Contact Center?

No. Contact Center works with Dynamics 365 Customer Service or with another CRM. Microsoft Learn's system requirements say licensing applies "with Dynamics 365 Customer Service or with the customer relationship management (CRM) solution of your choice."

In practice there are two setups. Contact Center runs together with Dynamics 365 Customer Service, so cases and the conversation share one Dataverse environment. Or Contact Center runs next to a non-Microsoft CRM: the customer record stays where it already lives, and Contact Center handles the conversation. For that second setup, the system requirements add that the requirements of the preferred CRM solution must be met.

### How does Contact Center work with Salesforce?

Microsoft offers two pieces for Salesforce. The connector for Salesforce "helps bring contact and account data from Salesforce into Dataverse," so routing and the conversation view know who the customer is. The embedded conversation widget lets representatives chat or take voice calls "directly from any non-Microsoft customer relationship management (CRM) system," set up in Salesforce as an Open CTI softphone in the Service Console.

The connector has limits you should plan for:

- It syncs the `Contacts` and `Accounts` tables, and Microsoft recommends selecting both.
- Changes made to synced data in Dataverse are not written back to Salesforce. Update in Salesforce only.
- Microsoft recommends keeping the synced data under 10 GB and checking your Salesforce API request limit.
- You need a Contact Center license, admin roles in both systems and a Salesforce license for change data capture.

For other CRMs, the embedded widget works in any web page or application that supports HTML and JavaScript. Data integration beyond that is your own project, for example with [Power Automate](https://www.m365.fm/entity/power-automate/).

## What does Customer Service Premium include?

Customer Service Premium is Customer Service Enterprise plus Dynamics 365 Contact Center. Microsoft's announcement describes it as "a new offer combining Dynamics 365 Customer Service Enterprise with Dynamics 365 Contact Center."

The pricing page lists everything from Enterprise, plus self-service chatbots and IVR, live and persistent chat on messaging and social channels, and a voice channel with inbound routing, conversation summarization and outbound calling. Premium is also the only plan that includes base Copilot Credit capacity for the Customer Intent, Customer Knowledge Management, Case Management and Quality Evaluation agents. In Professional and Enterprise, those agents need Copilot Credits bought separately. If you're unsure how these agents differ from Copilot, see [Dynamics 365 agents vs Copilot](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-agents-vs-copilot-difference/).

## How much does Dynamics 365 Contact Center cost compared to Customer Service?

Microsoft's pricing page lists Dynamics 365 Contact Center at $110 and Customer Service Premium at $195 per user per month, paid yearly. Customer Service Enterprise is listed at $105 and Professional at $50.

The per-user price is not the whole bill. Three items sit on top:

- **Voice:** "Azure Communication Services pricing is separate and not included." [Azure Communication Services](https://www.m365.fm/entity/azure-communication-services/) is required for first-party voice and SMS in production.
- **Digital messaging capacity:** bought through Microsoft Copilot Studio.
- **AI agents:** Copilot Credits, unless Premium's included base capacity covers your volume.

Microsoft also notes discount pricing for Contact Center when bought with Dynamics 365 Customer Service Enterprise licenses. Get that figure before comparing Enterprise plus Contact Center against Premium.

## Contact Center or Customer Service: which should you buy?

Pick by where your customer record lives and which users need channels. Contact Center alone fits teams with a CRM they keep. Premium fits teams that want cases and channels in one Microsoft license.

**My rule of thumb:**

- **You run Salesforce or another CRM and want Microsoft's voice and chat:** Dynamics 365 Contact Center standalone, with the Salesforce connector or embedded widget.
- **You run Customer Service and only some users take calls or chats:** keep Enterprise for back-office case workers and add channel licenses only for frontline representatives. Check the Licensing Guide for the mix.
- **Most of your service team works both cases and live conversations:** Customer Service Premium, because it bundles both and includes base Copilot Credit capacity.
- **You only work cases and need no live voice or chat channels:** Customer Service Professional or Enterprise is enough.

My recommendation: answer one question before you compare prices. Where does your customer information live, and can every representative see the right parts of it during a conversation? A contact center that can't see the customer record just moves the old problem onto a new screen. For how routing and the workspace look in practice, see [Dynamics 365 Omnichannel explained](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-omnichannel-contact-center-explained/).

## Sources

- [Dynamics 365 Customer Service pricing (Microsoft)](https://www.microsoft.com/en-us/dynamics-365/products/customer-service/pricing)
- [Microsoft Dynamics 365 Contact Center is now generally available (Microsoft Dynamics 365 blog)](https://www.microsoft.com/en-us/dynamics-365/blog/?p=191677)
- [Contact center solutions (Microsoft Cloud)](https://www.microsoft.com/microsoft-cloud/contact-center)
- [System requirements for Dynamics 365 Contact Center (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/system-requirements-contact-center)
- [Configure the connector for Salesforce (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/configure-salesforce-connector)
- [Set up the embedded experience in Salesforce (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/set-up-embedded-experience)
- [Use Copilot Service admin center (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/cc-admin-center)
