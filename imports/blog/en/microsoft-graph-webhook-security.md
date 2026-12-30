---
title: "Microsoft Graph Webhook Security: How to Verify Notifications"
summary: "Microsoft Graph webhook security means checking clientState on every notification, plus validationTokens and dataSignature when resource data is included."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [graph, access-token, azure-key-vault, x509-certificate, entra-id, azure-event-hubs]
video: eykS6M4WaxY
video_title: "Microsoft Graph Webhooks: Why Your Notifications Are Failing"
video_date: 2026-12-29
keypoints:
  - "Basic Microsoft Graph notifications are verified with clientState, a secret string that Graph returns in every notification."
  - "Rich notifications delivered to a webhook carry validationTokens, an array of JWTs in the request body."
  - "The caller in a genuine validation token is always 0bf30f3b-4a52-48df-9a82-234910c4a086, in the appid claim (v1.0) or azp claim (v2.0)."
  - "Encrypted resource data has an HMAC-SHA256 dataSignature. If it doesn't match, the payload must not be decrypted."
  - "For rich notifications, Microsoft says to answer 202 Accepted before validating, which prevents needless retries and hides the result from attackers."
  - "Microsoft publishes the IP ranges that deliver Graph change notifications, so a firewall can block other senders."
faq:
  - q: "Can I change the clientState of an existing Graph subscription?"
    a: "The update reference lists only expirationDateTime and notificationUrl as updatable properties, not clientState. Plan to replace the subscription. Graph rejects a duplicate with the same resource and changeType, so delete the old one, create a new one with a new secret, then resync, for example with a delta query, to cover the gap."
  - q: "How long can clientState be?"
    a: "The subscription reference sets a maximum of 128 characters. The changeNotification reference mentions 255, so stay within 128 to be safe. My recommendation is a long random value per subscription, stored like a password."
  - q: "What does it mean when validationTokens is null?"
    a: "Microsoft says a null value indicates that Graph couldn't encrypt the resource data because the app is configured incorrectly. Review the app configuration for rich notifications. Until that is fixed, treat the notification as unverified."
  - q: "Do I need a certificate from a public authority to encrypt notifications?"
    a: "No. Microsoft Graph doesn't verify the issuer of the encryption certificate, so a self-signed one works. The key must be RSA with 2,048 to 4,096 bits, and you upload only the public key. This certificate is separate from the TLS certificate of your HTTPS endpoint."
  - q: "Do lifecycle notifications need to be verified too?"
    a: "Yes. Microsoft's steps for reauthorizationRequired, subscriptionRemoved and missed all include validating authenticity after the 202 response. The documented payload contains clientState, so compare it with the stored value before you renew, recreate or resync anything."
---

Microsoft Graph webhook security depends on proving that each notification really came from Graph. Compare `clientState` on every notification. If the notification includes resource data, also validate every JWT in `validationTokens` and check `dataSignature` before decrypting. HTTPS and a firewall allow list reduce exposure, but they don't replace these checks.

This guide assumes a working subscription. If you don't have one yet, start with the [webhook setup guide](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-change-notifications-setup-webhooks/).

## How do you verify that a webhook notification comes from Microsoft Graph?

Match `clientState` for basic notifications, which only identify the changed item. For rich notifications, which also contain its encrypted data, validate `validationTokens` and `dataSignature` as well.

| Check | Basic | Rich, via webhook | What it proves |
|---|---|---|---|
| `clientState` matches | Yes | Yes, if set | The sender knows your secret |
| `validationTokens` are valid | Not provided | Yes | Entra ID issued the token for your app, with Graph as the caller |
| `dataSignature` matches | Not provided | Yes | The encrypted data wasn't altered |
| Source IP is on Microsoft's list | Optional | Optional | The request came from a published range |

### Does Microsoft Graph send a bearer token in the Authorization header?

Don't rely on one. Microsoft's webhook guide describes no `Authorization` header check for notifications. It mentions an access token sent to your endpoint when you create the subscription, but only to check that the endpoint is valid. The documented evidence is in the request body. The video says otherwise and suggests a 401 when claims are missing, but code that insists on that header may reject genuine notifications.

## How does clientState protect a Microsoft Graph webhook?

`clientState` is a secret string that you set when you create the subscription. [Microsoft Graph](https://www.m365.fm/entity/graph/) sends it back in every notification, and a mismatch means the notification must not be treated as valid.

Microsoft's references disagree on whether it's required, so always set it. My rules:

1. Generate a random value for each subscription instead of one for the whole app.
2. Store it with the subscription ID and tenant ID.
3. Look up the `subscriptionId` first, then compare `clientState`. Discard unknown IDs.
4. Check every item in the `value` array. One POST can contain notifications for different subscriptions.
5. Keep the value out of your logs.

`clientState` is a shared secret, not a signature: anyone who obtains it can forge a request. So treat a basic notification as a hint: read the current item from Graph with your own token, and never act on the payload alone.

## How do you validate validationTokens in rich notifications?

`validationTokens` is an array of JSON Web Tokens (JWTs), one for each app and tenant pair in the notification. Validate all of them. If one fails, treat the notification as suspicious and investigate.

For each token, check four things:

1. **Lifetime:** the token hasn't expired.
2. **Signature and issuer:** the Microsoft identity platform issued it, and the signature matches Microsoft's published signing keys.
3. **Audience:** `aud` is your own app ID.
4. **Caller:** the value is `0bf30f3b-4a52-48df-9a82-234910c4a086`. Read it from `appid` in v1.0 tokens and from `azp` in v2.0 tokens.

Microsoft warns that without the caller check you may accept notifications from an untrusted publisher.

Two pitfalls when you copy Microsoft's C# sample:

- **Caller:** the `ValidateToken` sample checks issuer, audience, signing key and lifetime. It contains no caller check, so add that yourself.
- **Issuer:** the sample expects `https://sts.windows.net/{tenantId}/`, but the v2.0 example token on the same page has the issuer `https://login.microsoftonline.com/{tenantId}/v2.0`. Read the `ver` claim and match the issuer to it.

Use a maintained JWT library and check for new signing keys about every 24 hours.

## How do you protect encrypted resource data and its certificate?

Verify `dataSignature` before you decrypt the data. Graph encrypts the data with a symmetric key, then encrypts that key with your certificate's public key.

1. Pick the certificate that matches `encryptionCertificateId`.
2. Decrypt `dataKey` with your private key, using OAEP padding.
3. Calculate the HMAC-SHA256 of `data` with the decrypted key.
4. Compare the result with `dataSignature`. If they differ, stop and investigate.
5. Only then decrypt `data` with AES.

Microsoft recommends [Azure Key Vault](https://www.m365.fm/entity/azure-key-vault/) for creating, rotating and managing these certificates. During a rotation, keep the old certificate until recent notifications no longer reference it.

Request resource data only if you need it; without it, there is no decryption key to protect.

## How do you secure the validation handshake and the endpoint?

During the handshake, Graph sends a `validationToken` in the query string, and your endpoint returns the decoded value as `text/plain` with status 200 within 10 seconds. This proves nothing to you about the caller. Don't confuse the names: `validationToken` is an opaque string, while `validationTokens` contains JWTs.

- **Escaping:** an endpoint that echoes input can be abused for cross-site scripting. Microsoft recommends escaping HTML and JavaScript, and says Graph never sends either in this value. Make sure the escaping leaves a genuine token unchanged.
- **TLS:** `notificationUrl` must use HTTPS. Support at least TLS 1.2.
- **Firewall:** allow inbound traffic only from the ranges listed for Microsoft Graph Change Notifications. Review the list regularly.
- **Permissions:** give the app only the read access its subscription needs. The guide to [least-privilege Graph permissions](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/) explains how to choose.

If a public endpoint isn't acceptable, use Azure Event Hubs for delivery. Graph doesn't send `validationTokens` there, so access to the event hub itself becomes your main control.

## Which status code should you return for a fake notification?

Return `202 Accepted`, then discard it. For rich notifications, Microsoft explicitly says to respond before validating, even if validation fails later. This avoids unnecessary retries and hides the result from attackers.

| Situation | Response |
|---|---|
| Notification saved to a queue | `202`, then validate in a worker |
| `clientState` or token turns out to be invalid | `202` already sent; discard and alert |
| Notification couldn't be saved | `5xx`, so that Graph retries |

Graph expects a 2xx within 3 seconds and retries after any non-2xx response for up to 4 hours, so a 401 only causes retries. The video differs: it says 400-level errors other than 429 end all retries and that Graph waits about 5 seconds.

The queue contains unverified input, so validate before any business logic runs. For slow or missing deliveries, use the [webhook troubleshooting guide](https://www.m365.fm/community/u/mirko-p/blog/graph-webhook-not-receiving-notifications-fixes/).

## How do you test and monitor Graph webhook security?

Before go-live, send your endpoint a forged notification with a wrong `clientState`. It should get a 202, trigger an alert and change nothing in your business data.

In production, track failed checks separately from failed deliveries. My minimum set of alerts:

- `clientState` mismatches and unknown subscription IDs
- failed validation tokens, by reason: expired, signature, issuer, audience or caller
- `dataSignature` mismatches
- unknown `encryptionCertificateId` values, which can point to a broken rotation

## Sources

- [Receive change notifications through webhooks](https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks)
- [Set up change notifications that include resource data](https://learn.microsoft.com/en-us/graph/change-notifications-with-resource-data)
- [subscription resource type](https://learn.microsoft.com/en-us/graph/api/resources/subscription?view=graph-rest-1.0)
- [Create subscription](https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0)
- [Update subscription](https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0)
- [changeNotification resource type](https://learn.microsoft.com/en-us/graph/api/resources/changenotification?view=graph-rest-1.0)
- [changeNotificationCollection resource type](https://learn.microsoft.com/en-us/graph/api/resources/changenotificationcollection?view=graph-rest-1.0)
- [Lifecycle notifications](https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events)
- [Access tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens)
- [Additional endpoints for Microsoft 365](https://learn.microsoft.com/en-us/microsoft-365/enterprise/additional-office365-ip-addresses-and-urls?view=o365-worldwide)
