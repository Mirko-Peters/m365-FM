---
title: "Register a Copilot Capability in Business Central: AL Steps"
summary: "To register a Copilot capability in Business Central, extend the Copilot Capability enum and call RegisterCapability with availability and billing type."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [dynamics-365-business-central, al-language, business-central-extensions, azure-openai, copilot-extensibility]
video: 0a2dtOGlrdc
video_title: "How to Register Custom Copilot Capabilities in Business Central"
video_date: 2026-10-28
keypoints:
  - "A Copilot capability is a registered AI feature of an AL extension. Business Central throws an error if code uses a capability that isn't registered."
  - "Registration means an enum extension of the Copilot Capability enum plus a RegisterCapability call in an install or upgrade codeunit."
  - "RegisterCapability takes the capability, its availability (Preview or Generally Available), a billing type and an optional Learn more URL."
  - "The RegisterCapability and ModifyCapability overloads that take an availability but no billing type are marked obsolete from version 27.0."
  - "Registered capabilities are active by default. Admins deactivate them on the Copilot & agent capabilities page without removing the registration."
  - "Copilot in Business Central is only available in Business Central online, not on-premises or in private cloud."
faq:
  - q: "Can I register a Copilot capability for Business Central on-premises?"
    a: "No. Microsoft states that Copilot is exclusive to Business Central online and isn't available for on-premises or private cloud deployments. Microsoft's sample wraps registration in an EnvironmentInfo.IsSaaSInfrastructure() check so the code only runs online."
  - q: "Does deactivating a capability uninstall or unregister it?"
    a: "No. Deactivating on the Copilot & agent capabilities page doesn't change the registration. The capability stays listed with the status Inactive, and an admin can select Activate to turn it back on. To remove it from code, call UnregisterCapability."
  - q: "How do I check at runtime whether an admin turned my capability off?"
    a: "Call IsCapabilityActive on the Copilot Capability codeunit before you show the Copilot action or send a request. If it returns false, hide the action instead of letting users hit an error."
  - q: "Do customers need their own Azure OpenAI subscription for a partner Copilot feature?"
    a: "Not if the publisher uses Business Central AI resources, the Microsoft-managed Azure OpenAI resources that Microsoft calls the default and recommended approach. Publishers can still use their own Azure OpenAI subscription, but then they deploy, secure and bill those resources themselves."
  - q: "Can users see data through my capability that they can't open themselves?"
    a: "Microsoft states that Copilot inherits the user's data permissions and can't read more data than the user already has access to. Keep your own AL code consistent with that: read records in the user's context and don't widen access in the prompt."
---

To register a Copilot capability in Business Central, add a value to the **Copilot Capability** enum with an enum extension, then call `RegisterCapability` from the **Copilot Capability** codeunit in an install or upgrade codeunit. Without that registration, Business Central throws an error when your extension calls Azure OpenAI for the feature.

This guide covers the registration code, the billing type that newer versions require, key storage and the admin page that acts as your off switch. It focuses on the parts that go wrong after the first demo works.

## What is a Copilot capability in Business Central?

A Copilot capability is a named AI feature of your extension that Business Central knows about, shows to admins and lets them turn off. It lives in the AI module of the System Application, in the `System.AI` namespace.

The AI module connects AL code to Azure OpenAI and supports text completions, chat completions and embeddings. It doesn't support image generation or speech-to-text. Microsoft also points out that chat completion in the AI module is not the same as the "chat with Copilot" preview feature, which you can't extend through this module.

The model rests on four objects:

| Object | Type | What it does |
|---|---|---|
| Copilot Capability | Enum | List of registrable capabilities. You extend it. |
| Copilot Capability | Codeunit (ID 7773) | Register, modify, unregister and check capabilities |
| Copilot Availability | Enum | Preview or Generally Available |
| Copilot Billing Type | Enum | Custom Billed, Microsoft Billed or Not Billed |

## How do you register a Copilot capability in Business Central?

You need two pieces: an enum value and a registration call that runs when the extension installs or upgrades. Microsoft's own example uses this enum extension:

```al
enumextension 54320 "Copilot Capability Extension" extends "Copilot Capability"
{
    value(54300; "Draft a job")
    {
        Caption = 'Draft a Job';
    }
}
```

The install codeunit then checks `IsCapabilityRegistered` and, if the value isn't there yet, calls `RegisterCapability`. The current signature is:

```al
procedure RegisterCapability(CopilotCapability: Enum "Copilot Capability"; CopilotAvailability: Enum "Copilot Availability"; CopilotBillingType: Enum "Copilot Billing Type"; LearnMoreUrl: Text[2048])
```

Here is Microsoft's install codeunit, adapted to that signature with Preview availability and a billing type. Microsoft's original sample calls the older overload without a billing type.

```al
codeunit 54310 "Secrets And Capabilities Setup"
{
    Subtype = Install;
    InherentEntitlements = X;
    InherentPermissions = X;
    Access = Internal;

    trigger OnInstallAppPerDatabase()
    begin
        RegisterCapability();
    end;

    local procedure RegisterCapability()
    var
        EnvironmentInfo: Codeunit "Environment Information";
        CopilotCapability: Codeunit "Copilot Capability";
        LearnMoreUrlTxt: Label 'https://example.com/DraftaJob', Locked = true;
    begin
        // Copilot runs only in Business Central online
        if EnvironmentInfo.IsSaaSInfrastructure() then
            if not CopilotCapability.IsCapabilityRegistered(Enum::"Copilot Capability"::"Draft a job") then
                CopilotCapability.RegisterCapability(
                    Enum::"Copilot Capability"::"Draft a job",
                    Enum::"Copilot Availability"::Preview,
                    Enum::"Copilot Billing Type"::"Custom Billed",
                    LearnMoreUrlTxt);
    end;
}
```

Use **Custom Billed** only if the capability calls your own Azure OpenAI subscription. The billing section below explains the rules. If the extension is already installed, put the same call in an upgrade codeunit so existing tenants get the registration.

Pass the Learn more URL as a locked label. It appears on the **Copilot & agent capabilities** page, so admins can read what the feature does before they decide to keep it on.

Two details matter for maintenance. First, the `RegisterCapability` and `ModifyCapability` overloads that take an availability but no billing type are marked obsolete from version 27.0, so older sample code from blogs needs updating. Second, capabilities are tied to the app ID of the module that registers them. `IsCapabilityRegistered` checks both the enum value and your app ID, which is why a capability registered by one app doesn't count for another.

My rule of thumb: use enum IDs from your extension's own object range and a caption that names the business task ("Draft a job"), not something generic like "Sales helper". Admins see that caption on the admin page and need to know what they are switching off.

## Which availability and billing type should you choose?

Start with **Preview** for anything new, and set the billing type that matches the Azure OpenAI resources your code calls. Business Central checks that combination at runtime and raises an error if they don't match.

- **Preview** tells admins the feature may change and that feedback is welcome. **Generally Available** is for stable features. Move from one to the other with `ModifyCapability`.
- **Microsoft Billed** fits a partner capability that uses Business Central AI resources, the Microsoft-managed Azure OpenAI resources. With this type, the partner's own resources are only allowed in sandboxes.
- **Custom Billed** or **Not Billed** fit a partner capability that uses its own Azure OpenAI subscription. Business Central AI resources aren't allowed with these types.

Microsoft describes Business Central AI resources as the default and recommended approach, because customers don't need their own Azure OpenAI subscription. If you choose your own subscription, you deploy, scale, secure and bill it yourself.

## How do you store Azure OpenAI keys safely in AL?

Never hardcode the endpoint, deployment name or API key in AL. Microsoft's guidance is to store them in `IsolatedStorage`, which keeps values separate between extensions, and to declare the API key as `SecretText` so it isn't exposed in the debugger.

When you use your own subscription, your code passes the three values to `AzureOpenAI.SetAuthorization` with the model type, for example Chat Completions. For Marketplace apps, Microsoft names the Marketplace Key Vault (set up as an App Key Vault for Business Central online) as an alternative to isolated storage.

In the generation code, `SetCopilotCapability` ties each call to your registered capability. The metaprompt, which defines the model's profile, output format and guardrails, goes in through `AOAIChatMessages.SetPrimarySystemMessage` and is included in every chat history. Temperature ranges from 0 to 2. Microsoft's sample uses 0 for deterministic output and reserves 2,500 of 4,096 tokens for the answer on GPT-3.5 Turbo, leaving 1,596 for the request. Your metaprompt counts toward that request budget.

My recommendation: keep finance and posting scenarios at temperature 0 and keep the metaprompt short enough that real user input still fits.

## Where do admins turn a Copilot capability on or off?

Admins manage every registered capability on the **Copilot & agent capabilities** page (search with Alt+Q). Capabilities are active by default once they're in preview or generally available. To stop one, an admin selects it and chooses **Deactivate**. Deactivating doesn't change the registration.

Only admins can do this, meaning users with the **SUPER** permission or an admin license such as Internal BC Administrator or Dynamics 365 Administrator. Changes can take time to reach users. Some need users to sign out and back in, or an admin can cancel sessions in the Business Central admin center.

The same page shows an **Allow data movement** toggle when a capability might process data in a different Azure geography from the environment. Turning it off makes affected capabilities unavailable.

## Why doesn't my capability work after deployment?

Work through the chain in order, because each step depends on the one before:

1. **Registered?** If it isn't listed on the Copilot & agent capabilities page, the install or upgrade code didn't run or ran on-premises.
2. **Active?** Call `IsCapabilityActive` and hide your action when an admin turned it off.
3. **Billing type matches resources?** A mismatch between billing type and Azure OpenAI resources raises an authorization error.
4. **Geography allowed?** Check the data movement toggle.
5. **Tokens and metaprompt?** Check `IsSuccess` on the operation response and the token count before the call.

For other AL troubleshooting, see [Business Central AL extension deadlocks and lock timeouts](https://www.m365.fm/community/u/mirko-p/blog/business-central-al-extension-deadlocks-and-lock-timeouts/). If you want Copilot clients to use Business Central data instead of building an in-product feature, compare it with the [Business Central MCP server](https://www.m365.fm/community/u/mirko-p/blog/business-central-mcp-server-setup-and-connection-guide/). More on the platform: [Dynamics 365 Business Central](https://www.m365.fm/entity/dynamics-365-business-central/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/ai-build-capability-in-al
- https://learn.microsoft.com/en-us/dynamics365/business-central/application/system-application/codeunit/system.ai.copilot-capability
- https://learn.microsoft.com/en-us/dynamics365/business-central/application/system-application/enum/system.ai.copilot-billing-type
- https://learn.microsoft.com/dynamics365/business-central/enable-ai
- https://learn.microsoft.com/dynamics365/business-central/copilot-overview
- https://learn.microsoft.com/en-us/dynamics365/release-plan/2026wave1/smb/dynamics365-business-central/use-business-central-ai-resources-copilot-features-business-central
