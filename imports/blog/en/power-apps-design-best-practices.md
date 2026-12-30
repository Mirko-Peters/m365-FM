---
title: "Power Apps Design Best Practices for Professional Canvas Apps"
summary: "Power Apps design best practices: structure screens with containers, set one modern theme, fix type and spacing, share components and test accessibility."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [power-apps, canvas-app, power-apps-containers, power-apps-component-library, fluent-ui, user-experience-design]
video: IEyeItJVaeQ
video_title: "Why Your Power Apps Look Amateur (And How to Fix It)"
video_date: 2026-12-30
keypoints:
  - "A canvas app can only become responsive after you turn off Scale to fit under Settings > Display. The layout itself then comes from containers or formulas."
  - "A modern theme in Power Apps generates a 16-slot color palette from one seed color and sets the default font for the controls."
  - "Locking the primary color of a modern theme can produce a palette that doesn't meet contrast ratio requirements."
  - "Component library updates don't reach apps instantly: a maker has to open each app in Studio and accept the update."
  - "Normal text needs a contrast ratio of at least 4.5:1 against its background. Large text, icons and borders need at least 3:1."
  - "The accessibility checker in Power Apps Studio sorts issues into errors, warnings and tips."
faq:
  - q: "Do I have to rebuild an old canvas app to make it look professional?"
    a: "Usually not all at once. My recommendation: apply one modern theme, align fonts and spacing, then move the most used screen into containers. When you select a modern theme, Power Apps asks whether to apply it to classic controls too. They may still look slightly different, because they aren't based on Fluent v9."
  - q: "Can I use my exact brand color in a Power Apps theme?"
    a: "Yes. Enter the hex value as the seed color and turn on Lock primary color, which is in preview. The color then sits in the primary slot of the palette. Microsoft warns that the generated palette might not meet contrast requirements, so check text and buttons afterwards."
  - q: "Which font size should I use in Power Apps?"
    a: "The Microsoft pages used for this article don't prescribe a size for canvas apps. They ask for text of sufficient size, one consistent font and a clear font hierarchy. My rule of thumb: define three sizes for title, section heading and body text, and use nothing else."
  - q: "Why do my modern controls show an Update button?"
    a: "Your app uses an older version of the control. Starting February 2026, modern controls have updated versions. The update can rename properties, for example FontSize to Size, and change when OnChange fires. Read the control's update guide, fix affected formulas, then update and test the app."
---

Power Apps design best practices come down to six steps: build screens from containers, apply one modern theme, limit fonts and spacing to a few fixed values, keep each screen simple with clear feedback, reuse headers from a component library, and run the accessibility checker before publishing. The result is a consistent canvas app that works on different screen sizes.

## Why do Power Apps look unprofessional?

Most amateur-looking apps have a consistency problem. Controls are placed by eye, colors are picked per control and every maker builds a new header.

| What users see | Likely cause | Fix |
|---|---|---|
| Buttons slightly out of line | Controls placed by hand | Horizontal and vertical containers |
| Several shades of the brand color | Colors typed into single controls | One modern theme |
| Restless screens | Too many font sizes and gaps | A short type and spacing scale |
| Crowded screens, no response after a click | Too many controls, missing feedback | Fewer fields, clear messages |
| A different header in every app | Copy and paste between apps | Component library |
| Hard-to-read text or missing focus | No accessibility test | Contrast check and accessibility checker |

For a new app, work in this order. For an existing app, start with the theme.

## How should you lay out a canvas app screen?

Use horizontal and vertical containers as the skeleton of each screen. Microsoft recommends these auto-layout containers as the primary structure for responsive screens.

1. Under **Settings** > **Display**, turn off **Scale to fit**, **Lock aspect ratio** and **Lock orientation**, then select **Apply**.
2. Add one vertical container that fills the screen.
3. Put a header, a main area and, if needed, a footer inside it.
4. Make the main area a horizontal container with navigation and content.
5. As a rule of thumb, let one region absorb the extra space with **Fill portions** and give the others a fixed size.

Name what you build. Microsoft's coding guidelines use a three-character prefix plus the purpose, so a header container becomes `conHeader`. Screen names should be plain language and end in "Screen", because screen readers read them aloud.

The video says a horizontal container stacks its content vertically on a phone by itself, but a container keeps its set **Direction**. Items move to a new row only if **Wrap** is on and they no longer fit. The **Split-screen** template offers a ready-made pattern: two sections side by side on desktops, stacked on mobile devices.

For details, see [responsive layouts with containers and Wrap](https://www.m365.fm/community/u/mirko-p/blog/responsive-grid-layouts-power-apps-containers-no-breakpoints/).

## How do you use modern themes for consistent colors?

A modern theme is a predefined set of styles, such as colors, typography, borders and shadows, that Power Apps applies to your app. You choose one seed color, and Power Apps generates a 16-slot palette from it.

1. Go to **Settings** > **Updates** > **New** and turn on **Modern controls and themes**.
2. Select **Themes** > **Add a theme** > **Create custom theme**.
3. Enter the brand color, theme name and font, then select **Create**.

Leave **Lock primary color** off unless the exact brand shade is mandatory. By default, the palette is optimized for accessibility.

Don't type hex values into single controls. Reference the active theme so that colors follow when it changes. This example follows Microsoft's documentation; I haven't run it:

```power-fx
// Fill property of a classic button
App.Theme.Colors.Primary
```

Check the status of each control first. Microsoft's design guidelines say that only a subset of modern controls is generally available. The modern **Table** control is already deprecated: use the **Data grid** and migrate existing tables before June 1, 2027. See [modern data grid vs gallery](https://www.m365.fm/community/u/mirko-p/blog/power-apps-modern-data-grid-vs-gallery-when-to-use-which/).

## Which fonts and spacing should you use in Power Apps?

Use one font, a clear size hierarchy and the same few distances everywhere. Microsoft recommends a consistent font and a line length of 50 to 70 characters for readability.

These values are my starting point, not a Microsoft standard:

| Element | Starting value |
|---|---|
| Font sizes | Three: title, section heading, body |
| Gap between related controls | 8 |
| Gap between groups | 16 |
| Padding inside a region | 16 |
| Primary buttons per screen | One |

Set distances with the container's **Gap** and padding properties, not with empty labels or invisible shapes. Microsoft also recommends one fixed location for the primary button.

## How do you keep screens simple and give clear feedback?

Show only what the current task needs, and confirm every action.

- **Fewer elements:** remove unnecessary fields and duplicate steps. Microsoft suggests keeping a form on one screen, or splitting a long one into steps or tabs.
- **Simple navigation:** follow the order of the business process.
- **Visible response:** show a confirmation message or progress indicator after a submit.
- **Helpful errors:** say what went wrong and how to correct it. Mark required fields clearly.

## How do component libraries keep your branding consistent?

A component library is a shared container of reusable canvas components, such as headers and navigation menus.

The video says every app updates instantly when the library changes, but Microsoft Learn describes a manual step. Makers see a notification when they edit the app in Studio, then select **Review** and **Update**. List the apps that use the library so you can update, test and republish them.

Two settings decide whether branding holds:

- **Customization:** it's on by default. Makers can then create a local copy that no longer receives library updates. Turn it off for headers and navigation.
- **Input properties:** expose only what may vary, such as the title. Library components can't access app scope, so pass in values from the app.

Setup and publishing are covered in [how to build a component library](https://www.m365.fm/community/u/mirko-p/blog/build-component-library-reusable-canvas-app-components/).

## How do you make a canvas app accessible?

Check contrast, labels and keyboard use before you publish. In Power Apps Studio, open the **App checker** and select **Accessibility**.

- **Text contrast:** at least 4.5:1 for normal text and 3:1 for large text.
- **Icons and borders:** at least 3:1 against the surrounding color.
- **Labels:** set **AccessibleLabel** on every input control.
- **Keyboard:** never set **TabIndex** above 0, and keep the focus border visible.
- **Meaning:** don't rely on color alone. Add an icon or text to error messages.

A clean result isn't proof. Also go through the main task with the keyboard only. Then publish the app and resize the browser window, because the authoring canvas doesn't respond to sizing formulas.

## Who should own Power Apps design standards?

One team should own them, for example a Center of Excellence (CoE) that provides best practices, support and training. My recommendation is a small package: one theme, one component library, one starter app and a one-page checklist.

For roles and environments, see [how to build a citizen developer program](https://www.m365.fm/community/u/mirko-p/blog/citizen-developer-program-power-platform/).

## Sources

- [App design guidelines](https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/app-design-guidelines)
- [Responsive design guidelines](https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/responsive-design-guidelines)
- [Code readability](https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/code-readability)
- [Building responsive canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/build-responsive-apps)
- [Create responsive layouts in canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/create-responsive-layout)
- [Horizontal container control](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-horizontal-container)
- [Overview of modern controls and themes](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/modern-controls/overview-modern-controls)
- [Use modern themes in canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/modern-controls/modern-theming)
- [Recent modern control updates](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/modern-controls/modern-control-updates)
- [Key UI/UX design principles](https://learn.microsoft.com/en-us/dynamics365/guidance/develop/ui-ux-design-principles)
- [Recommendations for design standards](https://learn.microsoft.com/en-us/power-platform/well-architected/experience-optimization/design-standards)
- [Component library](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/component-library)
- [Component library ALM](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/component-library-alm)
- [Create a component for canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/create-component)
- [Accessible colors for canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessible-apps-color)
- [Create accessible canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessible-apps)
- [Review a canvas app for accessibility](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessibility-checker)
- [Power Platform Center of Excellence overview](https://learn.microsoft.com/en-us/power-platform/guidance/coe/overview)
