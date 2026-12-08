# SEO metadata

| Field | Value |
|---|---|
| Meta title | Cloud PKI and Certificate-Based Authentication in Entra (55 characters) |
| Meta description | How Microsoft Cloud PKI issues Intune certificates and how Entra certificate-based authentication signs users in: setup, bindings, CRLs, licensing. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/cloud-pki-certificate-authentication/` |
| Main keyword | Cloud PKI certificate-based authentication |
| Search intent | Practical and informational: "What does Microsoft Cloud PKI do, how is it different from Entra certificate-based authentication, and how do I set up both without breaking sign-ins?" Audience: identity and endpoint admins, MSP engineers, security architects replacing AD CS or AD FS |
| Secondary keywords | Microsoft Cloud PKI Intune, Cloud PKI licensing, BYOCA Cloud PKI, SCEP certificate profile Cloud PKI, Entra certificate-based authentication setup, PKI-based trust store, CBA authentication binding, certificateUserIds, high affinity binding, CRL Entra CBA |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,579 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Microsoft Cloud PKI Intune overview licensing" and "Microsoft Cloud PKI certificate-based authentication Entra guide". Page one is almost only Microsoft Learn: the Cloud PKI overview and "configure CA" pages, the Entra CBA overview, how-to and technical deep dive, and a Microsoft Learn training module on Cloud PKI. Outside Microsoft, the US government idmanagement.gov guide on CBA with Entra ranks.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn Cloud PKI overview and configure CA | exact limits, CA options, portal paths | says nothing about Entra sign-in; licensing points to a pricing page only |
| Microsoft Learn Entra CBA how-to and deep dive | complete setup, bindings, CRL rules | assumes you already run a PKI; very long; no decision help |
| Microsoft Learn training module on Cloud PKI | renewal threshold, revocation, reporting | no link to CBA or Conditional Access |
| idmanagement.gov CBA guide | strong on smart cards and federal PIV | US government focus, not about Intune |

**Gaps this article fills:** Searchers mix up two products. Cloud PKI issues certificates to Intune-managed devices for Wi-Fi, VPN and apps. Entra CBA lets users sign in to Entra with a certificate from any trusted PKI. No top result puts both on one page, explains where they meet, and gives the December 2026 licensing picture (Cloud PKI in Microsoft 365 E5 since July 2026). This article does that, with setup paths for both, a CRL survival guide and a worked example.

---

# Cloud PKI and Certificate-Based Authentication: Device Certificates and Certificate Sign-In in Microsoft Entra

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Microsoft Cloud PKI is a certificate authority that Microsoft runs for you inside Intune. It issues, renews and revokes certificates for Intune-managed devices, mostly for Wi-Fi, VPN and internal apps, without AD CS, NDES or a connector [1]. Microsoft Entra certificate-based authentication (CBA) is something else: it lets users sign in to Entra ID with an X.509 certificate from a PKI you trust, and it can count as phishing-resistant MFA [5][6][10]. Use Cloud PKI to give devices an identity, and CBA when certificates or smart cards are how your users sign in.

> **Key takeaways**
> - Cloud PKI and Entra CBA solve different problems. Cloud PKI creates certificates. CBA consumes certificates at sign-in. CBA does not create or provide a PKI [5].
> - Cloud PKI supports Android, iOS/iPadOS, macOS and Windows, a maximum of three CAs per tenant, and HSM-protected keys for licensed CAs [1].
> - Licensing changed in 2026: advanced Intune capabilities, including Cloud PKI, are included in Microsoft 365 E5 as of July 1, 2026. Otherwise Cloud PKI is an add-on or part of the Intune Suite [3][4] (as of December 2026).
> - Entra CBA itself is free. Uploading a whole PKI file to the PKI-based trust store needs Entra ID P1 or P2 [5][6].
> - The CRL is the weak point of CBA. If Entra cannot download it within 10 seconds, or it is larger than 20 MB, certificate sign-ins fail [9].

> **About this unit:** This is unit 7 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers certificates: how Intune issues them with Cloud PKI, and how Entra accepts them for sign-in. The previous unit covers [passkeys and FIDO2](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/). The next unit covers [Conditional Access policy design](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/).

## Two jobs, two products

The video in this unit, "Microsoft Cloud PKI Explained: Certificates in Intune", starts with a new laptop that needs office Wi-Fi and a VPN. Every connection asks: does this laptop belong here? Cloud PKI answers that device question. The second question, is this the right person, is answered at sign-in, and a certificate can do that through a different product, Entra CBA. Keep the two apart, because setup, roles and failure modes differ.

| | Microsoft Cloud PKI | Microsoft Entra CBA |
|---|---|---|
| Job | issue, renew and revoke certificates | accept certificates as a sign-in method |
| Lives in | Intune admin center, **Tenant administration > Cloud PKI** [2] | Entra admin center, **Entra ID > Authentication methods** [6] |
| Typical relying party | Wi-Fi, VPN, web service [12] | Entra ID sign-in for browser and app sign-ins [5] |
| Needs your own PKI? | no, it is the PKI (or anchors to yours with BYOCA) [1] | yes, CBA does not create certificates [5] |
| License (December 2026) | Microsoft 365 E5, Intune Suite or Cloud PKI add-on [3][4] | free; PKI file upload needs P1/P2 [5][6] |
| Admin role | Intune Administrator or Cloud PKI RBAC permissions [2] | Privileged Authentication Administrator for the trust store, Authentication Policy Administrator for the method [6] |

They meet in one place: the certificate chain. Any CA whose certificates Entra should accept must be uploaded to the Entra trust store with a working CRL [6][8]. The video explains the basics well: a certificate binds an identity to a public key, the private key stays on the device, and a shared Wi-Fi password spreads through mails, chats and old phones while a device certificate gives every managed device its own proof.

## What Microsoft Cloud PKI is

Microsoft describes it as "a cloud-based service that simplifies and automates certificate lifecycle management for Intune-managed devices" that provides "a dedicated public key infrastructure (PKI) for your organization, without requiring any on-premises servers, connectors, or hardware" [1]. Its components "replace the need for an on-premises certificate authority, NDES, and Intune certificate connector" [1].

The facts that drive your design, from the overview page (last updated September 8, 2026) [1]:

| Topic | Fact |
|---|---|
| Platforms | Android, iOS/iPadOS, macOS, Windows; devices must be enrolled and support the Intune SCEP certificate profile |
| Hierarchy | two-tier root and issuing CA in the cloud, or BYOCA: an Intune issuing CA anchored to your private CA (AD CS or a non-Microsoft CA) |
| Number of CAs | up to three per tenant, counting Cloud PKI root, Cloud PKI issuing and BYOCA issuing CAs |
| Key protection | licensed CAs use Azure Managed HSM keys, no Azure subscription needed |
| Trial CAs | software-backed keys; they cannot be converted to HSM keys later |
| Algorithms | RSA only, key sizes 2048, 3072 and 4096; SHA-256, SHA-384, SHA-512 |
| CRL | Intune hosts a CRL distribution point per CA; CRL valid 7 days, republished every 3.5 days and on every revocation |
| AIA | Intune hosts the AIA endpoint for each issuing CA |
| Enrollment | a SCEP registration authority per issuing CA; "The private key is created on the device, and never leaves the device" |
| Validation | the SCEP service checks that "the request comes from an enrolled and managed device", or the request is rejected |
| Data residency | "A data residency option is currently not available" |

Two consequences are easy to miss: a root plus two issuing CAs uses all three slots, and a trial CA keeps software keys even after you buy licenses [1]. Build production CAs only after licensing.

The main limit: "Microsoft Cloud PKI only issues certificates to network devices that are MDM-enrolled" [12]. The video agrees: it is no replacement for certificates on web servers, VPN gateways, load balancers, unmanaged computers or Linux machines outside Intune.

## Licensing as of December 2026

Cloud PKI "requires a subscription in addition to Microsoft Intune Plan 1 or Plan 2" [1]. Where that subscription comes from changed this year:

- Microsoft announced in December 2025 that Microsoft 365 E3 and E5 gain Remote Help, Advanced Analytics and Intune Plan 2, and that "for Microsoft 365 E5 customers" further Intune capabilities "and Microsoft Cloud PKI" are added [4].
- The Intune blog confirmed on July 1, 2026: "As of July 1, advanced Intune Suite capabilities are included in Microsoft 365 E5." Existing customers get a 30-day notice in the admin center and "access by August 2026" [3].
- Without E5, Cloud PKI remains available as a standalone add-on or as part of the Intune Suite [1][4]. The July blog adds that "some advanced Microsoft Intune capabilities may require additional licenses" [3], so confirm your SKU in the Microsoft 365 admin center.

Entra CBA has its own rule: "Microsoft Entra CBA is a free feature. You don't need any paid editions of Microsoft Entra ID to use it" [5]. Only the bulk PKI upload into the PKI-based trust store needs Entra ID P1 or P2; on the free tier you upload CAs one by one [6]. Conditional Access policies that require CBA through an authentication strength need P1 [11].

## Choose your hierarchy: Cloud PKI root or BYOCA

| Option | Fits when | Watch out |
|---|---|---|
| Cloud PKI root + Cloud PKI issuing CA | cloud-first company with no PKI, or a PKI you want to retire for Intune devices | every relying party (RADIUS, VPN, apps) must trust the new root; distribute it [2] |
| BYOCA: Intune issuing CA under your AD CS or other private root | existing root is already trusted by Wi-Fi, VPN and apps | your on-premises root stays a dependency; its security now covers Intune devices [1] |
| Two issuing CAs under one Cloud PKI root | you want separate CAs, for example devices and users | uses all three CA slots [1] |

**Our recommendation:** if RADIUS and VPN already trust an internal root, start with BYOCA. Without a PKI, use a Cloud PKI root and one issuing CA, and keep the third slot free.

## Set up Cloud PKI step by step

You need the Intune Administrator role or Cloud PKI CA permissions through Intune RBAC [2]. Paths and options below are from the configure CA page (last updated January 29, 2026) [2].

### 1. Create the root CA

1. In the Intune admin center, go to **Tenant administration > Cloud PKI > Create** and enter a name.
2. **Configuration settings:**
   - **CA type:** Root CA.
   - **Validity period:** 5, 10, 15, 20 or 25 years. Other values only through Microsoft Graph.
   - **Extended Key Usages:** select the EKUs you will need, such as client authentication. Do not use **Any Purpose (2.5.29.37.0)**.
   - **Subject attributes:** Common name is required. Organization, country, state and locality are optional.
   - **Key size and algorithm:** one of three fixed pairs: RSA-2048 with SHA-256, RSA-3072 with SHA-384 (the page prints "RSA-3096") or RSA-4096 with SHA-512 [1][2]. This is the upper bound for the CAs and certificates below it.
3. Add scope tags if needed, then **Review + create**.

"You can't edit CA properties after creation" [2]. A forgotten EKU costs a new CA, and you only have three.

### 2. Create the issuing CA

1. **Tenant administration > Cloud PKI > Create** again.
2. **CA type:** Issuing CA. **Root CA source:** Intune, then select your root. For BYOCA you choose your own root instead and complete a signing request with your CA [1].
3. **Validity period:** 2, 4, 6, 8 or 10 years, never longer than the root.
4. **EKUs:** only those defined on the root are available.
5. **Subject attributes:** common name required, plus optional organization unit and others.

**Properties** on each CA shows the CRL, AIA and (issuing CA only) SCEP URIs; **Download** gives the public CA certificate [2].

### 3. Deploy the trust chain and the SCEP profile

For each platform you target:

1. Create a **trusted certificate profile** for the root CA and one for the issuing CA, with the downloaded certificates. "Both the root and issuing CA certificates must be installed on all relying parties" [2].
2. Create a **SCEP certificate profile**. Link the trusted root profile, and paste the SCEP URI from the issuing CA. Keep the placeholder `{{CloudPKIFQDN}}` as it is; Intune replaces it when it delivers the profile [2].
3. Do not mix NDES SCEP URLs and Cloud PKI SCEP URLs in one profile [2].
4. Assign the profile to a pilot group.

Key SCEP settings:

| Setting | Recommendation | Source |
|---|---|---|
| Subject name | `CN={{DeviceId}}` for device certificates, `CN={{UserPrincipalName}}` for user certificates; variables must exist in Entra or no certificate is issued | [2][13] |
| Subject alternative name | UPN `{{UserPrincipalName}}` for user certificates that a RADIUS server maps to accounts | [13] |
| Extended key usage | client authentication; it must exist on the issuing CA, Any Purpose is not supported | [2] |
| Validity period | one year is common; shorter periods such as 90 days are more secure but renew more often | [13] |
| Renewal threshold | default 20 percent, about 73 days before expiry for a one-year certificate; 30 to 40 percent for devices that rarely check in | [13] |
| Key storage provider (Windows) | "Enroll to Trusted Platform Module (TPM) KSP, otherwise fail" for hardware-backed keys | [13] |

### 4. Point the relying party at the chain

Cloud PKI issues the certificate; the network side still decides. Your RADIUS service, VPN gateway or web app must trust the chain and check the CRL that Intune hosts [1][12]. Cloud PKI includes no RADIUS server, so plan that part with the network team before the pilot.

## Renewal, revocation and monitoring

**Renewal.** When a device reaches the renewal threshold, it creates a new key and request and goes through the same SCEP flow; "the renewed certificate replaces the expiring one, and the old certificate is automatically revoked" [13]. This only works for devices that check in. A laptop that sat in a drawer for months comes back with an expired certificate, and the help desk call from the video follows: the password works, but the laptop cannot get online.

**Revocation.** Go to **Tenant administration > Cloud PKI**, select the issuing CA, **View all certificates**, select the certificate and **Revoke**. You need the "Revoke issued leaf certificates" permission plus read CA permission [1][13]. Every revocation updates the CRL at once [1]. When you retire or wipe a device in Intune, Intune revokes the certificates issued to it automatically [13].

**Monitoring.** Use **Devices > Monitor > Certificates** and filter by issuing CA; the state column shows Active, Expired or Revoked [13]. Cloud PKI reports refresh every 24 hours [1].

**CA lifetime.** CAs expire too. An issuing CA (Cloud PKI or BYOCA) can be renewed once it reaches half of its validity or has expired. **Renew** creates a staged CA with a new key pair and a temporary SCEP URI for testing (up to 50 test certificates, available for up to 90 days). When you activate it, the old version retires, and the production SCEP URI stays the same, so existing SCEP profiles keep working [14]. Put the half-life date of every CA in your operations calendar on the day you create them.

## Microsoft Entra certificate-based authentication

Entra CBA lets users "authenticate directly by using X.509 certificates" against Entra ID and removes the need for federated AD FS for certificate sign-in [5]. Typical users are admins with smart cards, agencies with PIV cards and companies leaving AD FS. Scope, from the overview and limitations pages [5][7]:

- Supported: browser sign-in on all platforms, Office apps on Windows, iOS and Android, and mobile native browsers.
- Platforms: certificates on device work on Windows, macOS, iOS and Android; smart cards on Windows and macOS, and on iOS and Android only with supported vendors. YubiKey is the listed smart card provider [7].
- Not supported: CBA at the Windows lock screen through the web sign-in option, more than one CRL distribution point per CA, OCSP or LDAP CRL URLs. Password cannot be switched off as a method by enabling CBA [5].

### Step 1: configure the trust store

Microsoft recommends the **PKI-based trust store**: one container per PKI, up to 250 CAs and 8 KB per CA object, and least-privilege delegation [6].

1. Sign in to the Entra admin center as Privileged Authentication Administrator.
2. Go to **Entra ID > Identity Secure Score > Public key infrastructure** and select **Create PKI** [6].
3. In the PKI, either **Add certificate authority** for each root and intermediate CA, or **Upload PKI** with an HTTP URL to a `.p7b` file and its SHA-256 hash. The bulk upload needs P1 or P2 and can take up to 30 minutes [6].
4. For each CA, enter the internet-facing **Certificate Revocation List URL**. "If the URL isn't set, an attempt to authenticate by using a revoked certificate doesn't fail" [6].
5. Turn on **issuer hints** only for CAs that issue user certificates. Then the certificate picker shows only relevant certificates [6].

Every CA up to the root must be uploaded, or CBA fails [8]. `Test-MsIdCBATrustStoreConfiguration` from the MSIdentityTools module checks for common mistakes [8]. If you migrate from the classic store, remove old entries only after the sign-in log value "Is Legacy Store Used" stays 0 [6].

### Step 2: enable CBA for a group, not for everyone

1. Create a group for CBA users.
2. As Authentication Policy Administrator, open **Entra ID > Authentication methods > Certificate-based authentication**, select **Enable**, confirm, and target the group. Microsoft says to "use specific groups instead of **All users**" [6].

The reason is a lockout trap. "A user is considered capable of completing MFA when the user is designated as in scope for CBA." If that user has no certificate and no other method, they "can't register other methods for MFA" [6]. Only put people in the group who already hold a valid certificate or another registered method.

Allow the endpoint `*.certauth.login.microsoftonline.com` and exclude it from TLS inspection, because the client certificate is requested in the TLS handshake [6].

### Step 3: authentication binding, single-factor or multifactor

The authentication binding policy decides whether a certificate counts as one factor or as MFA. The tenant default is single-factor and low affinity [6]. Set the default to what fits most of your certificates, then add rules by **issuer**, **policy OID** or **issuer and policy OID** for the exceptions [6].

Rule precedence from the deep dive [10]:

1. Issuer plus policy OID rules are evaluated first.
2. Then policy OID rules, then issuer rules.
3. If a certificate carries two policy OIDs that map to different strengths, it is treated as single-factor.

Certificates should be protected by a PIN or biometric to count as multifactor [10]. A smart card with PIN qualifies; an unprotected software certificate should stay single-factor. Enter policy OIDs in dotted format, such as `2.5.29.32.0` [6]. A single-factor certificate can still be the first factor, with a passkey or FIDO2 key as the second [10].

### Step 4: username binding and affinity

Username binding maps a certificate field to a user attribute. The default maps the certificate **PrincipalName** to `userPrincipalName` [6]. Bindings come in two classes [10]:

| Certificate field | Example value in `certificateUserIds` | Affinity |
|---|---|---|
| PrincipalName | `X509:<PN>bob@woodgrove.com` | low |
| RFC822Name | `X509:<RFC822>user@woodgrove.com` | low |
| IssuerAndSubject | `X509:<I>...<S>...` | low |
| Subject | `X509:<S>...` | low |
| SKI | `X509:<SKI>...` | high |
| SHA1PublicKey | `X509:<SHA1-PUKEY>...` | high |
| IssuerAndSerialNumber | `X509:<I>...<SR>...` | high |

Low affinity relies on reusable identifiers such as a UPN, so any certificate from a trusted CA with that UPN can sign in as that user. High affinity ties the account to one specific certificate [10]. Microsoft says admins "should exclusively use high-affinity bindings" for higher assurance [6]. The price is maintenance: `certificateUserIds` must be filled per user, for synchronized users through `altSecurityIdentities` on premises [10]. Whoever can edit those attributes in on-premises AD can then influence cloud sign-in [6].

### Step 5: test

Sign in to My Apps with **Use a certificate or smart card** and check the sign-in log for the binding and strength used [6][10].

## The CRL: where CBA breaks

CBA depends on your CRL more than most admins expect. Facts from the CRL page (ms.date August 26, 2025) [9]:

- If a CRL is configured and Entra cannot fetch it, "authentication fails". The CRL endpoint becomes "a critical single point of failure".
- Maximum CRL size on interactive sign-in: 20 MB in the public cloud. The download must not take longer than 10 seconds.
- Only HTTP or HTTPS, one CDP per CA; Microsoft recommends plain HTTP to avoid circular certificate checks.
- Each new CRL must have a higher CRL number than the last.
- Entra caches the CRL until its next update time. "Token revocation for a revoked certificate isn't immediate because of CRL caching." There is no way to force a refresh.
- Entra checks up to 10 CAs in the chain.

So host the CRL on a highly available, internet-facing endpoint, keep it small, never leave the CRL URL empty in production, and when you revoke a certificate for a lost card or a leaver, also revoke the user's sessions in Entra, as Microsoft recommends [9].

## Using certificates in Conditional Access

CBA becomes useful when Conditional Access asks for it. The built-in **Phishing-resistant MFA** authentication strength accepts Windows Hello for Business or platform credential, FIDO2 security keys and "Microsoft Entra certificate-based authentication (multifactor)" [11]. A single-factor certificate satisfies none of the built-in strengths on its own [11]. You can also build a custom authentication strength that allows only CBA, as single-factor, multifactor or both [10].

The typical use is admin roles: require phishing-resistant MFA and let smart card users meet it with CBA next to passkey users. Device certificates from Cloud PKI work on another layer. In Conditional Access, "require compliant device" is the device signal, and no certificate is needed for it.

Designing these policies is the topic of [unit 8, Conditional Access](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/). If a certificate sign-in fails, the sign-in log and its error codes are covered in [unit 9, sign-in troubleshooting](https://www.m365.fm/learn/course/identity-access-professional/entra-sign-in-troubleshooting/).

## Worked example: certificate Wi-Fi and smart cards for admins

**Situation.** A 400-person engineering firm on Microsoft 365 E5, all devices in Intune. Office Wi-Fi uses one shared password, unchanged for three years. An old AD CS server issues a few web server certificates. The auditor wants phishing-resistant MFA for the eight admins, who will use YubiKeys with PIV certificates.

**Week 1: decide and license.**

- E5 includes Cloud PKI since July 2026, so no extra purchase [3].
- Cloud PKI root plus one issuing CA for devices; AD CS stays for servers; one CA slot stays free [1].
- The network team confirms their RADIUS service can trust a new root and fetch the CRL.

**Week 2: build.**

- Root CA with 10 years validity, client authentication EKU, RSA-4096/SHA-512. Issuing CA with 4 years, from the options 2, 4, 6, 8 or 10 [2].
- Trusted certificate profiles for root and issuing CA, and a SCEP profile per platform with `CN={{DeviceId}}`, one-year validity, 20 percent renewal threshold, and TPM-or-fail on Windows [2][13].
- Pilot group: IT and ten volunteers.

**Week 3 and 4: switch Wi-Fi.**

- A new EAP-TLS SSID runs in parallel for two weeks, then the old one is switched off. Wiping leavers' devices revokes their certificates [13].

**Week 5: admin smart cards with Entra CBA.**

- The smart card certificates come from the existing AD CS, because Cloud PKI issues only through SCEP to MDM-enrolled devices [12]. The AD CS root and issuing CA go into a PKI container in the Entra trust store, with the CRL moved to an internet-facing, highly available URL [6][9].
- CBA is enabled for the group "CBA-Admins" only [6]. An authentication binding rule maps the smart card policy OID to multifactor; username binding uses IssuerAndSerialNumber (high affinity) in `certificateUserIds` [6][10].
- A Conditional Access policy requires the Phishing-resistant MFA strength for admin roles, in report-only for one week first [11].

**Result after six weeks:** no shared Wi-Fi password, automatic renewal for 600 devices, and admins who sign in with a PIN-protected card that a phishing page cannot relay.

**Why not use Cloud PKI certificates for Entra CBA?** In principle, Entra trusts any CA you upload with a reachable CRL [6], and Cloud PKI hosts its CRL and AIA on the internet [1]. Microsoft's Cloud PKI pages name Wi-Fi, VPN and web services as relying parties and do not document Entra CBA as a scenario [12]. If you try it, test in a lab and compare the CRL cycle (7-day validity, 3.5-day publishing) with Entra's caching.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Building production CAs during the trial | keys stay software-backed forever [1] | trial in a test tenant, production CAs after licensing |
| Forgetting an EKU on the root | CA properties cannot be edited; a new CA burns a slot [2] | list all EKUs before creating the root |
| Enabling CBA for All users | users without certificates cannot register other methods [6] | target a group of users who hold certificates |
| No CRL URL in the Entra trust store | revoked certificates keep signing in [6] | always configure the CRL |
| CRL on a single on-premises server | every CBA sign-in fails when it is down [9] | highly available HTTP endpoint, under 20 MB |
| Low-affinity bindings only | any certificate with the right UPN from a trusted CA works [10] | high-affinity bindings for privileged users |
| Expecting instant revocation | cached CRL accepts the certificate until refresh [9] | revoke sessions in Entra as well |

## Limits and licensing (as of December 2026)

- Cloud PKI: three CAs per tenant, RSA only, no data residency option, not in DoD clouds [1].
- Licensing: included in Microsoft 365 E5 since July 1, 2026, otherwise the Intune Suite or the Cloud PKI add-on; it always requires Intune Plan 1 or 2 [1][3][4].
- Entra CBA: free; PKI file upload needs P1 or P2; up to 250 CAs per PKI, file up to 2 MB [5][6].
- CBA CRL: 20 MB and 10 seconds on interactive sign-in, one HTTP CDP per CA, no OCSP, up to 10 CAs checked in the chain [5][9].

## FAQ

### What is Microsoft Cloud PKI?

A certificate authority run by Microsoft inside Intune. It issues, renews and revokes certificates for Intune-managed devices over SCEP and hosts the CRL and AIA endpoints, without AD CS, NDES or the Intune certificate connector [1].

### Is Cloud PKI included in Microsoft 365 E5?

Yes, since July 1, 2026, with access for existing customers by August 2026 [3][4]. Other plans need the Intune Suite or the Cloud PKI add-on (as of December 2026).

### What is the difference between Cloud PKI and certificate-based authentication?

Cloud PKI creates certificates for devices. Entra certificate-based authentication accepts certificates from a trusted PKI when users sign in to Entra ID. CBA "doesn't create or provide" a PKI [5]; you upload your CAs to the Entra trust store [6].

### Is certificate-based authentication phishing-resistant MFA?

Only when the authentication binding policy marks the certificate as multifactor. Then it satisfies the built-in Phishing-resistant MFA strength [11]. Single-factor CBA does not [11].

### Does Cloud PKI replace AD CS?

For Intune-managed devices, yes: it replaces the on-premises CA, NDES and the certificate connector [1]. It does not issue certificates to web servers, VPN gateways, unmanaged or non-Intune machines, so most companies keep AD CS or another CA for those [12].

### Why does certificate sign-in fail for everyone at once?

Most often the CRL. If Entra cannot download it within 10 seconds, if it exceeds 20 MB, or if it expired without a newer version, CBA fails for that CA [9].

## Conclusion and next steps

Certificates give devices and users a proof that cannot be typed into a phishing page. Cloud PKI removes the server work for device certificates in Intune and is included in Microsoft 365 E5 since mid-2026. Entra CBA turns certificates and smart cards into a free sign-in method that depends on a clean trust store and a reachable CRL.

Start this week:

1. Check your license: E5, Intune Suite or the Cloud PKI add-on.
2. List every relying party and the root it trusts today; decide between a Cloud PKI root and BYOCA.
3. Write down EKUs, validity periods and the subject format before you create any CA.
4. For CBA: use the PKI-based trust store, check every CRL, enable CBA only for a group, and plan high-affinity bindings for admins.

Next, continue with [unit 8 on Conditional Access policy design](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/), where the Phishing-resistant MFA strength becomes a real policy. For the basics behind it, see [unit 4 on why MFA matters](https://www.m365.fm/learn/course/identity-access-professional/why-mfa-matters/). Glossary entries on m365.fm: [Cloud PKI](https://www.m365.fm/entity/cloud-pki/), [certificate authority](https://www.m365.fm/entity/certificate-authority/), [SCEP](https://www.m365.fm/entity/simple-certificate-enrollment-protocol/), [X.509 certificate](https://www.m365.fm/entity/x509-certificate/), [Active Directory Certificate Services](https://www.m365.fm/entity/active-directory-certificate-services/), [Intune Suite](https://www.m365.fm/entity/intune-suite/) and [phishing-resistant MFA](https://www.m365.fm/entity/phishing-resistant-mfa/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and identity.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages for Entra were read from their source files in the MicrosoftDocs/entra-docs GitHub repository (the `ms.date` of the file is given); Intune pages were read on learn.microsoft.com.

1. Overview of Microsoft Cloud PKI for Microsoft Intune (last updated September 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/cloud-pki/ (S)
2. Configure root and issuing CA for Microsoft Cloud PKI (last updated January 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/cloud-pki/configure-ca (S)
3. Advanced Microsoft Intune capabilities now available in Microsoft 365 E3 and E5 (July 1, 2026). Microsoft Intune Blog. https://techcommunity.microsoft.com/t5/microsoft-intune-blog/advanced-microsoft-intune-capabilities-now-available-in/ba-p/4529335 (S)
4. Advancing Microsoft 365: new capabilities and pricing update (December 4, 2025). Microsoft 365 Blog. https://microsoft.com/en-us/microsoft-365/blog/2025/12/04/advancing-microsoft-365-new-capabilities-and-pricing-update (S)
5. What is Microsoft Entra certificate-based authentication? (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-certificate-based-authentication (S)
6. Set up Microsoft Entra certificate-based authentication (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-certificate-based-authentication (S)
7. Limitations with Microsoft Entra certificate-based authentication (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-certificate-based-authentication-limitations (S)
8. How to configure certificate authorities for Microsoft Entra certificate-based authentication (ms.date July 2, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-configure-certificate-authorities (S)
9. Microsoft Entra certificate-based authentication Certificate Revocation List (ms.date August 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-certificate-based-authentication-certificate-revocation-list (S)
10. Microsoft Entra certificate-based authentication technical deep dive (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-certificate-based-authentication-technical-deep-dive (S)
11. Conditional Access authentication strengths (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths (S)
12. Microsoft Cloud PKI fundamentals (last updated January 29, 2026). Microsoft Learn. https://learn.microsoft.com/intune/cloud-pki/fundamentals (S)
13. Implement Microsoft Cloud PKI: Automate certificate issuance and renewal (training module unit). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/microsoft-cloud-pki/03-automate-issuance-renewal (S)
14. Renew a certificate authority in Cloud PKI (last updated May 26, 2026). Microsoft Learn. https://learn.microsoft.com/intune/cloud-pki/renew-ca (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): idmanagement.gov "CBA with Azure", Microsoft Learn training module "Implement Microsoft Cloud PKI" overview.

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 7 "Cloud PKI and certificates". Video: hYjXk07tVNA "Microsoft Cloud PKI Explained: Certificates in Intune" (English summary and chapters read; German transcript read in large parts). The video is consistent with Microsoft Learn. Its limits (no replacement for server certificates, unmanaged or Linux machines) match the fundamentals page [12]. It gives no license details and points to checking entitlements; the article adds the E5 change from July 2026.
- Boundaries: passkeys and FIDO2 are unit 6; Conditional Access policy design is unit 8; sign-in log troubleshooting is unit 9. Here only the CBA side of authentication strengths.
- Our recommendation, not from a source: choice between BYOCA and Cloud PKI root, the "keep one CA slot free" advice, treating software certificates as single-factor, the worked example (illustrative) and the common mistakes table.
- Not documented by Microsoft: Cloud PKI certificates as Entra CBA credentials. Article says so and advises a lab test.
- Volatile: Cloud PKI licensing (E5 inclusion since July 2026), CA limits, Apple smart card vendor list, trust store limits. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video summary and German transcript of hYjXk07tVNA and 15 sources opened today. No pre-written source article existed for this course. Entra docs read from the entra-docs GitHub source files because learn.microsoft.com blocks curl; Intune docs and blogs read with WebFetch.
- Internal links: course page (3x), units 4, 6 (previous), 8 (next), 9 (slugs from `artikel-slugs.txt`, written in parallel); entities cloud-pki, certificate-authority, simple-certificate-enrollment-protocol, x509-certificate, active-directory-certificate-services, intune-suite, phishing-resistant-mfa, mirko-peters (`data/entities.json`).
- Facts to recheck in the fact-check round: E5 inclusion details per SKU (the blog's plan table is an image), configure CA page lists "RSA-3096", which the overview gives as 3072 (article uses the overview's values). Resolved in Round A below.
- Word count (`wc -w`, H1 to end of conclusion): 4,514.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Licensing: Microsoft 365 blog (December 4, 2025) [4] confirms Cloud PKI among the E5-only additions, effective July 1, 2026, and that these features are also sold as add-ons or in the Intune Suite; Intune blog [3] confirms "as of July 1" for E5 and access for existing customers by August 2026 (its plan table is an image). Overview [1] still says Cloud PKI needs a subscription on top of Intune Plan 1 or 2 and does not name E5. Citation for the non-E5 options changed from [1][14] to [1][4]; added the blog's "may require additional licenses" caveat.
- Key sizes: overview [1] lists RSA 2048, 3072, 4096 and SHA-256/384/512; configure CA [2] offers three fixed pairs (RSA-2048/SHA-256, "RSA-3096"/SHA-384, RSA-4096/SHA-512). Step 1 now lists the pairs and flags the typo.
- Cloud PKI certificates for Entra CBA: no Microsoft page (Cloud PKI overview, fundamentals, CBA overview, how-to, deep dive, CA configuration, CRL, limitations) mentions the combination. The article's "not documented, lab test first" stays.
- CBA facts rechecked in entra-docs: free feature, PKI upload P1/P2, 250 CAs, 8 KB per CA, 2 MB file, 30-minute upload, path via Identity Secure Score > Public key infrastructure, CRL 20 MB and 10 seconds, one HTTP(S) CDP, 10 CAs in chain, certauth endpoint. Confirmed.
- No new sources. Word count (`wc -w`, H1 to end of conclusion): 4,562.

### Round B: critic/SEO/expert 2026-12-08

- Removed source 14 "Advanced capabilities in Microsoft Intune", which was no longer cited after Round A; the CA renewal page is now [14] (the Round A note above refers to the old numbering).
- Added FAQ "Does Cloud PKI replace AD CS?" (common search); removed a filler sentence on licensing names and tightened the CA-slot paragraph to stay under 4,600 words.
- SEO checked: meta title 55, description 147 characters; keyword in H1, intro and H2s; 6 FAQ; course page 2x; prev/next links correct. No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,579.
