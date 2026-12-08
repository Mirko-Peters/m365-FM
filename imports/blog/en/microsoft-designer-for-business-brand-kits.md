---
title: "Microsoft Designer for Business: Where Brand Kits Live Now"
summary: "Microsoft Designer is licensed for personal use only, not for business. At work, make branded designs with Create and Brand Kits in the Copilot app."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [microsoft-designer, microsoft-copilot-app, copilot, powerpoint]
video: CMUW-lUT36Y
video_title: "How Microsoft Designer AI Saves You 5+ Hours Every Week"
video_date: 2026-10-28
keypoints:
  - "Microsoft Designer is licensed for personal, non-commercial use with a Microsoft account, and Microsoft says it is not available to enterprise users."
  - "For work accounts, branded posters, banners, infographics and images are made in the Create module of the Microsoft Copilot app."
  - "A Brand Kit bundles PowerPoint templates, colors, fonts, logos, images, icons and brand voice guidance that Copilot applies when it generates content."
  - "Creating a Brand Kit requires a paid Microsoft 365 Copilot license, and organizations can restrict creation to a mail-enabled security group."
  - "Only brand managers can edit an Official Brand Kit, and the brand manager and creation policies can take up to 24 hours to apply."
  - "Designer in PowerPoint (the Design Suggestions button) is a separate feature, and Microsoft recommends using a theme that comes with PowerPoint for it to work."
faq:
  - q: "Can I use Microsoft Designer for commercial purposes?"
    a: "No. Microsoft states that Designer is licensed for personal, non-commercial use with your Microsoft account. For marketing material, social posts or slides your company publishes, use Create and Brand Kits in the Microsoft Copilot app with your work account."
  - q: "Can I sign in to designer.microsoft.com with my work account?"
    a: "Microsoft's Designer welcome page says you need a Microsoft 365 Personal or Family account and that Designer is currently not available to enterprise users. For work content, use Create in the Microsoft Copilot app with your Entra ID account instead."
  - q: "Do people need a Copilot license just to use a published Brand Kit?"
    a: "Microsoft ties creating Brand Kits to a paid Copilot license. Using a kit happens inside Copilot experiences such as Copilot in PowerPoint and Create, which require Copilot access in your tenant. Check each user's license before you announce a kit to the whole company."
  - q: "Can Copilot restyle an existing presentation with our Brand Kit?"
    a: "Microsoft's support article describes selecting a Brand Kit in the Copilot pane and prompting Copilot to create or edit slides. It does not describe a one-click restyle of an old deck. My recommendation: rebuild important decks from the branded template rather than expecting a full conversion."
  - q: "Why don't users see the option to create a Brand Kit?"
    a: "The Restrict brand kit creation policy is probably enabled and they are not in the security group named in it. Users outside that group don't see the create option but can still use published Official kits. Policy changes can take up to 24 hours."
  - q: "Are images made with Microsoft AI design tools marked as AI-generated?"
    a: "For Microsoft Designer, yes. Microsoft states that it implemented content credentials based on the C2PA standard for images created with Designer's editing features, and that AI-generated images get metadata that identifies the source. Check your own publishing rules for how such images must be labeled."
---

Microsoft Designer is not available for business use: Microsoft licenses it for personal, non-commercial use with a Microsoft account and says it is not available to enterprise users. For branded work content, use the Create module and Brand Kits in the [Microsoft Copilot app](https://www.m365.fm/entity/microsoft-copilot-app/), where your organization controls templates, logos, colors and fonts.

That matters because a lot of advice, including talk about Designer "learning your brand," mixes several products under one name. This guide separates them, shows what each one is licensed for and explains how to set up Brand Kits so your designs stay on brand.

## What is Microsoft Designer, and is it for business?

Microsoft Designer is an AI graphic design app for images, banners, invitations, social posts and photo edits, available at designer.microsoft.com and as mobile apps. It is not meant for business use: Microsoft states that Designer is "licensed for personal, non-commercial use with your Microsoft account."

The Designer welcome page goes further. It asks for a Microsoft 365 Personal or Family account and says Designer is currently not available to enterprise users. It also notes that the legacy visual editor was deprecated in October 2025 and that stock videos were removed from the Visuals tab. Brand kits are no longer part of Designer. Microsoft says a kit you set up earlier may still be available only if you downloaded it before the cutoff date Microsoft set when it removed the feature. If you need brand kits, they now live in the Microsoft Copilot app.

## What should businesses use instead of Microsoft Designer?

Use Create in the Microsoft Copilot app for images and marketing assets, and Copilot in PowerPoint with a Brand Kit for decks. The name "Designer" also appears inside PowerPoint, which adds to the confusion.

| Tool | What it is | Account | Brand control |
|---|---|---|---|
| Microsoft Designer (designer.microsoft.com) | Consumer AI design app | Personal Microsoft account | Personal use only, not for enterprise users |
| Designer in PowerPoint (Design Suggestions) | Layout suggestions for slides | Microsoft 365 subscription on Windows and Mac | Best with themes that come with PowerPoint, not custom themes |
| Create in the Microsoft Copilot app | Posters, banners, infographics, images | Work or school (Entra ID) | Brand Kits selected under Brand & color |
| Copilot in PowerPoint with a Brand Kit | Generates and edits slides | Work or school with Copilot | Brand Kit templates, optional strict mode |

My rule of thumb: if the output carries your company logo, it should come from a tool that signs in with the work account and reads an Official Brand Kit.

## What is a Brand Kit in the Microsoft Copilot app?

A Brand Kit is a reusable collection of approved brand resources that Copilot uses when it generates content. Microsoft lists PowerPoint templates, colors with hex codes, primary and secondary fonts, logo variations, images and icons, and brand voice and terminology guidance.

There are two kinds. An **Official Brand Kit** is owned by the organization, appears on the Official tab and can only be edited by brand managers. A **User Brand Kit** belongs to one person, appears on the User tab and carries no organizational approval.

To build one, open **Apps and more** > **Create** in Copilot, select **More**, then **Brand Kits** under Manage Brand Kits, and choose **Create Brand Kit**. A new kit starts as an unpublished draft. You fill it in the **Build** section, grant **Can edit** or **Can view** with **Share**, and select **Publish** so viewers see it. Sharing does not publish draft changes.

## How do you create on-brand images and slides with Copilot?

In the Create module, pick the **Poster**, **Banner**, **Infographic** or **Image** tab, choose your kit under **Brand & color** and write the prompt. Copilot generates the output with the kit's logos, palettes and fonts.

For slides, open the Copilot pane in PowerPoint, select **+**, then **Select brand**, choose the kit and enter your prompt. Microsoft's template guidance is practical:

- Include sample slides for Title, Agenda, Content, Data Visualization and Conclusion, because Copilot relies mainly on these.
- Use text placeholders instead of text boxes, and avoid overlapping objects.
- Create templates in PowerPoint for Windows or Mac. Upload them as .pptx or .potx.
- Copilot does not change font sizes or placeholder sizes, but it may add design elements.

Microsoft's adoption site also describes a strict mode that keeps Copilot to the template's slide master layouts, which only kit owners or brand managers can switch on. For deck-building beyond branding, see [how to create interactive PowerPoint slides with Copilot](https://www.m365.fm/community/u/mirko-p/blog/create-interactive-powerpoint-slides-with-copilot/).

## Who can create and govern Brand Kits?

Any user with a paid Copilot license can create Brand Kits unless your tenant restricts it. Microsoft's pages call it a Copilot Premium license in one place and the Microsoft 365 Copilot add-on in another.

Admins control this with two independent policies in the Microsoft 365 Apps admin center (config.office.com) under **Customization** > **Policy Management**:

1. **Restrict brand kit creation** limits who can create and edit kits to a mail-enabled security group.
2. **Enterprise Brand Manager** (setting: Elevated role for Brand Managers) defines who can publish and manage Official kits. It must sit in a tenant-level policy with priority 0.

A brand manager who is not also in the creation group can't create or edit kits, so put brand managers in both groups. Changes can take up to 24 hours. Microsoft recommends at least two brand managers, and there is no built-in approval workflow, so agree on the review step yourselves. For where these settings sit next to other Copilot controls, see the [Copilot admin center overview](https://www.m365.fm/community/u/mirko-p/blog/copilot-admin-center-where-to-find-it-and-what-it-manages/).

## Where does AI design still need a human check?

Whenever it leaves the building. Microsoft itself warns that text inside Designer-generated images may be misspelled or in the wrong language, and Copilot in PowerPoint may add design elements you didn't ask for. A Brand Kit enforces assets, not judgment about tone or audience.

My recommendation: let Copilot produce the first draft from an Official kit, then have one named brand owner approve anything external. Keep your digital asset management system as the source of truth, as Microsoft advises, and upload only the assets people actually need.

## Sources

- https://support.microsoft.com/en-us/Designer/welcome-to-microsoft-designer
- https://support.microsoft.com/en-US/designer/frequently-asked-questions-about-microsoft-Designer
- https://support.microsoft.com/powerpoint/create-professional-slide-layouts-with-designer
- https://support.microsoft.com/en-us/microsoft-365-copilot/create-branded-images-banners-and-posters-in-the-microsoft-365-copilot-app
- https://support.microsoft.com/en-us/topic/create-and-manage-official-brand-kits-in-the-microsoft-365-copilot-app-6bc8a5a7-5697-466b-9e1f-302a38d44afc
- https://support.microsoft.com/microsoft-365-copilot/configure-brand-kit-access-and-governance
- https://support.microsoft.com/en-US/PowerPoint/copilot/keep-your-presentation-on-brand-with-copilot
- https://learn.microsoft.com/en-us/copilot/microsoft-365/enterprise-brand-manager
- https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-restrict-brand-kit-creation
- https://adoption.microsoft.com/copilot/brand-kits/
