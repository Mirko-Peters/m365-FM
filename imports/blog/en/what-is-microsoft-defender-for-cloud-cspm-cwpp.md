---
title: "What Is Microsoft Defender for Cloud? CSPM, CWPP, Secure Score"
summary: "Microsoft Defender for Cloud is Microsoft's CNAPP: posture management, workload protection and DevOps security for Azure, AWS, GCP and on-premises servers."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [microsoft-defender-for-cloud, cloud-security-posture-management, secure-score, microsoft-defender-for-servers, microsoft-defender-for-storage, microsoft-defender-for-endpoint]
video: x6kTO1dqf1Q
video_title: "Microsoft Defender for Cloud Explained: Secure Your Entire Setup"
video_date: 2026-10-20
keypoints:
  - "Microsoft Defender for Cloud is a Cloud Native Application Protection Platform (CNAPP) that combines posture management, DevOps security and workload protection."
  - "It covers Azure, AWS, GCP, hybrid and on-premises resources, plus Azure DevOps, GitHub and GitLab pipelines."
  - "Foundational CSPM is free and includes asset inventory, secure score, security recommendations and the Microsoft Cloud Security Benchmark."
  - "Attack path analysis, risk prioritization and regulatory compliance assessments need the paid Defender CSPM plan."
  - "Only built-in Microsoft Cloud Security Benchmark recommendations affect secure score, and recommendations flagged as Preview don't count."
  - "Workload protection comes as separate Defender plans, for example Defender for Servers, Storage, Containers, Databases, Key Vault and APIs."
  - "Defender for Cloud can only report on subscriptions, cloud accounts and servers you have connected, so coverage is the first thing to check."
faq:
  - q: "Is Microsoft Defender for Cloud free?"
    a: "Partly. Microsoft Learn describes Foundational CSPM as available at no cost, with asset inventory, secure score, recommendations and the Microsoft Cloud Security Benchmark. Defender CSPM and the workload protection plans such as Defender for Servers or Defender for Storage are paid plans. Check Microsoft's official pricing page for current rates."
  - q: "Why does my secure score differ between the Azure portal and the Defender portal?"
    a: "They are two different models. The Azure portal shows the classic secure score as a percentage based on healthy and unhealthy resources per control. The Defender portal shows the risk-based Cloud Secure Score from 0 to 100, which also weighs asset risk factors such as internet exposure and asset criticality. Microsoft states the two values aren't comparable."
  - q: "How often does Defender for Cloud update the secure score?"
    a: "Microsoft Learn says each security control is calculated every eight hours for each Azure subscription and each AWS or GCP connector. Recommendations inside a control update more often, so resource counts and the score can briefly disagree after you fix something."
  - q: "Does Defender for Cloud replace Defender for Endpoint on my servers?"
    a: "No, it uses it. Defender for Servers Plan 1 and Plan 2 integrate Defender for Endpoint for endpoint detection and response, vulnerability scanning and software inventory. Defender for Endpoint sees what happens inside the operating system, while Defender for Cloud adds the cloud context: network exposure, configuration and connected resources."
  - q: "Can Defender for Cloud protect AWS and GCP without moving workloads to Azure?"
    a: "Yes. You connect AWS accounts and GCP projects to Defender for Cloud, and posture recommendations and supported workload plans then cover those resources in place. Microsoft notes that over 200 AWS and GCP recommendations started counting toward secure score on June 30, 2026, so a score drop around then can reflect wider coverage rather than new risk."
---

Microsoft Defender for Cloud is a Cloud Native Application Protection Platform (CNAPP) that checks how securely your cloud resources are configured, detects threats against running workloads and tells you what to fix first. It covers Azure, AWS, Google Cloud and on-premises servers in one view. It is not an antivirus for laptops; that job belongs to Defender for Endpoint.

The name confuses many people because nearly every Microsoft security product carries "Defender". A simple picture helps: Defender for Endpoint guards one room (a device), Defender for Cloud inspects the building around it (subscriptions, networks, storage, identities and the paths between them).

## What does Microsoft Defender for Cloud do?

Microsoft Defender for Cloud does three jobs: posture management, workload protection and DevOps security. Microsoft Learn describes these pillars as follows:

- **Cloud security posture management (CSPM)** checks and improves the security posture of cloud resources, for example open management ports, missing encryption or overly wide access.
- **Cloud workload protection (CWPP)** defends workloads such as virtual machines, containers, storage, databases and serverless functions from threats.
- **DevSecOps** manages code-level security across Azure DevOps, GitHub and GitLab pipelines.

In short: CSPM finds configuration weaknesses so you can fix them before an attacker exploits them. CWPP defends running workloads and detects threats against them.

A recommendation flags a misconfiguration ("this door is unlocked"). A security alert reports an active threat ("someone is trying the door"). That difference decides who acts: the resource owner fixes recommendations, the security team investigates alerts.

| Area | Question it answers | Main features | Plan |
|---|---|---|---|
| Foundational CSPM | How is my setup configured? | Asset inventory, secure score, recommendations, Microsoft Cloud Security Benchmark | Free |
| Defender CSPM | Which weaknesses actually lead somewhere? | Attack path analysis, risk prioritization, security explorer, regulatory compliance assessments, governance rules, agentless scanning | Paid |
| Workload protection (CWPP) | Is something attacking my workloads? | Threat detection and alerts per workload type | Paid, one plan per workload |
| DevOps security | Is insecure code or config on its way to production? | Pipeline and repository findings | Basic findings free, advanced features in Defender CSPM |

## How does secure score work in Defender for Cloud?

Secure score aggregates security findings into one number: the higher the score, the lower the identified risk. When you turn on Defender for Cloud, the Microsoft Cloud Security Benchmark (MCSB) is applied to the subscription by default, and only its built-in recommendations affect the score.

There are now two scores. The classic secure score in the Azure portal is a percentage built from security controls; a control's points rise only when you remediate every recommendation in it for the affected resources. The risk-based Cloud Secure Score in the Defender portal ranges from 0 to 100 and weighs each asset's risk factors, such as internet exposure and data sensitivity, plus its business criticality. Microsoft states the two models use different calculations and can't be compared.

Three details explain most "why didn't my score move?" questions:

1. Recommendations flagged as **Preview** don't count until they are generally available.
2. Each control is recalculated every eight hours per Azure subscription or AWS/GCP connector.
3. Since June 30, 2026, over 200 AWS and GCP recommendations count toward secure score, which can lower scores in multicloud tenants without anything getting worse.

My rule of thumb: a score of 100 only means the checks inside the score look healthy. Use the score for direction and the recommendations behind it for the actual work. For the Microsoft 365 counterpart, see the [Microsoft Secure Score entity](https://www.m365.fm/entity/secure-score/).

## What is attack path analysis in Defender for Cloud?

Attack path analysis shows the series of steps an attacker could use to get from an exposed entry point to a valuable asset. Microsoft Learn says it uses the cloud security graph to find exploitable entry points outside your organization and the steps toward your vital assets.

A typical path: a VM with a public IP and open SSH, a managed identity on that VM with broad permissions, and a database with sensitive data that identity can read. Each finding alone looks moderate; the chain is what makes it urgent. An attack path is a possibility, not proof that someone used it.

Attack path analysis is part of the paid **Defender CSPM** plan and needs either agentless scanning for VMs or the vulnerability assessment capability of Defender for Servers. In my experience, fixing the shared link in several paths, often one identity or one public endpoint, removes more risk than working through findings one by one.

## Which workload protection plans does Defender for Cloud offer?

Workload protection is sold as separate Defender plans, so you turn on protection per resource type instead of one switch for everything. Microsoft Learn lists plans including Defender for Servers, Containers, Storage, App Service, Databases, Key Vault, Resource Manager and APIs, plus AI services protection.

- **Defender for Servers Plan 1** focuses on endpoint detection and response through the Defender for Endpoint integration, including vulnerability scanning and software inventory.
- **Defender for Servers Plan 2** adds agentless vulnerability and malware scanning, file integrity monitoring, just-in-time VM access and Azure network-layer threat detection. Details are in [Defender for Servers plans, setup and licensing](https://www.m365.fm/community/u/mirko-p/blog/defender-for-servers-plans-setup-and-licensing/).
- **Defender for Storage** analyzes activity on Blob Storage, Azure Files and Data Lake Storage, detects suspicious access such as misuse of overly permissive SAS tokens, and can scan uploaded blobs for malware.

Just-in-time VM access keeps RDP and SSH ports closed by default. In Azure, Defender for Cloud makes sure deny-all inbound rules exist for the selected ports in the network security group and Azure Firewall. When an approved user requests access, it allows inbound traffic from the relevant IP address or range for the specified time, then restores the NSGs to their previous state. JIT is part of Defender for Servers Plan 2 and works for Azure and AWS VMs.

My recommendation: enable workload plans with a reason. Production servers with business data and storage accounts that accept uploads usually come first; short-lived test systems without sensitive data can wait.

## How do you get started with Microsoft Defender for Cloud?

Start with coverage, not with the recommendation list. Defender for Cloud can only report on subscriptions, AWS accounts, GCP projects and servers you have connected. Every forgotten subscription is a blind spot that the dashboard won't warn you about.

1. List your Azure subscriptions, AWS accounts, GCP projects and on-premises servers, and compare that list with the asset inventory. For servers outside Azure, follow [onboarding non-Azure servers with Azure Arc](https://www.m365.fm/community/u/mirko-p/blog/onboard-non-azure-servers-defender-for-cloud-azure-arc-securely/).
2. Review secure score and fix recurring patterns first: public exposure, open management ports, missing updates, overly broad identities.
3. Turn on workload plans for the resources that carry real risk.
4. Give every recommendation an owner and review progress on a fixed schedule.

Regulatory compliance in Defender CSPM maps your resources to standards such as CIS Controls v8.1, NIST SP 800-53, ISO/IEC 27001:2022, PCI DSS v4.0.1 and HIPAA. It shows which controls fail and which resources cause it. Controls that can't be assessed automatically appear grayed out, so a green dashboard doesn't replace an audit or certification. Defender for Cloud also integrates with the Defender XDR portal for unified posture management and SOC experiences, and Microsoft is expanding it into the Defender portal, where the risk-based Cloud Secure Score already lives. More terms and related articles are collected on the [Microsoft Defender for Cloud entity page](https://www.m365.fm/entity/microsoft-defender-for-cloud/).

## Sources

- [Microsoft Learn: What is Microsoft Defender for Cloud?](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Microsoft Learn: Cloud Security Posture Management (CSPM)](https://learn.microsoft.com/azure/defender-for-cloud/concept-cloud-security-posture-management)
- [Microsoft Learn: Secure score in Defender for Cloud](https://learn.microsoft.com/en-us/azure/defender-for-cloud/secure-score-security-controls)
- [Microsoft Learn: Attack path analysis](https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-attack-path)
- [Microsoft Learn: Defender for Servers overview](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-servers-overview)
- [Microsoft Learn: Just-in-time machine access](https://learn.microsoft.com/en-us/azure/defender-for-cloud/just-in-time-access-overview)
- [Microsoft Learn: Introduction to Defender for Storage](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-storage-introduction)
- [Microsoft Learn: Regulatory compliance standards](https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-regulatory-compliance-standards)
