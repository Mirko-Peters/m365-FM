---
title: "Power Apps AI Charts: Build Them with Code Interpreter Prompts"
summary: "Power Apps AI charts come from a code interpreter prompt that runs Python, returns a base64 image, and shows it in your app. Setup, prompt rules and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [power-apps, code-interpreter-for-prompts, ai-builder, canvas-app, power-fx]
video: iGAjjou7Hx0
video_title: "Stop Using PowerApps Charts! (The AI Visualization Hack)"
video_date: 2026-12-06
keypoints:
  - "Code interpreter lets a prompt generate and run Python code for data analysis and visualizations such as charts and graphs."
  - "You turn on code interpreter per prompt: in the AI hub prompt editor, open the three dots in the Instructions section, then Settings."
  - "A canvas app calls a custom prompt with 'PromptName'.Predict(...), and the generated text is in the .text property of the result."
  - "Microsoft's own example asks the prompt to return the graph as a base64 encoded image and shows it with a data:image/png;base64 URI in an Adaptive Card."
  - "Code interpreter is available in all public clouds. Sovereign clouds aren't currently supported."
  - "Code generation and execution count as premium text and generative AI features for billing and licensing."
faq:
  - q: "Does an AI-generated chart update automatically when the data changes?"
    a: "No. The chart is a static image produced by one prompt run. When the user changes a filter, the app has to call Predict again and replace the image. Plan the refresh around a button or a deliberate event rather than every keystroke, because each run consumes capacity."
  - q: "Why do I get an error saying I don't have permission to use the model?"
    a: "Microsoft documents a 403 response with EntitlementNotAvailable or NoCapacity when the environment lacks AI Builder capacity. The fix is more capacity, not a permission change on the app. Check capacity in the environment before you blame the prompt."
  - q: "What happens if many users generate charts at the same time?"
    a: "Too many concurrent prompt calls per environment or tenant return a 500 error with MaxConcurrentPlexCallsReachedException. Microsoft advises sending fewer requests and retrying after a wait. No RetryAfter header is provided, so build your own short delay."
  - q: "Can a code interpreter prompt return several charts at once?"
    a: "No. Microsoft lists returning multiple file outputs in one prompt as unsupported. Analyzing multiple files in one prompt is also unsupported. If a screen needs two charts, use two prompt calls or combine both views into one image."
  - q: "Is there a no-code alternative for model-driven apps?"
    a: "Yes. Visualize with Copilot turns the current grid view into an interactive chart with 11 chart types, including bar, line, pie and bubble. It needs a Power Apps premium license in Power Apps model-driven apps (Dynamics 365 apps need an enterprise or premium license). Microsoft documents it for model-driven apps only, not for canvas apps."
---

Power Apps AI charts are images that a code interpreter prompt draws for you: the canvas app sends filtered data to a custom prompt, the prompt writes and runs Python that plots the chart, and the app shows the returned base64 image. You get full control over chart type, colors and labels, because the chart is defined in the prompt instead of in a chart control.

The setup takes four steps:

1. Turn on code interpreter in the prompt's settings.
2. Write instructions that fix chart type, colors, size and a base64 PNG output.
3. Add the prompt to the canvas app and call it with `Predict`.
4. Show the returned base64 string as an image in the app. Microsoft doesn't document this display step for canvas apps, so treat it as a community pattern.

## What are Power Apps AI charts?

A Power Apps AI chart is rendered by a prompt with code interpreter turned on and displayed in the app as an image. The app only displays; the prompt does the rendering.

Code interpreter is a prompt setting that lets the model generate and execute Python code. Microsoft lists data analysis, manipulation and visualization (charts and graphs) among its capabilities, together with Dataverse table data processing and complex math and statistics. Prompts themselves are built in the AI hub, the [AI Builder](https://www.m365.fm/entity/ai-builder/) area of Power Apps. New to AI Builder? Read [What Is AI Builder? A Beginner's Guide to Models and Credits](https://www.m365.fm/community/u/mirko-p/blog/what-is-ai-builder-beginners-guide/).

## How do you enable code interpreter for a prompt?

You enable code interpreter on each prompt in its settings. The path in Power Apps:

1. Go to make.powerapps.com, open **AI hub**, then **Prompts**, then **Build your own prompt**.
2. Enter a name for the prompt.
3. In the **Instructions** section, select the three dots (**…**) and then **Settings**.
4. Turn on **code interpreter** and close Settings.

If the toggle is missing or the prompt fails to run code, ask your Power Platform admin whether code interpreter is allowed in your environment.

## How do you call the chart prompt from a canvas app?

A canvas app calls a custom prompt through Power Fx with `'PromptName'.Predict(...)`. You add the prompt to the app under **Data** > **Add data**, then call it from a button.

The documented pattern looks like this:

```
Set(result, 'Task identifier'.Predict(TextInput1.Text));
```

The generated text is in `result.text`. For a chart, the prompt input is your filtered data as text, and the instructions tell the model to return only the image. Microsoft's own code interpreter example uses exactly this wording: "Make sure to return the graph as a base64 encoded image." In that example, an agent flow passes the base64 string to Copilot Studio, which displays it in an Adaptive Card image with a data URI that starts with `data:image/png;base64,` followed by the base64 string.

**Not documented by Microsoft:** Microsoft doesn't document showing a code interpreter image in a canvas app. The following is a community pattern, not an official procedure. Build the data URI from `result.text` and bind it to a control that can show images. The video uses an HTML text control for this step. Expect a clean base64 string only when the instructions demand it.

### How should you prepare the data for the prompt?

Send only the columns and rows the chart needs. Filter, sort and aggregate in Power Fx before the call, then pass a compact text version of the result.

My rules of thumb:

- **Filter in the app, not in the prompt.** Your formulas already know the business logic; every instruction you move into the prompt makes the run less predictable.
- **Flatten complex columns.** Choice, lookup, date and currency values should become plain text or numbers before you send them, so the model sees simple name and value pairs.
- **Check for empty values.** A blank field can make the model drop records from the chart. Show the payload in a label while testing so you can read exactly what the prompt receives.

## How do you write a reliable chart prompt?

A reliable chart prompt names the chart type, the exact colors, the font, the size and the output format. The model takes every word literally, so vague style words produce inconsistent charts.

Compare these two instructions:

| Prompt element | Vague | Precise |
|---|---|---|
| Chart type | "a nice chart" | "a horizontal bar chart, one bar per department" |
| Colors | "modern colors" | "bars #0078D4, highlight #D13438, no gradients" |
| Font | "clean typography" | "Segoe UI, 10 pt labels" |
| Size | not stated | "600 x 400 pixels" |
| Output | not stated | "Return only the base64 encoded PNG, no text" |

Make the chart type a variable: insert the value of a drop-down (bar, line, area) into the instruction string, so one prompt serves several chart types. While you tune the prompt, remove the "return only base64" line temporarily so you can read the model's full answer in the test pane, then put it back.

Microsoft's code interpreter examples point the same way: more detailed instructions give richer results, and the prompt should state the expected input, such as the required columns.

## What are the limits of AI-generated charts in Power Apps?

AI-generated charts are static images with capacity costs and documented limits. They suit on-demand visuals, not live dashboards.

| Limit | Details |
|---|---|
| Interactivity | A base64 PNG is a static image; a new chart needs a new prompt run |
| Outputs per run | Returning multiple file outputs in one prompt isn't supported |
| Capacity | Missing capacity returns 403 with `EntitlementNotAvailable` or `NoCapacity` |
| Concurrency | Too many concurrent calls return 500 with `MaxConcurrentPlexCallsReachedException` |
| Clouds | All public clouds; sovereign clouds aren't supported |
| Licensing | Code generation and execution count as premium generative AI features |
| Long runs | The Dataverse `Predict` message can answer 202, meaning the client must poll for the result |

For interactive visuals in model-driven apps, Microsoft publishes a sample PCF control that renders code interpreter output with the `text/html` MIME type as interactive HTML inside a form. That is a developer sample, not a canvas app control.

### When should you use Power BI or Visualize with Copilot instead?

Use Power BI when users need interactive, cross-filtered reports over large datasets. Use Visualize with Copilot in model-driven apps when users only need a quick chart of the current view.

| Need | Best fit |
|---|---|
| Custom-styled chart inside a canvas app, on demand | Code interpreter prompt |
| Interactive report with drill-down and refresh | [Power BI](https://www.m365.fm/entity/power-bi/) |
| Quick chart of a grid view in a model-driven app | Visualize with Copilot |

If you are still choosing between app types, see [Canvas vs Model-Driven Apps: Which Power Apps Type to Pick](https://www.m365.fm/community/u/mirko-p/blog/canvas-vs-model-driven-apps-which-to-pick/). My rule of thumb: if a chart has to change on every click, the AI chart approach is the wrong tool.

## Sources

- https://learn.microsoft.com/en-us/microsoft-copilot-studio/code-interpreter-for-prompts
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/code-interpreter-prompts-examples
- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/code-interpreter
- https://learn.microsoft.com/en-us/power-apps/developer/data-platform/code-interpreter-pcf-sample
- https://learn.microsoft.com/ai-builder/use-a-custom-prompt-in-app
- https://learn.microsoft.com/power-apps/user/visualize-data-in-copilot
