---
title: "Change an Entra B2B guest email and keep group access"
summary: "Update the sign-in email of an existing Microsoft Entra B2B guest. Check the original object, reset redemption and verify approved group and app access."
status: approved
publish: false
author: mirko-p
date: 2026-12-28
render: v2
topics: [entra-id]
faq:
  - q: "Will the guest's UPN change?"
    a: "Microsoft says the user principal name stays the same after the new invitation is redeemed. The sign-in name changes to the new email."
  - q: "Can I use this to give a replacement contractor the old contractor's access?"
    a: "Treat a new person as a new access decision. Use your onboarding and offboarding process so another person does not inherit a predecessor's permissions by accident."
  - q: "What if the guest has never accepted the first invitation?"
    a: "Check the original invitation and account selection first. This guide covers an existing guest who has already redeemed an invitation."
---

A consultant has moved from one email domain to another. The project still needs the same person in the same Teams workspace and business app. A new guest invitation could leave you with two directory entries and uncertainty over which one owns the existing access.

## Which problem are you solving?

| Situation | Appropriate next step |
|---|---|
| The same guest has a new verified email address | Review the existing object and consider resetting redemption. |
| The guest's home organization recreated the account | Verify the new identity with that organization before relinking. |
| The invitation was never accepted | Check delivery, tenant and account selection in the invitation flow. |
| The guest signs in but one file is inaccessible | Review the file permission and the link target. |

A reset preserves access assignments. That is useful for continuity, and it is also the reason to verify the person and their current role first.

## Check the guest before you edit

Work in the resource tenant. Record the guest object ID, current sign-in address, approved groups and a representative application. Check for an existing guest with the proposed address. If two records might refer to different people, pause and resolve ownership with the project sponsor.

The [Microsoft Entra instructions](https://learn.microsoft.com/en-us/entra/external-id/reset-redemption-status) list the required directory roles. For the portal procedure below, use an authorized User Administrator in the resource tenant.

## Reset redemption for the existing guest

1. In the Microsoft Entra admin center, go to **Entra ID**, then **Users**. Open the confirmed guest profile.
2. Select **Edit properties**. Enter the verified new address under **Email**. Add the new address under **Other emails** as documented by Microsoft and save.
3. Return to **Overview**. In the **B2B collaboration** area, select **Reset redemption status**. Confirm that you are acting on the recorded object before you choose **Reset**.
4. Ask the guest to accept the new invitation with the intended identity. If the browser automatically chooses a previous work account, a separate browser profile can help the guest select the correct one.

## Verify the result

Compare the guest's object ID with your record. Ask the guest to open the agreed app and one project resource. Check that the retained group memberships match the approved list. Record the outcome and review any unrelated access you found.

If the invitation opens with the wrong identity, follow [Microsoft's explanation of B2B redemption](https://learn.microsoft.com/en-us/entra/external-id/redemption-experience). For an error after account selection, check [Conditional Access for external guests](https://www.m365.fm/community/u/mirko-p/blog/conditional-access-breaks-b2b-guest-access-troubleshooting/).

## Further listening

[Microsoft Entra External ID explained](https://www.m365.fm/show/episodes/microsoft-entra-external-id-simply-explained/) gives the identity background. [The risks of guest accounts](https://www.m365.fm/show/episodes/the-hidden-danger-of-m365-guest-accounts/) explains why project owners should review access when a guest's circumstances change.
