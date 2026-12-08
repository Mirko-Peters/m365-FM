---
title: "Microsoft Cloud PKI Explained: What It Is and When to Use It"
summary: "Microsoft Cloud PKI is Intune's managed certificate authority: it issues, renews and revokes device certificates for Wi-Fi and VPN without on-premises servers."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [cloud-pki, intune, certificate-authority, simple-certificate-enrollment-protocol, active-directory-certificate-services, zero-trust]
video: hYjXk07tVNA
video_title: "Microsoft Cloud PKI   Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Microsoft Cloud PKI is a cloud service in Intune that issues, renews and revokes certificates for Intune-managed devices without on-premises servers or connectors."
  - "It replaces an on-premises certificate authority, NDES and the Intune Certificate Connector for certificates delivered to managed devices."
  - "Cloud PKI supports Windows, macOS, iOS/iPadOS and Android devices that are enrolled in Intune and support the SCEP certificate profile."
  - "A tenant can have up to three CAs in total, counting Cloud PKI root CAs, Cloud PKI issuing CAs and bring-your-own-CA issuing CAs."
  - "Extended key usages can't be edited after a CA is created. Adding a purpose later means creating a new CA."
  - "CAs created during a trial use software-backed keys and stay that way after purchase. Licensed CAs use Azure Managed HSM keys."
faq:
  - q: "Can I keep my existing on-premises root CA and still use Cloud PKI?"
    a: "Yes. With bring your own CA (BYOCA), you anchor a Cloud PKI issuing CA to a private CA such as Active Directory Certificate Services. Your devices then receive certificates from Intune while relying parties keep trusting the root you already have. The BYOCA issuing CA counts toward the limit of three CAs per tenant."
  - q: "Does Cloud PKI work for devices that are not enrolled in Intune?"
    a: "No. Microsoft Learn states that devices must be enrolled in Intune and that the platform must support the Intune SCEP certificate profile. Unmanaged personal devices, servers and network appliances need certificates from another source."
  - q: "How quickly does a revoked Cloud PKI certificate stop working?"
    a: "Intune hosts the CRL distribution point for each CA. The CRL is updated with every revocation, is valid for seven days and is republished every 3.5 days. How fast a Wi-Fi controller or VPN gateway reacts depends on how often that relying party downloads the CRL, so check its cache settings."
  - q: "Can I try Cloud PKI before buying it?"
    a: "Yes. Intune add-on trials run for 90 days for up to 250 users and are started under Tenant administration > Intune add-ons. Treat trial CAs as a lab only: their keys are software-backed and can't be converted to HSM-backed keys after you buy a license."
---

Microsoft Cloud PKI is a managed certificate authority service inside Microsoft Intune. It issues, renews and revokes certificates for Intune-managed Windows, macOS, iOS/iPadOS and Android devices, so those devices can prove their identity to Wi-Fi, VPN and internal apps. You don't run a CA server, NDES or a certificate connector yourself.

Use Cloud PKI when you need client certificates on managed devices and don't want to run that infrastructure yourself. This guide covers what it replaces, how a device gets a certificate, where it doesn't fit, the three CA settings you can't change later, and which licenses include it.

## What is Microsoft Cloud PKI?

Microsoft Cloud PKI is a cloud-based public key infrastructure (PKI) for Intune-managed devices. Microsoft Learn describes it as a dedicated PKI for your organization "without requiring any on-premises servers, connectors, or hardware."

A few terms make the rest clear:

- **Certificate:** a signed file that binds an identity (a device or user) to a public key. Think of it as a company ID badge.
- **Private key:** the secret that proves the device owns the certificate. With Cloud PKI, the private key is created on the device and never leaves it.
- **Certificate authority (CA):** the trusted badge maker. Cloud PKI uses a two-tier hierarchy: a root CA at the top and an issuing CA that signs the device certificates.
- **SCEP:** the Simple Certificate Enrollment Protocol. Each Cloud PKI issuing CA gets a cloud registration authority that accepts SCEP requests and validates that they come from an enrolled, managed device.

Microsoft names VPN, Wi-Fi, email, web and device identity as use cases. See the [Cloud PKI entity page](https://www.m365.fm/entity/cloud-pki/) for related topics.

## What does Cloud PKI replace?

Cloud PKI replaces an on-premises certificate authority, the NDES server and the Intune Certificate Connector for certificates that go to Intune-managed devices. Microsoft also positions it to reduce workloads on [Active Directory Certificate Services](https://www.m365.fm/entity/active-directory-certificate-services/).

| Area | Traditional PKI with Intune | Microsoft Cloud PKI |
|---|---|---|
| Root and issuing CA | Your Windows servers (ADCS) | Hosted by Microsoft in Intune |
| Certificate requests | NDES server plus Intune Certificate Connector | Cloud registration authority per issuing CA |
| Remote devices | Reverse proxy and firewall rules to reach NDES | SCEP URL in the *.manage.microsoft.com namespace |
| CA key protection | Your own HSM or software keys | Azure Managed HSM for licensed CAs |
| CRL and AIA | You publish and keep them reachable | Hosted by Intune |
| Who can get a certificate | Depends on your connector and template setup | Intune-enrolled devices only |

My rule of thumb: if the only reason your ADCS servers exist is Wi-Fi or VPN certificates for managed laptops and phones, Cloud PKI is worth a pilot. If ADCS also serves web servers, domain controllers or appliances, keep it and consider anchoring Cloud PKI to it.

## How does a device get a Cloud PKI certificate?

Intune delivers the trust chain first, then the device requests its own certificate through SCEP.

1. A trusted certificate profile installs the root CA certificate, and another installs the issuing CA certificate, on each platform.
2. A SCEP certificate profile points the device to the issuing CA's SCEP URI. Learn says to leave the `{{CloudPKIFQDN}}` placeholder as-is; Intune replaces it.
3. The device creates its private key locally and sends a certificate signing request (CSR). The private key never leaves the device.
4. The registration authority checks that the request comes from an enrolled, managed device. The SCEP challenge is encrypted and signed with Intune's SCEP RA keys.
5. The issuing CA signs the certificate and the device installs it. Renewal follows the same path.

Every relying party must trust the chain. Microsoft states that the Cloud PKI root and issuing CA certificates "must be installed on all relying parties," which means your RADIUS server, Wi-Fi controller or VPN gateway too. This is where most pilots stall: the device side works, but the network team hasn't imported the chain. More on the profile types in the [SCEP entity page](https://www.m365.fm/entity/simple-certificate-enrollment-protocol/).

## Where does Microsoft Cloud PKI not fit?

Cloud PKI only issues certificates to devices enrolled in Intune on supported platforms, and those devices must support the Intune SCEP certificate profile. Microsoft describes the SCEP profile as requesting a client authentication certificate for scenarios such as Wi-Fi and VPN access.

That rules out several common needs:

- Certificates for web servers, VPN gateways, load balancers or other servers. Microsoft doesn't list this as a limit in so many words, but it follows from the rules above: the SCEP profile requests a client authentication certificate, and only Intune-enrolled devices can get one.
- Unmanaged or personal devices that aren't enrolled in Intune.
- Systems without a connection to Intune.
- Tenants that require a data residency option, which Microsoft says isn't currently available for Cloud PKI.
- DoD cloud environments (GCC High is supported).

Learn also states that 1024-bit keys and SHA-1 aren't supported, and the **Any Purpose** extended key usage can't be used.

## Which Cloud PKI decisions can't you change later?

Three settings are fixed once you create a CA, so decide them before you click **Create** under **Tenant administration > Cloud PKI**.

**Extended key usages.** Microsoft Learn states you can't edit CA properties after creation and that adding another EKU later means creating a new CA. Root EKUs are a superset of the issuing CA's EKUs. Pick client authentication for Wi-Fi and VPN, and add any purpose you can foresee.

**Validity and key size.** Root CAs run for 5, 10, 15, 20 or 25 years, issuing CAs for 2, 4, 6, 8 or 10 years and never longer than the root. Custom periods require Microsoft Graph. The root CA offers three key and hash pairs: RSA-2048 with SHA-256, RSA-3072 with SHA-384, or RSA-4096 with SHA-512. This choice caps the key size and hash that SCEP profiles can use.

**Trial versus licensed keys.** CAs created during a trial use software-backed keys. You can keep using them after buying a license, but they can't be converted to HSM-backed keys. With only three CAs per tenant, a test hierarchy built during the trial can block your production design.

My recommendation: during a trial, create only the CAs you are willing to keep in production, and write down the EKUs and validity you need before the first click.

## Do you need a separate license for Microsoft Cloud PKI?

Usually yes. The Cloud PKI documentation says the feature "requires a subscription in addition to Microsoft Intune Plan 1 or Plan 2". Intune Plan 2 alone doesn't include it. Microsoft's Intune pricing page names three ways to get Cloud PKI:

- **Standalone add-on:** Cloud PKI can be licensed on its own.
- **Microsoft Intune Suite:** the Suite includes Cloud PKI along with the other advanced capabilities.
- **Microsoft 365 E5:** starting July 2026, Microsoft 365 E5 customers get Cloud PKI. Microsoft 365 E3 gets Remote Help, Advanced Analytics and Plan 2 capabilities, but not Cloud PKI.

The general Intune add-ons page only says that advanced capabilities come through Plan 2, the Intune Suite and "select Microsoft 365 bundles". It doesn't say which bundle includes which capability, so use the pricing page for that. Check which licenses your tenant actually has in the Microsoft 365 admin center before you design around Cloud PKI.

## Where should you start with Cloud PKI?

Start with one problem, such as a shared Wi-Fi password or a VPN that prompts too often. Pick a pilot group of enrolled devices, create the root and issuing CA, deploy the trusted and SCEP profiles to the same groups, and configure the Wi-Fi or VPN side with the network owner in the same change. Certificate-based device trust fits a [Zero Trust](https://www.m365.fm/entity/zero-trust/) approach, and if you're still moving device policies away from Group Policy, see [Group Policy vs Microsoft Intune](https://www.m365.fm/community/u/mirko-p/blog/group-policy-vs-intune-when-to-move-what-to-check/) first.

## Sources

- https://learn.microsoft.com/en-us/intune/intune-service/protect/microsoft-cloud-pki-overview
- https://learn.microsoft.com/en-us/intune/intune-service/protect/microsoft-cloud-pki-configure-ca
- https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/intune-add-ons
- https://www.microsoft.com/en-us/security/business/microsoft-intune-pricing
