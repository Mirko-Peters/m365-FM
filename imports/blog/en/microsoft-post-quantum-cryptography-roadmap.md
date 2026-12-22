---
title: "Microsoft Post-Quantum Cryptography Roadmap: What Admins Do Now"
summary: "Microsoft's post-quantum cryptography roadmap now targets 2029 for products and services. What ships in Windows today and what admins should do first."
status: approved
publish: true
author: mirko-p
date: 2026-12-21
render: v2
topics: [post-quantum-cryptography, harvest-now-decrypt-later, cryptographic-agility, active-directory-certificate-services, windows-server]
video: CveKzHrePmQ
video_title: "Why AI Governance Is Failing: The Quantum Computing Shift"
video_date: 2026-12-10
keypoints:
  - "The Microsoft Quantum Safe Program coordinates the move of Microsoft products and services to post-quantum cryptography (PQC)."
  - "In August 2025 Microsoft targeted early adoption by 2029 and a complete transition by 2033, two years before the 2035 deadline most governments set."
  - "In June 2026 Microsoft accelerated the program, with the goal of transitioning products and services to PQC by 2029."
  - "ML-KEM and ML-DSA are generally available through CNG and certificate functions in Windows 11 24H2, 25H2 and Windows Server 2025."
  - "AD CS can issue ML-DSA certificates on Windows Server 2025 with the 2026-05 security update; ML-KEM and composite certificates are planned for phase 2."
  - "Microsoft's customer guidance is inventory-first: align on strategy, design for crypto-agility, keep a living cryptographic inventory and adopt TLS 1.3."
faq:
  - q: "Do I need a quantum computer to start a post-quantum migration?"
    a: "No. Post-quantum cryptography runs on classical hardware. ML-KEM and ML-DSA already run through CNG on Windows 11 24H2 and Windows Server 2025. The migration is about replacing RSA and ECC dependencies, not buying quantum hardware."
  - q: "Should I issue pure ML-DSA certificates or composite certificates?"
    a: "A pure certificate needs every relying party in the chain to understand ML-DSA. A composite certificate carries a classical and a post-quantum signature, and stays secure while either algorithm holds. In AD CS, composite ML-DSA is still planned for phase 2, so test pure ML-DSA in a lab PKI first."
  - q: "Will Microsoft 365 move to post-quantum cryptography automatically?"
    a: "Microsoft lists Microsoft 365 in the third phase of its roadmap, together with Windows, Azure, data platforms, AI services and networking. Microsoft handles the service side. Your clients, devices, certificates, custom apps and third-party integrations are still your job."
  - q: "Do old CSP-based keys work with post-quantum algorithms in AD CS?"
    a: "No. Microsoft Learn states that all PQC algorithms in AD CS require CNG key storage providers and that legacy CSPs are not supported. A CA still running on a CSP needs a key storage migration before it can issue PQC certificates."
  - q: "Which data should get quantum-safe protection first?"
    a: "Data that must stay confidential for many years: contracts, health records, intellectual property, M&A material. Attackers can record encrypted traffic today and decrypt it once quantum computers are strong enough. Short-lived data carries far less of that risk."
---

Microsoft's post-quantum cryptography roadmap targets 2029 to move Microsoft products and services to post-quantum cryptography (PQC). The June 2026 update accelerates the August 2025 plan, which set early adoption by 2029 and a full transition by 2033. ML-KEM and ML-DSA already ship in Windows 11 and Windows Server 2025. For admins, the work starts now with a cryptographic inventory, crypto-agility and TLS 1.3.

The video behind this post argues that governance built for classical systems breaks once quantum computing arrives. I won't guess at quantum hardware dates. The cryptography is the part you can act on today, and there Microsoft has published dates, products and recommendations.

## Microsoft post-quantum cryptography timeline at a glance

| Date | Milestone |
|---|---|
| August 2025 | Roadmap published: early adoption by 2029, full transition by 2033 |
| November 2025 | ML-KEM and ML-DSA generally available in Windows 11 24H2/25H2 and Windows Server 2025 (CNG, certificate functions) |
| Earlier in 2026 | Hybrid post-quantum key exchange added to the Windows TLS stack |
| May 2026 | AD CS on Windows Server 2025 can issue ML-DSA certificates (2026-05 security update) |
| June 2026 | Microsoft accelerates the program: products and services to PQC by 2029 |
| October 2026 | Windows TLS adds pure post-quantum key exchange and authentication |
| 2029 | Target for Microsoft products and services |
| 2033 | Original target for a complete transition (2025 plan) |

## What is the Microsoft Quantum Safe Program?

The Microsoft Quantum Safe Program (QSP) is Microsoft's company-wide effort to move Microsoft, its customers and partners to quantum-resistant cryptography. Its first priority covers Microsoft's own first- and third-party services, supply chain and ecosystem. Microsoft says Charlie Bell, Executive Vice President for Microsoft Security, outlined the vision that led to the program. Microsoft is also incorporating PQC requirements into its Secure Future Initiative (SFI).

[Post-quantum cryptography](https://www.m365.fm/entity/post-quantum-cryptography/) means public-key algorithms designed to resist attacks from quantum computers, while running on ordinary hardware. The two you will see first in Microsoft products are:

- **ML-KEM** (FIPS 203): key encapsulation, the replacement for RSA and ECDH key exchange.
- **ML-DSA** (FIPS 204): digital signatures, the replacement for RSA and ECDSA signatures.

## What does the Microsoft post-quantum cryptography roadmap say?

In short: Microsoft plans to run its products and services on post-quantum cryptography by 2029. The August 2025 roadmap set early adoption by 2029 and a completed transition by 2033. In June 2026 Microsoft accelerated it, stating the goal to transition products and services to PQC by 2029.

The 2025 plan has three phases:

| Phase | Scope | Examples Microsoft names |
|---|---|---|
| 1. Foundational security components | Core crypto libraries | SymCrypt, ML-KEM and ML-DSA through CNG and certificate functions |
| 2. Core infrastructure services | Identity, keys, signing | Microsoft Entra authentication, key and secret management, signing services |
| 3. All services and endpoints | Everything customers touch | Windows, Azure, Microsoft 365, data platforms, AI services, networking |

The June 2026 update by Mark Russinovich explains why: quantum computers could arrive "sooner than previously expected". It also notes that US and French guidance from June 2026 calls for quantum-safe cryptography in certain high-risk systems as early as 2030. The post sets three priorities: TLS 1.3 as the network baseline for hybrid and post-quantum key exchange, crypto-agility for data at rest, and protecting trust chains such as code signing, certificates and update pipelines.

What the roadmap does not cover: the dates are Microsoft's commitments for its own stack. They do not migrate your line-of-business apps, your on-premises PKI or your vendors.

## Why does harvest now, decrypt later matter for Microsoft 365 data?

[Harvest now, decrypt later](https://www.m365.fm/entity/harvest-now-decrypt-later/) means attackers record encrypted data today and decrypt it once quantum computers can break RSA or ECC. Data with a long confidentiality lifetime is at risk now, even though no such computer exists yet.

Microsoft's June 2026 post says organizations are prioritizing exactly that data. The AD CS documentation adds a second angle: root CA and code-signing certificates issued today must stay trustworthy for their full validity period. For example, a root CA created in 2026 with a 20-year lifetime must stay trustworthy until 2046.

## Which post-quantum features are available in Windows today?

ML-KEM and ML-DSA are generally available in Windows 11 (24H2 and 25H2) and Windows Server 2025 through CNG and the certificate functions, since the November 2025 update. Microsoft also announced general availability of PQC support in .NET 10.

### Can Active Directory Certificate Services issue post-quantum certificates?

Yes, for ML-DSA. According to Microsoft Learn, [AD CS](https://www.m365.fm/entity/active-directory-certificate-services/) supports ML-DSA as phase 1 on Windows Server 2025 with the 2026-05 security update (KB5087539) or later. Clients need Windows 11 24H2 or 25H2 with the 2025-10 non-security update (KB5067036) or later.

| Algorithm | Purpose | AD CS status |
|---|---|---|
| ML-DSA | Digital signatures | Available (phase 1) |
| ML-KEM | Key encapsulation | Planned (phase 2) |
| Composite ML-DSA | Classical + PQ signatures | Planned (phase 2) |
| Composite ML-KEM | Classical + PQ key encapsulation | Planned (phase 2) |

One detail stops many test labs: all PQC algorithms require CNG key storage providers. Legacy CSPs are not supported.

### Does Windows TLS support post-quantum key exchange?

Yes. Microsoft states that Windows added hybrid post-quantum key exchange to its TLS stack earlier in 2026, and the October 2026 security update adds pure post-quantum key exchange and authentication. Support covers Windows 11 24H2 and later and Windows Server 2025. Microsoft recommends starting with hybrid key exchange and using pure ML-KEM only where requirements call for it.

## What should Microsoft 365 and Azure admins do first?

Start with an inventory, not with algorithms. Microsoft calls its approach inventory-first, and its "what to do now" list reads:

1. **Align on strategy**: name an owner, scope and milestones for a multi-year transition.
2. **Design for change**: build [cryptographic agility](https://www.m365.fm/entity/cryptographic-agility/) into new systems, with configurable algorithms and no hard-coded crypto.
3. **Begin with inventory**: create and maintain a living cryptographic inventory to find, prioritize and modernize dependencies.
4. **Modernize protocols**: adopt TLS 1.3 across clients and servers.

My rule of thumb for the inventory: list every place where RSA or ECC keys live longer than three years. That usually means CA hierarchies, code-signing keys, VPN and Wi-Fi certificates, app registrations with certificate credentials, and customer-managed keys. If you run cloud certificates, [Microsoft Cloud PKI explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-cloud-pki-explained/) covers where those keys sit; for keys in Azure, see [what is Azure Key Vault](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-key-vault-tiers-costs-access/).

My recommendation: build a lab AD CS on Windows Server 2025, issue an ML-DSA test certificate and see which of your apps, appliances and VPN gateways reject it. That test tells you more about your real timeline than any roadmap. Then ask every vendor that touches sensitive data for its post-quantum roadmap, in writing.

## Sources

- [Microsoft advances quantum-safe security as the risk timeline shifts (Microsoft Security Blog, June 2026)](https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/)
- [Quantum-safe security: Progress towards next-generation cryptography (Microsoft Security Blog, August 2025)](https://www.microsoft.com/security/blog/2025/08/20/quantum-safe-security-progress-towards-next-generation-cryptography/)
- [Post-quantum cryptography in AD CS overview (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/post-quantum-cryptography-overview)
- [Post-quantum cryptography APIs now generally available on Microsoft platforms (Microsoft Tech Community)](https://techcommunity.microsoft.com/t5/microsoft-security-community/post-quantum-cryptography-apis-now-generally-available-on/ba-p/4469093)
- [Preparing for a post-quantum future with TLS in Windows (Microsoft Tech Community)](https://techcommunity.microsoft.com/blog/microsoft-security-blog/preparing-for-a-post-quantum-future-with-tls-in-windows/4572619)
