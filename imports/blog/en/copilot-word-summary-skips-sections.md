---
title: "Copilot in Word missed a section. How do I check it?"
summary: "Check a Copilot summary in Word against the original. Find missing decisions, verify citations and test whether a document qualifies for an automatic summary."
status: approved
publish: false
author: mirko-p
date: 2026-12-28
render: v2
topics: [copilot]
faq:
  - q: "Is 200 words the maximum length Copilot can summarize?"
    a: "No. Microsoft describes 200 words as the minimum for an automatically generated summary in Word. You can still request a summary for a shorter document."
  - q: "Does a citation prove that the whole sentence is accurate?"
    a: "A source can support part of a claim. Compare dates, names, conditions and exceptions with the actual text before relying on the sentence."
  - q: "Can I share the summary instead of the document?"
    a: "Check the intended audience and your organization's handling rules first. A summary can still reveal confidential information from the source."
---

A project plan says the pilot starts on 2 April. The appendix says the date applies only if the works council signs off. A one-line summary that drops the condition turns a target date into a commitment. This example shows how to check for that kind of omission in your own document.

## Is the summary missing or incomplete?

| Symptom | First check |
|---|---|
| No automatic summary appears | Check the account, license, organizational settings and where the file is saved. |
| A short memo has no automatic summary | Request a summary manually or ask in Copilot Chat in Word. |
| The summary omits a specific section | Ask about that heading and compare the result with the original. |
| The text is plausible but there is no reference near the end | Look up the relevant sentence yourself before using it. |

Microsoft documents a minimum of **200 words for automatic summaries**. Whether that preview opens automatically also depends on the work license and storage in OneDrive or SharePoint. [Microsoft's Word guidance](https://support.microsoft.com/en-US/Word/copilot/create-a-summary-of-your-document-with-copilot-in-word) distinguishes the automatic preview from an on-demand request.

## A prompt for checking decisions

Open the version you want to review. Try this prompt in Word, replacing the example headings with real headings from your document.

**Use only this document. Read “Decision log” and “Conditions for launch”. Make one row per decision with the date, owner, condition and a short exact quote. Include the heading where you found each quote. Write “not stated” for missing values.**

Now ask a narrower follow-up. **Which statements in the appendix change the meaning of the 2 April launch date? Quote each one and explain its effect in one sentence.**

## How to verify the response

1. Use Find in Word to locate each quoted phrase. If the phrase is absent, mark it unverified.
2. Read the paragraph before and after the match. Look for words such as “unless”, “subject to” or “proposed”.
3. Compare the table with the headings for decisions, exceptions and appendices. Check dates against the current version.
4. Rewrite any unsupported sentence. For the example, use “The team targets 2 April, subject to works council approval.”

If Copilot cannot access the file at all, check [file access and search visibility](https://www.m365.fm/community/u/mirko-p/blog/copilot-not-finding-files-permission-checks/) before changing your prompt.

## A quick test for the next document

Choose one known fact each from the beginning, middle and end. Ask for all three and record which claims you can verify. This small sample can reveal an omission. A decision with legal or financial consequences still warrants a complete review by the responsible person.

[Microsoft's prompt guidance](https://support.microsoft.com/en-us/word/copilot/write-effective-prompts) explains how to specify the source and output. The episode [How to prompt Microsoft Copilot](https://www.m365.fm/show/episodes/microsoft-copilot-prompting-art-science-or-misdirection/) explores how the question shapes the answer.
