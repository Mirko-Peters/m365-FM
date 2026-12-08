# SEO metadata

| Field | Value |
|---|---|
| Meta title | Entra Permissions Management Retired: What to Use Now (53 characters) |
| Meta description | Microsoft Entra Permissions Management was retired in 2025. What it did, what happened to your data, and how to find unused cloud permissions today. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/entra-permissions-management/` |
| Main keyword | Microsoft Entra Permissions Management |
| Search intent | Informational with a practical follow-up: "What was Microsoft Entra Permissions Management, is it still available, and what do I use now to find and remove unused permissions in Azure, AWS and Google Cloud?" Audience: identity and cloud security admins who inherit a former deployment, read older guides or videos, or need a multicloud least privilege plan |
| Secondary keywords | Entra Permissions Management retirement, Entra Permissions Management replacement, CIEM Microsoft, Defender for Cloud CIEM, Defender CSPM permissions management, permission creep index, unused permissions AWS Azure GCP, multicloud least privilege, Delinea Privilege Control for Cloud Entitlements |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,872 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Entra Permissions Management retirement October 2025 Defender for Cloud CIEM alternative". Page one mixes Microsoft announcements (Microsoft Entra blog, Defender for Cloud blog, Learn pages on offboarding and on Permissions Management for Defender for Cloud) with vendor pages from CIEM competitors that want former customers (Palo Alto Networks, SailPoint, Delinea).

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Entra blog, end of sale and retirement (April 2025, updated September 2025) | official dates and the two named alternatives | no technical detail, no "what now" for the multicloud work itself |
| Learn "Offboard Permissions Management" | offboarding steps | two different retirement dates on the same page, no cleanup guidance after auto offboarding |
| Defender for Cloud blog and Learn CIEM pages | what continues in Defender CSPM, enablement | do not explain the difference to the retired product |
| Vendor blogs (Palo Alto Networks, SailPoint, Delinea) | migration angle | written to sell their own CIEM |

**Gaps this article fills:** Many guides and videos, including the video for this unit, still describe Entra Permissions Management as a live product. This article explains what it was in plain terms, gives a clean timeline as of December 2026 (including the conflicting dates on Microsoft's own pages), shows the leftover artifacts you should still remove in AWS, Google Cloud and Entra, compares the replacement options, and gives a vendor-neutral process for finding and removing unused permissions across clouds with the tools Microsoft still offers.

---

# Microsoft Entra Permissions Management: Retirement, Replacement and Multicloud Least Privilege Today

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Entra Permissions Management was Microsoft's cloud infrastructure entitlement management (CIEM) product for finding and right-sizing permissions across Azure, AWS and Google Cloud [2]. It is retired. Sales stopped on April 1, 2025, and support ended on November 1, 2025, when remaining tenants were offboarded automatically [3][4]. Microsoft points to two successors: CIEM capabilities in the Defender CSPM plan of Microsoft Defender for Cloud, and its partner Delinea for customers who need a full CIEM product [3][4]. As of December 2026, you cannot buy or deploy Entra Permissions Management.

> **Key takeaways**
> - Entra Permissions Management is gone. Do not follow tutorials that tell you to onboard it [1][3].
> - Microsoft's own pages give two retirement dates. The final date, set in a September 2025 update, is November 1, 2025 [3][4].
> - On retirement, Permissions Management was offboarded and its collected data was deleted [2].
> - Defender for Cloud keeps CIEM in the paid Defender CSPM plan: identity discovery, unused and overprovisioned permissions, and inactive identities across Azure, AWS and Google Cloud [5][6][7][8].
> - Microsoft names Delinea (Privilege Control for Cloud Entitlements) as its partner for an advanced CIEM replacement [3][9].
> - Leftover roles, OIDC apps and the CIEM enterprise app from old deployments can still exist. Clean them up [2].

> **About this unit:** This is unit 18 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Microsoft Entra ID Governance](https://www.m365.fm/learn/course/identity-access-professional/entra-id-governance/) for users and guests. This unit covers permissions in cloud infrastructure across Azure, AWS and Google Cloud. The next unit covers [Global Secure Access and Private Access](https://www.m365.fm/learn/course/identity-access-professional/global-secure-access-private-access/).

## Why this unit is about a retired product

The video for this unit, "Microsoft Entra Permissions Management Simply Explained", explains the product as if you could switch it on today. At the time it was recorded, you could. That is no longer true. Microsoft stopped selling Entra Permissions Management in April 2025 and ended support on November 1, 2025 [3][4].

**Outdated in the video:** any instruction to onboard Azure subscriptions, AWS accounts or Google Cloud projects to Entra Permissions Management, to use its dashboard or to request permissions on demand through it no longer applies. Treat the video as background on what the problem is and how a CIEM tool approaches it. Use the rest of this article for what to do now.

The problem itself did not retire. Cloud identities collect permissions they never use. A developer gets Owner on a subscription "for a week". An AWS role created for a migration keeps full administrator rights. A Google Cloud service account for a pipeline that no longer runs still has editor access. Each of those is an attack path. The search intent behind "Entra Permissions Management" is still real: how do I find and remove unused permissions across clouds?

## What Entra Permissions Management was

Entra Permissions Management was a CIEM product. CIEM stands for cloud infrastructure entitlement management: tools that discover which identities have which permissions in cloud platforms, compare that with what they actually use, and help you remove the rest.

From Microsoft's remaining pages, the product had these traits:

- It covered authorization systems in **Azure, Amazon Web Services and Google Cloud Platform** [2].
- It ran as an enterprise application in Entra called **Cloud Infrastructure Entitlement Management (CIEM)**, with an OIDC app in AWS and Google Cloud environments and data collectors per account, subscription or project [2].
- It offered **continuous discovery of entitlements** to monitor and adjust access rights for both human and machine identities [2].
- It calculated the **Permission Creep Index (PCI)** for multicloud environments, a score that showed how far granted permissions exceeded used permissions. Microsoft names "multicloud PCI" among the features that continue in Defender CSPM [4].
- It included discovery of **high-privilege identities** and their permissions [3][4].

Microsoft gave no technical reason for the retirement. Its announcement says Microsoft reviewed its portfolio to focus on differentiating areas and to partner with the ecosystem on adjacent ones [3].

## Timeline as of December 2026

| Date | Event | Source |
|---|---|---|
| April 1, 2025 | End of sale for new Enterprise Agreement and direct customers; announcement published | [1][3] |
| May 1, 2025 | End of sale for new CSP customers | [3] |
| April 1 to September 30, 2025 | Existing paid customers keep full access | [2][3] |
| September 29, 2025 | Microsoft updates the announcement: retirement moved to November 1, 2025, described as final | [3] |
| October 1, 2025 | Original retirement date, superseded by the update | [2][3][5] |
| November 1, 2025 | Support ends; accounts without an extension request are offboarded automatically | [1][4] |

**Conflict on Microsoft's own pages:** the offboarding page still says the product "is retiring on October 01, 2025" in its body text and "November 1, 2025" in its note [2]. The Defender for Cloud blog uses October 1, 2025 [5]. The later Entra blog posts settle it: November 1, 2025 was the final date [3][4]. For audits and documentation, use November 1, 2025.

## What happened to data and what is left in your clouds

Microsoft's offboarding page says that at retirement "Permissions Management will be automatically offboarded and associated data collection will be deleted" [2]. In practice that means:

- There is no historic Permissions Management data to export as of December 2026. If you needed PCI history or permission analytics for an audit, it is gone unless you exported reports before retirement.
- The automatic offboarding removed the service side. It is worth checking whether it also cleaned up what your teams deployed into AWS, Google Cloud and Entra.

The manual offboarding steps Microsoft published show what an old deployment created [2]:

1. Permissions assigned in AWS, Azure and Google Cloud for the collectors.
2. The OIDC application for AWS and Google Cloud environments.
3. Data collectors for each account, subscription or project.
4. User sign-in to the Cloud Infrastructure Entitlement Management (CIEM) enterprise application.

### Cleanup checklist for former customers

Use this list if your tenant ever ran Entra Permissions Management. It is our recommendation derived from the offboarding steps [2].

| Where | What to look for | Action |
|---|---|---|
| Microsoft Entra admin center, Enterprise applications | An app named Cloud Infrastructure Entitlement Management (CIEM) or similar | Disable sign-in, then delete after confirming no dependency |
| Azure subscriptions and management groups | Role assignments for the Permissions Management collector identity (often Reader at a high scope) | Remove the role assignments |
| AWS accounts | IAM roles and OIDC identity provider created for Permissions Management | Delete the roles and the OIDC provider |
| Google Cloud projects | Workload identity federation pool, service account and roles created for Permissions Management | Remove the bindings and the service account |
| Your documentation | Runbooks that reference PCI dashboards or on-demand permission requests | Replace with the new process below |

Leftover read roles at management group or organization level are exactly the kind of unused permission a CIEM tool is supposed to find. Remove them.

## Replacement options compared

Microsoft named two paths in its announcements [3][4]. Several other security vendors also offer CIEM products and actively target former customers, for example Palo Alto Networks with Cortex Cloud Identity Security [10].

| Option | What you get | Fits when | Watch out |
|---|---|---|---|
| Microsoft Defender for Cloud, Defender CSPM plan, Permissions Management (CIEM) extension | Identity discovery, effective permissions, unused and overprovisioned permissions, inactive identities, recommendations for Azure, AWS and Google Cloud [6][7] | You already use or plan Defender for Cloud and want posture recommendations in one place | Defender CSPM is a paid plan billed per resource [8]; it is a posture tool, not a full CIEM workflow product |
| Delinea Privilege Control for Cloud Entitlements (PCCE) | Microsoft's preferred partner: discovery, remediation, anomaly detection, time-bound access across Azure, AWS and Google Cloud; can be bought through Azure Marketplace [9] | You used advanced CIEM workflows and need a near like-for-like product | Separate vendor and contract; check the current offer with Delinea |
| Other CIEM or CNAPP vendors | Varies by vendor | You already have a CNAPP platform from another vendor | Vendor blogs are written to sell; test against your own accounts |
| Native tools only | Azure RBAC with PIM and access reviews for Azure and Entra roles; AWS IAM Access Analyzer unused access findings (unused roles and permissions) [13]; Google Cloud IAM role recommendations that suggest removing or replacing roles with excess permissions [14] | Small estate, mostly one cloud | No single view across clouds; each tool has its own console and pricing |

For most Microsoft 365 and Azure shops the realistic default is Defender CSPM CIEM for detection, plus PIM and access reviews in Entra for the human admin side. Add Delinea or another CIEM product only if you need request workflows and remediation automation across clouds.

### Questions to answer before you choose

Answer these with the cloud, identity and security teams in one meeting. Each answer points to one row of the table.

- **Which clouds are in scope?** If it is Azure, AWS and Google Cloud, Defender CSPM covers all three [6]. Anything else needs another tool.
- **Did you use on-demand or time-bound permission requests in the old product?** If yes, you need a workflow product such as Delinea PCCE [9]; Defender CSPM gives recommendations, not requests.
- **Who fixes findings?** If findings land in a cloud team backlog, recommendations in Defender for Cloud are enough. If resource owners must approve every change, plan for a workflow.
- **What does the auditor ask for?** If the auditor wants a trend, define your new metric now, because the old PCI history was deleted [2].
- **What do you already pay for?** If Defender CSPM is already on for other posture features, CIEM is a setting, not a new purchase [7].

## Defender for Cloud CIEM: what it does

Microsoft describes CIEM in Defender for Cloud as a capability that "discovers, assesses, and manages identity and access risks across multicloud environments" to enforce least privilege for human and non-human identities [6]. It analyzes identity configurations and usage to find excessive, unused or misconfigured permissions [6]. It is part of the Defender CSPM plan [6].

The Defender for Cloud team said in March 2025 that the Entra Permissions Management retirement "will not affect existing CIEM capabilities in Microsoft Defender for Cloud" and named three use cases that continue: multicloud identity discovery across Azure, AWS and Google Cloud, a permissions gap analysis that compares assigned with used permissions, and inactive identity tracking [5].

### What it assesses

| Cloud | Identities in scope [6] |
|---|---|
| Azure and Entra ID | Entra users, groups and service principals; managed identities |
| AWS | IAM users, roles and groups |
| Google Cloud | IAM users, groups and service accounts |

It also looks at **effective permissions**, meaning what an identity can actually reach, including sensitive or internet-exposed resources [6].

### Recommendations you will see

After you enable the extension, Defender for Cloud shows recommendations such as [6][7]:

- Azure overprovisioned identities should have only the necessary permissions.
- Permissions of inactive identities in your Azure subscription should be revoked.
- AWS overprovisioned identities should have only the necessary permissions.
- Permissions of inactive identities in your AWS account should be revoked.
- GCP overprovisioned identities should have only necessary permissions.
- Permissions of inactive identities in your GCP project should be revoked.

Other recommendations target inactive, guest or blocked accounts with access, admin privileges and MFA for IAM users [6].

## How to enable CIEM in Defender for Cloud

**Prerequisites** [7]:

- Security Admin role at the subscription level for Azure, or at the account or organization level for AWS and Google Cloud.
- AWS accounts and Google Cloud projects connected to Defender for Cloud.
- Defender CSPM enabled on the Azure subscription, AWS account or Google Cloud project.

**Azure** [7]:

1. In the Azure portal, open **Microsoft Defender for Cloud > Environment settings**.
2. Select the subscription.
3. On the Defender CSPM plan, select **Settings**.
4. Turn on **Permissions Management (CIEM)**, select **Continue**, then **Save**.

**AWS** [7]:

1. In **Environment settings**, select the AWS account, then Defender CSPM **Settings**.
2. Turn on **Permissions Management (CIEM)**. Microsoft recommends ingesting AWS CloudTrail logs for more accurate recommendations.
3. Select **Configure access**, choose a deployment method and run the CloudFormation template in AWS.
4. Confirm the stack was updated, select **Review and generate**, then **Update**.

**Google Cloud** [7]:

1. In **Environment settings**, select the GCP project, then Defender CSPM **Settings**.
2. Turn **Permissions Management (CIEM)** on and ingest Google Cloud logging so identities are evaluated.
3. Select **Next: Configure access**, choose the permissions type and deployment method, and run the Cloud Shell or Terraform script.
4. Confirm, select **Review and generate**, then **Update**.

Recommendations appear "within a few hours" [7]. The enablement page does not state a lookback period for activity data; usage-based recommendations depend on the activity logs you connect, which is why CloudTrail and Google Cloud logging matter [7].

## A multicloud least privilege process that works without the old product

Tools find problems. A process removes them. This four-step loop works with Defender CSPM CIEM, with a partner CIEM product or with native tools. It is our recommendation, built on the sources cited in each step.

### 1. Find

- Turn on CIEM in Defender CSPM for every subscription, AWS account and Google Cloud project in scope [7].
- Connect activity logs (CloudTrail, Google Cloud logging) so "unused" means unused, not "unknown" [7].
- For Entra roles and Azure resource roles held by people, use PIM and access reviews. Access reviews of role assignments are created in PIM [11].
- Without Defender CSPM, use the native analyzers per cloud: unused access findings in AWS IAM Access Analyzer and role recommendations in Google Cloud [13][14].

### 2. Decide

Sort findings into three groups:

| Finding | Typical owner | Default decision |
|---|---|---|
| Inactive identity with permissions | Identity team | Revoke, then disable the identity |
| Overprovisioned human identity | Resource owner | Replace with a narrower role; make admin roles eligible through PIM |
| Overprovisioned workload identity (service principal, AWS role, GCP service account) | Application owner | Right-size to used permissions after a test window |

Workload identities need extra care. A pipeline that runs once a quarter can look inactive for 80 days. Ask the owner before you revoke, and keep a rollback note.

### 3. Remove

- Remove permissions in the native console or through infrastructure as code, not by hand in one place and by template in another. If a template redeploys the broad role, the finding comes back.
- For people, prefer eligible over permanent assignments. PIM is covered in [unit 16](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/).
- For app permissions in Microsoft Graph and service principals, see [unit 12 on Graph permissions](https://www.m365.fm/learn/course/identity-access-professional/microsoft-graph-permissions-security/) and [unit 13 on workload identities](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/).

### 4. Prevent

- Recurring access reviews for privileged roles, so new standing access is questioned on a schedule [11].
- Group-based access through access packages with expiration for people who need Azure access, as described in the [previous unit](https://www.m365.fm/learn/course/identity-access-professional/entra-id-governance/). An access package can grant a group that holds an Azure role assignment [12].
- Track the count of open CIEM recommendations per cloud as a monthly metric.

## Worked example: cleaning up after the retirement

**Situation.** A retailer ran Entra Permissions Management from 2023 for 40 Azure subscriptions, 15 AWS accounts and 6 Google Cloud projects. The security team used the PCI dashboard in quarterly reviews. After November 1, 2025, the dashboard disappeared and nobody replaced the process. In autumn 2026 an internal audit asks for evidence of least privilege in cloud infrastructure.

**Step 1: confirm the status.** The team checks the Entra blog announcement and the offboarding page. The product is retired, data was deleted, and old PCI reports are only available as exported files from before retirement [2][3].

**Step 2: clean up leftovers.** In Entra, the CIEM enterprise application still exists with sign-in enabled. In AWS, 15 IAM roles and the OIDC provider created for the collectors are still present. In Azure, a Reader assignment at the root management group for the collector identity remains. All are removed, following Microsoft's offboarding steps as a checklist [2].

**Step 3: pick the replacement.** The company already runs Defender for Cloud. It enables Defender CSPM and the CIEM extension on all Azure subscriptions, connects the AWS accounts and Google Cloud projects, and turns on CloudTrail and Google Cloud logging ingestion [7]. It decides against a separate CIEM product for now because it does not use on-demand permission requests.

**Step 4: first results.** Within hours the recommendations appear [7]. Defender for Cloud flags inactive identities with permissions in 11 subscriptions and overprovisioned roles in AWS. The team reviews them with resource owners:

- 63 inactive identities: permissions revoked, 41 identities disabled.
- 18 overprovisioned AWS roles: 12 right-sized, 6 kept with documented justification.
- 9 Azure Owner assignments for people: converted to eligible assignments in PIM.

**Step 5: evidence.** The auditor gets the list of recommendations, the decisions, the PIM configuration and a recurring access review of Azure Owner assignments created in PIM [11]. The old PCI score is replaced by the number of open CIEM recommendations per cloud, tracked monthly.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Following an old Permissions Management tutorial | Wasted time; the product cannot be onboarded | Check the retirement notice first [1][3] |
| Assuming auto offboarding removed everything | Leftover roles, OIDC providers and the CIEM app stay in your clouds | Run the cleanup checklist above [2] |
| Expecting historic PCI data to be available | Audit evidence is missing | Use exported reports, then start a new baseline in Defender CSPM |
| Enabling CIEM without activity logs | "Unused" findings are less accurate | Ingest CloudTrail and Google Cloud logging [7] |
| Revoking workload identity permissions without the owner | A quarterly job fails silently | Owner sign-off and a test window |
| Treating CIEM as only a cloud team topic | Human admin access stays permanent | Pair CIEM with PIM and access reviews for roles [11] |

## Limits and licensing (as of December 2026)

- **Entra Permissions Management:** not available for purchase or deployment. Support ended November 1, 2025 [3][4].
- **Defender for Cloud:** Foundational CSPM is free; Defender CSPM is paid and billed by the specific resources enabled in your subscriptions or connectors [8]. CIEM is part of Defender CSPM [6]. Check the Defender for Cloud pricing page for current prices.
- **Scope:** Defender CSPM CIEM covers Azure, AWS and Google Cloud [6]. Other clouds or SaaS platforms need other tools.
- **Workflow:** Defender CSPM CIEM gives recommendations. It does not replace an access request and approval process. For people, use entitlement management and PIM in Entra [12].
- **Delinea:** Microsoft's named partner offers PCCE, which can be bought through Azure Marketplace and counted against a Microsoft Azure Consumption Commitment, according to Delinea [9]. Pricing is not public on that page.
- **Documentation drift:** some Microsoft pages still show October 1, 2025 as the retirement date [2][5]. Others show November 1, 2025 [1][3][4].

## FAQ

### Is Microsoft Entra Permissions Management still available?

No. Microsoft stopped selling it on April 1, 2025 (May 1, 2025 for new CSP customers) and ended support on November 1, 2025. Remaining tenants were offboarded automatically [3][4].

### What replaced Microsoft Entra Permissions Management?

Microsoft points to two options: the Permissions Management (CIEM) capabilities in the Defender CSPM plan of Microsoft Defender for Cloud, and its partner Delinea with Privilege Control for Cloud Entitlements for customers who need a full CIEM product [3][4][9].

### What happened to my Entra Permissions Management data?

Microsoft's offboarding page says that at retirement the product was offboarded automatically and the associated data collection was deleted [2]. Only reports you exported before retirement remain.

### Does Defender for Cloud have a Permission Creep Index?

Microsoft's October 2025 announcement says customers using multicloud PCI and high-privilege identity permissions discovery can keep them under the Defender CSPM plan [4]. The current Defender for Cloud CIEM page does not mention PCI by name; it focuses on recommendations for overprovisioned and inactive identities [6].

### How do I find unused permissions in AWS and Google Cloud from Microsoft tools?

Connect the AWS accounts and Google Cloud projects to Defender for Cloud, enable Defender CSPM and the Permissions Management (CIEM) extension, and ingest CloudTrail or Google Cloud logging. Recommendations for overprovisioned and inactive identities appear within a few hours [7].

### What is CIEM?

CIEM stands for cloud infrastructure entitlement management. A CIEM tool discovers which human and workload identities hold which permissions in cloud platforms, compares that with what they actually use, and recommends removing the rest. In Microsoft's portfolio, CIEM now lives in the Defender CSPM plan of Defender for Cloud [6].

### Is CIEM in Defender for Cloud free?

No. Microsoft lists CIEM as part of the Defender CSPM plan, which is paid and billed by the resources you enable. Foundational CSPM is the free tier, as of December 2026 [6][8].

### Do I still need PIM and access reviews if I use CIEM?

Yes. CIEM finds excessive permissions in cloud infrastructure. PIM makes admin roles just in time, and access reviews question role assignments on a schedule [11]. They solve different parts of least privilege.

## Conclusion and next steps

Microsoft Entra Permissions Management is history. It was a multicloud CIEM product for Azure, AWS and Google Cloud, and it was retired on November 1, 2025, with its data deleted. The job it did is still yours. For most Microsoft customers the practical replacement is the CIEM extension in Defender CSPM for detection, combined with PIM, access reviews and access packages in Entra for the human side. Microsoft's partner Delinea, or another CIEM vendor, fits when you need a full request and remediation workflow across clouds.

Start this week:

1. Check whether your tenant ever ran Permissions Management, and remove leftover roles, OIDC providers and the CIEM enterprise app.
2. Enable Defender CSPM and the Permissions Management (CIEM) extension on one subscription, one AWS account and one Google Cloud project.
3. Connect CloudTrail and Google Cloud logging.
4. Review the first recommendations with resource owners and record each decision.
5. Convert permanent human admin assignments into PIM eligible assignments.

Next, continue with [unit 19 on Global Secure Access and Private Access](https://www.m365.fm/learn/course/identity-access-professional/global-secure-access-private-access/). Glossary entries on m365.fm: [Microsoft Entra Permissions Management](https://www.m365.fm/entity/microsoft-entra-permissions-management/), [Microsoft Defender for Cloud](https://www.m365.fm/entity/microsoft-defender-for-cloud/), [least privilege](https://www.m365.fm/entity/least-privilege/), [Azure RBAC](https://www.m365.fm/entity/azure-rbac/), [AWS IAM](https://www.m365.fm/entity/aws-iam/) and [Privileged Identity Management](https://www.m365.fm/entity/privileged-identity-management/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Some pages were served from a cached copy by the fetch tool; dates as shown on the page.

1. Permissions Management for Defender for Cloud (retirement note; last updated April 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/permissions-management/permissions-management-for-defender-for-cloud (S)
2. Offboard Microsoft Entra Permissions Management (last updated April 3, 2025; now archived under Microsoft Learn previous versions). Microsoft Learn. https://learn.microsoft.com/en-us/entra/permissions-management/how-to-offboard-permissions-management (S)
3. Important change announcement: Microsoft Entra Permissions Management end of sale and retirement (April 1, 2025, updated September 29, 2025). Microsoft Entra blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/microsoft-entra-blog/-/4399382 (S)
4. 11 days remaining: Support for Microsoft Entra Permissions Management ends November 1, 2025 (October 2025). Microsoft Entra blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/microsoft-entra-blog/-/4462424 (S)
5. The Future of CIEM in Microsoft Defender for Cloud (March 31, 2025). Microsoft Defender for Cloud blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/microsoftdefendercloudblog/-/4398169 (S)
6. Cloud infrastructure entitlement management (CIEM) in Microsoft Defender for Cloud (last updated June 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/defender-for-cloud/permissions-management (S)
7. Enable Permissions Management (CIEM) in Microsoft Defender for Cloud (last updated August 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/defender-for-cloud/enable-permissions-management (S)
8. What is Cloud Security Posture Management (CSPM) (last updated September 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-cloud-security-posture-management (S)
9. Delinea offering for Microsoft Entra Permissions Management customers. Delinea. https://delinea.com/microsoft-ciem (S)
10. Microsoft Entra Permissions Management to Retire: Why the Time for a Vendor-Neutral CIEM Is Now (August 15, 2025). Palo Alto Networks blog. https://www.paloaltonetworks.com/blog/cloud-security/ciem-essential-mepm-retired/ (S)
11. What are access reviews? (ms.date March 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview (S, read via the MicrosoftDocs/entra-docs source on GitHub)
12. What is entitlement management? (ms.date November 25, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview (S, read via the MicrosoftDocs/entra-docs source on GitHub)
13. IAM Access Analyzer findings. AWS Identity and Access Management User Guide. https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-findings.html (S, Round B, cached copy)
14. Overview of role recommendations. Google Cloud Policy Intelligence documentation. https://docs.cloud.google.com/policy-intelligence/docs/role-recommendations-overview (S, Round B, cached copy)

Competitor pages seen in search results for the competitive analysis (not cited in the article): SailPoint blog on the Entra Permissions Management retirement, nhimg.org article on CIEM strategy, Delinea blog "Transition to PCCE cloud entitlements from Microsoft Entra", Microsoft Q&A threads on CSPM pricing.

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 18 "Permissions across clouds" (modules[17], guides[17] slug `entra-permissions-management`). Video: PLlW1FpBq0k "Microsoft Entra Permissions Management Simply Explained" (14:01). No English summary in `video_seo/en.json.gz` and no German transcript; the video content was not reviewed in detail. The article flags the whole product as retired rather than individual video statements.
- Product status researched today: end of sale April 1, 2025 (CSP May 1, 2025), final retirement November 1, 2025 [3][4]; offboarding page [2] still contains October 1, 2025 in its body, and the Defender blog [5] uses October 1, 2025. Stated in text.
- PCI: described from [4] ("multicloud PCI" continues under Defender CSPM). The original Entra Permissions Management overview page is no longer published, so the PCI definition ("how far granted permissions exceeded used permissions") is a plain-language summary, not a quote. Entra Learn overview could not be retrieved (removed from the entra-docs repository).
- Cleanup checklist: derived from Microsoft's offboarding steps [2]; the exact names of leftover AWS and Google Cloud objects (for example workload identity federation pool) are our assumption of typical deployments and should be checked against old deployment records.
- Our recommendation, not from a source: replacement fit assessment, four-step process, worked example (illustrative company), common mistakes table.
- Volatile: Defender CSPM billing and CIEM feature list, Delinea offer. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 12 sources opened today (Microsoft Learn and Microsoft Tech Community via WebFetch, two Learn pages via the entra-docs source on GitHub, Delinea and Palo Alto Networks pages via WebFetch). No source article existed for this course.
- Internal links: course page (3x), units 17 (previous), 19 (next), 12, 13 and 16 (slugs from `artikel-slugs.txt`; written in parallel); entities microsoft-entra-permissions-management, microsoft-defender-for-cloud, least-privilege, azure-rbac, aws-iam, privileged-identity-management, mirko-peters (verified in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 3,761.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Retirement dates confirmed in the Entra blog announcement [3]: end of sale April 1, 2025 (EA/direct), May 1, 2025 (CSP); retirement moved on September 29, 2025 from October 1 to November 1, 2025, "final", with auto-offboarding. Text correct.
- Replacement confirmed: Defender CSPM keeps CIEM (high-privilege discovery, PCI) [3]; Delinea named as partner; the product name PCCE comes from Delinea [9].
- Offboarding page [2] now archived under Microsoft Learn previous versions; still shows October 1 in body and November 1 in note. Source label updated.
- Defender CIEM enablement steps, roles and "within a few hours" confirmed [7].

### Round B: critic/SEO/expert 2026-12-08

- Search intent ("is it still available, what now") answered in the short answer; no change needed.
- Timeline table sorted chronologically (September 29 update before the superseded October 1 date).
- Expert gap closed: the "native tools only" option now names AWS IAM Access Analyzer unused access findings [13] and Google Cloud IAM role recommendations [14]; also added to step 1 of the process. Two sources added (opened as cached copies via WebFetch; direct access blocked by the proxy).
- Added FAQ "What is CIEM?" (now 8 FAQs).
- Checked: meta title 53, meta description 148 characters; course page linked 2x; prev (unit 17) and next (unit 19) links correct.
- Word count (`wc -w`, H1 to end of conclusion): 3,872. No exam codes, no certification names, no em dashes, no YouTube links.
