---
title: "What Is Microsoft Defender for Identity? How It Works"
summary: "What is Microsoft Defender for Identity? A cloud service that uses sensors on Active Directory servers to detect identity attacks like Kerberoasting."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [defender-for-identity, defender, active-directory, identity-threat-detection-and-response, microsoft-entra-id-protection]
video: iZFWBQ6DO0Q
video_title: "Microsoft Defender for Identity   Simply Explained"
video_date: 2026-11-01
keypoints:
  - "Microsoft Defender for Identity is a cloud-based security solution that uses signals from on-premises Active Directory to detect identity attacks."
  - "Sensors run on domain controllers and on AD FS, AD CS and Microsoft Entra Connect servers. Microsoft recommends one sensor per domain controller."
  - "Known attacks are detected right after deployment. Behavioral detections start about three weeks after deployment."
  - "Classic alerts list a MITRE ATT&CK technique, for example, Suspected Kerberos SPN exposure maps to Kerberoasting (T1558.003)."
  - "From the Defender portal you can disable or enable an Active Directory account or force a password change. The sensor on a domain controller runs the action."
  - "Honeytoken accounts are dormant decoy accounts. Any sign-in with one triggers an alert."
faq:
  - q: "Does Microsoft Defender for Identity protect Microsoft Entra ID accounts?"
    a: "Its core job is on-premises Active Directory. Microsoft's FAQ says it provides security value for all AD accounts, including those not synced to Entra ID, while synced accounts also benefit from Microsoft Entra ID security features depending on license level. Native integration with Microsoft Entra ID Protection and Defender for Cloud Apps gives a hybrid view."
  - q: "How long does Defender for Identity need to learn normal behavior?"
    a: "Detections for known attacks work immediately after the sensors are deployed. Behavioral detections, which compare activity with a learned baseline, start about three weeks after deployment according to Microsoft's technical FAQ."
  - q: "Which licenses include Microsoft Defender for Identity?"
    a: "Microsoft Learn lists Enterprise Mobility + Security E5 (EMS E5/A5), Microsoft 365 E5 (E5/A5/G5), Microsoft 365 E5/A5/G5/F5 Security, Microsoft 365 F5 Security + Compliance, and a standalone Defender for Identity license. The F5 options also require Microsoft 365 F1/F3 or Office 365 F3 plus EMS E3."
  - q: "How do I stop false positives from scanners or backup software?"
    a: "Add the account, device or IP address to the detection exclusions under Settings > Identities > Excluded entities in the Defender portal. These exclusions apply to Defender for Identity detections; alerts in the newer Defender format are tuned with alert tuning rules in the Defender portal. Keep exclusions narrow so an attacker can't hide behind them."
  - q: "Do sensors on AD FS or Entra Connect servers run response actions?"
    a: "No. Microsoft states that only sensors on domain controllers execute remediation actions such as Disable or Force password change. Sensors on AD FS, AD CS and Microsoft Entra Connect servers collect signals but don't perform the actions."
---

Microsoft Defender for Identity is a cloud-based security service that uses signals from your on-premises Active Directory to detect identity attacks such as Kerberoasting, golden tickets and DCSync. Sensors on domain controllers send authentication traffic and Windows events to the cloud, which raises alerts and incidents in the Microsoft Defender portal and contributes alert and threat data to Microsoft Defender XDR.

Why does that matter? An attacker with a valid password doesn't need malware. Firewalls and antivirus see a normal sign-in. Defender for Identity watches how accounts behave against Active Directory, which is where these attacks become visible.

## What is Microsoft Defender for Identity used for?

It detects attacks against on-premises identity infrastructure and shows misconfigurations that make those attacks easier. It belongs to the [identity threat detection and response](https://www.m365.fm/entity/identity-threat-detection-and-response/) category, not to antivirus or firewalls. It's included in Microsoft 365 E5, EMS E5 and the Microsoft 365 E5 Security add-on, and it's also available as a standalone Defender for Identity license (full list in the FAQ below).

Microsoft's technical FAQ describes what the service reads:

- Network traffic to and from domain controllers, such as Kerberos, NTLM and DNS
- Windows security events
- Active Directory structure, subnets and sites
- All devices that authenticate against Active Directory, including non-Windows and mobile devices
- RADIUS accounting VPN logs from Microsoft, Cisco, F5 and Checkpoint

A common misunderstanding: Defender for Identity is not the tool for cloud sign-in risk. That is [Microsoft Entra ID Protection](https://www.m365.fm/entity/microsoft-entra-id-protection/). The two integrate, but they watch different directories.

| Question | Defender for Identity | Entra ID Protection |
|---|---|---|
| Which directory? | On-premises Active Directory (plus AD FS, AD CS, Entra Connect) | Microsoft Entra ID |
| Where does data come from? | Sensors on your servers | Cloud sign-ins in Entra ID |
| Typical detections | Kerberoasting, DCSync, golden ticket, LDAP reconnaissance | Risky sign-ins and risky users |

My rule of thumb: if you still run domain controllers, you need Defender for Identity. Entra ID Protection alone doesn't see what happens inside your forest.

## How does Microsoft Defender for Identity work?

Sensors collect signals on your servers and forward them to the Defender for Identity cloud service, which compares activity with known attack patterns and with a learned baseline.

Sensors run on domain controllers, including read-only DCs, and on AD FS, AD CS (only servers with the Certification Authority role service) and Microsoft Entra Connect servers. Microsoft recommends a sensor on each domain controller and sensor v3.x for domain controllers running Windows Server 2019 or later. The sensor needs outbound HTTPS on TCP 443 to `*.atp.azure.com`, either directly or through a proxy. If a sensor won't start or report, see [troubleshooting Defender for Identity sensor deployment](https://www.m365.fm/community/u/mirko-p/blog/troubleshoot-defender-for-identity-sensor-deployment-failures/).

Two detection types work side by side. Known attacks are detected immediately after deployment. Behavioral detections, which need a baseline of normal activity per account and device, start about three weeks after deployment. Plan your pilot with that delay in mind.

The workspace is created in the Azure region closest to your Entra tenant, and Microsoft states the data can't be moved to another region afterward.

## Which attacks does Defender for Identity detect?

Alerts follow the phases of an attack: reconnaissance and discovery, credential access, lateral movement, and persistence and privilege escalation. Each classic alert has a MITRE ATT&CK section with tactic, technique and, where applicable, sub-technique.

| Attack | Alert name (classic) | MITRE technique |
|---|---|---|
| LDAP account enumeration | Account Enumeration reconnaissance (LDAP) | T1087.002 |
| Kerberoasting | Suspected Kerberos SPN exposure | T1558.003 |
| DCSync | Suspected DCSync attack (replication of directory services) | T1003.006 |
| Golden ticket | Suspected Golden Ticket usage (several variants) | T1558.001 |
| Pass-the-ticket | Suspected identity theft (pass-the-ticket) | T1550.003 |
| Overpass-the-hash | Suspected overpass-the-hash attack (Kerberos) | T1550.002, T1550.003 |

One change to note: according to Microsoft Learn, the classic **Suspected identity theft (pass-the-hash)** alert (T1550.002) was retired at the end of November 2026. Microsoft recommends monitoring that activity on devices onboarded to [Microsoft Defender for Endpoint](https://www.m365.fm/entity/microsoft-defender-for-endpoint/). If your detection coverage relied on this alert, check that your domain-joined devices are onboarded. The classic **Remote code execution attempt** alert was retired on the same date; Microsoft points to custom detections in advanced hunting instead.

Identity alerts appear in the Defender portal and are correlated with signals from other Defender products, such as email and endpoint security. They also trigger automated investigation and response (AIR) in Microsoft Defender. That correlation is the real value: a single LDAP query looks harmless, but next to a phishing email and an odd Kerberos ticket it tells a story.

## How do honeytokens and sensitive tags work in Defender for Identity?

A honeytoken is a dormant account used as a trap. Any sign-in with it triggers the alert **Honeytoken authentication activity**. Related alerts fire when someone queries it via LDAP or changes its attributes or group membership.

You set tags in the Defender portal under **Settings** > **Identities**, then choose **Sensitive**, **Honeytoken** or **Exchange server**. Sensitive tags work for users, devices and groups. Members of groups such as Domain Admins, Enterprise Admins, Schema Admins, Backup Operators and Account Operators are sensitive automatically, and some detections, such as sensitive group changes, depend on the tag.

My recommendation: create one or two honeytoken users with believable names, never use them for anything, and tag them. It needs no extra infrastructure and produces some of the cleanest alerts you will get.

## Can Defender for Identity respond to attacks?

Yes, with a few manual actions on on-premises accounts, run from the Defender portal without signing in to a domain controller. Supported Active Directory actions are **Disable**, **Enable** and **Force password change**. Revoke session and Mark as compromised are not supported for Active Directory.

The sensor on a domain controller executes the action with the DC's local system account. Microsoft asks you to select **Automatically use the sensor's local system account** under **Settings** > **Identities** > **Microsoft Defender for Identity** > **Manage action accounts**. This is required for sensor v3.x. The admin needs a role with Response (manage) permissions.

Noise control lives under **Settings** > **Identities** > **Excluded entities**. Vulnerability scanners and backup tools often look like reconnaissance. Exclude the specific account, device or IP address, not a whole subnet. These exclusions tune classic Defender for Identity detections; Defender-format alerts use alert tuning rules. For more on tuning, see [reducing false positive alert storms in Defender XDR and Sentinel](https://www.m365.fm/community/u/mirko-p/blog/reduce-false-positive-alert-storms-defender-xdr-sentinel/).

## What are Defender for Identity security posture assessments?

Security posture assessments find misconfigurations and legacy components in Active Directory and recommend fixes. They appear in Microsoft Secure Score under **Recommended actions**, grouped into hybrid security, identity infrastructure, certificates, group policy, accounts and cloud identities (Okta).

Scores and statuses update every 24 hours, so a fixed item can still show as open for a day. Certificate authority assessments need a sensor on an AD CS server, and hybrid security recommendations need one on the Entra Connect server. That is another reason to deploy sensors beyond the domain controllers.

## Sources

- [Defender for Identity technical FAQ](https://learn.microsoft.com/en-us/defender-for-identity/technical-faq)
- [Sensor v2.x prerequisites and licensing](https://learn.microsoft.com/en-us/defender-for-identity/deploy/prerequisites-sensor-version-2)
- [Security alerts overview](https://learn.microsoft.com/en-us/defender-for-identity/alerts-overview)
- [Classic security alerts reference](https://learn.microsoft.com/en-us/defender-for-identity/alerts-mdi-classic)
- [Entity tags](https://learn.microsoft.com/en-us/defender-for-identity/entity-tags)
- [Remediation actions](https://learn.microsoft.com/en-us/defender-for-identity/remediation-actions)
- [Investigate users in Microsoft Defender](https://learn.microsoft.com/en-us/defender-xdr/investigate-users)
- [Security posture assessments](https://learn.microsoft.com/en-us/defender-for-identity/security-assessment)
