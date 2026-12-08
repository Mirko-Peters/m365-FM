---
title: "Copilot Studio Agent Hallucinating? Grounding Fixes That Work"
summary: "Copilot Studio agent hallucinating? Ground it in a knowledge source, turn off Allow ungrounded responses and Web Search, then test the exact failing question."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-studio, copilot-grounding, ai-hallucination, knowledge-source, generative-orchestration]
video: cQCHq9ri_vA
video_title: "Stop Your Copilot Studio Bot From Hallucinating: Grounding Guide"
video_date: 2026-10-28
keypoints:
  - "A Copilot Studio agent hallucinates most often when it answers without a knowledge source, so the model fills the gap with general knowledge."
  - "Allow ungrounded responses, in the Knowledge section of the Generative AI settings, decides whether the agent may answer without using a source or tool."
  - "With Allow ungrounded responses off, the fallback topic triggers in a turn where no knowledge source or tool was used, but Microsoft says general knowledge can still blend in."
  - "Web Search on the Overview page and Use information from the web in the Generative AI settings are the same control and search public sites indexed by Bing."
  - "A generative answers node with Search only selected sources turned on searches only the chosen sources, with no fallback to the agent-level set."
  - "My rule of thumb: reproduce the exact failing question in a fresh test chat, fix one thing, and rerun the same question before changing anything else."
faq:
  - q: "Why does my Copilot Studio agent answer correctly for me but not for colleagues?"
    a: "SharePoint, Dataverse and connector-based knowledge sources use the signed-in user's Microsoft Entra ID authentication. The agent only surfaces content that specific user can access. If a colleague lacks permission to the document, the agent finds nothing and may fall back to a vague or general answer."
  - q: "Why is a correct answer withheld after I turned off ungrounded responses?"
    a: "Microsoft Learn explains that with Allow ungrounded responses off, the agent returns an answer from a knowledge source only when it contains an in-text citation to that source. Add an instruction that tells the agent to cite its sources, and remove instructions that force output formats which drop citations."
  - q: "Can I upload any file as a knowledge source?"
    a: "No. Files larger than 512 MB are not supported, and neither are encrypted files with sensitivity labels or password protection. An agent can hold up to 500 uploaded files, and the source needs Dataverse search. Images only work when they are embedded in PDF files."
  - q: "Does a stricter content moderation level stop hallucinations?"
    a: "Not directly. Moderation filters potentially harmful content, and High is the default level. Lower levels generate more answers that might contain harmful content. A stricter level does not check whether an answer is factually grounded. Grounding settings and good sources do that job."
---

When a Copilot Studio agent is hallucinating, it usually answered without grounding: no knowledge source matched, so the model used its general knowledge and invented a plausible answer. The fix is to attach a trusted source, turn off **Allow ungrounded responses** and Web Search for factual topics, write instructions that demand citations, and retest the exact question that failed.

The video behind this article uses a classic example: an expenses policy agent that states the wrong hotel limit with full confidence. This guide turns that into a troubleshooting order based on Microsoft Learn, with the settings that actually control grounding.

## Why is my Copilot Studio agent hallucinating?

A hallucination is an answer that sounds right but has no basis in your data. In Copilot Studio it has a small set of causes, and each has a setting or a test that confirms it.

| Symptom | Likely cause | Where to check |
|---|---|---|
| Confident answer, no citation | Agent answered from general knowledge | Generative AI settings: Allow ungrounded responses |
| Answer cites an outside website | Web Search is on | Overview page: Knowledge section, Web Search |
| Right for the maker, vague for users | User has no access to the SharePoint or Dataverse content | Knowledge source permissions and authentication |
| Wrong document used | Several overlapping sources, weak descriptions | Knowledge page descriptions, node source selection |
| Works with clean wording, fails with casual wording | Retrieval or topic selection misses the phrasing | Test chat with activity map |
| Answer withheld although the source has it | No in-text citation while ungrounded responses are off | Agent instructions |

A quick test: if the answer has no citation, treat it as ungrounded until you prove otherwise.

## How do you ground a Copilot Studio agent in your own documents?

Add the authoritative document as a knowledge source and describe it precisely. Microsoft Learn says knowledge sources ground the agent's responses in enterprise data, and you can add them at the agent level on the **Knowledge** page or at topic level in a generative answers node.

To upload a file, open the agent, select **Add knowledge**, upload the file, give it a name and a detailed description, and select **Add to agent**. Uploaded files are stored in Dataverse. Learn lists these limits: no files over 512 MB, no files encrypted with sensitivity labels or passwords, and up to 500 files per agent.

For content that changes, SharePoint is often the better choice than an uploaded copy, because you maintain the document in one place and the agent respects the user's permissions. Learn notes that SharePoint, Dataverse and connector sources use the agent user's Microsoft Entra ID authentication, so the agent needs user authentication configured. That is also the most common reason an agent works for its maker and fails for everyone else, which I cover in [this SharePoint knowledge checklist](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-sharepoint-knowledge-works-for-maker-not-users/).

One clean policy document beats five overlapping ones. Descriptions guide generative orchestration, so write what each source covers and what it does not.

## Which Copilot Studio settings stop ungrounded answers?

Two agent settings and one node setting control whether the agent may answer outside your sources.

**Allow ungrounded responses** sits in the Knowledge section of the **Generative AI** settings and requires generative orchestration. When it is on, the agent may answer from general knowledge without using a source or tool. When it is off, the agent blocks any response in a turn where it used no knowledge source or tool, and the fallback topic triggers. Microsoft is explicit that this does not fully rule out general knowledge: the model can still blend it with retrieved content.

**Web Search** on the Overview page and **Use information from the web** in the Generative AI settings are the same control. It searches public websites indexed by Bing and runs in parallel with your configured public website sources. For an HR or finance agent, keep it off.

**Search only selected sources** in a generative answers node limits that node to the sources you pick. They replace the agent-level set, and there is no fallback to it. Use this for the topics where a wrong answer costs money or compliance.

A side effect to expect: with ungrounded responses off, the agent returns an answer from a knowledge source only when it includes an in-text citation. If the model drops the citation, the agent withholds the answer. Add a line such as "Always cite the source document for policy answers" to the agent's instructions, and avoid instructions that force formats which strip citations.

## How do you debug a hallucinated answer in the test pane?

Reproduce the exact user question, find what answered it, change one thing and rerun. Learn notes that the test conversation isn't cleared automatically when you save, so start each run with **Reset** to avoid earlier turns influencing the answer.

1. Reset the test chat, then paste the failing question word for word.
2. Watch the **activity map** to see which topic, tool or knowledge source the orchestrator chose. You can also turn on **Track between topics** from the three dots (**…**) menu at the top of the test panel.
3. If no knowledge source appears, check that the file or site is added and finished processing, and that its description matches the question.
4. If the wrong source appears, sharpen the descriptions or restrict the node with Search only selected sources.
5. Rerun the same question, then a casual rewrite and a version with a typo.

The three-variant test from the video is worth keeping: a formal question, a casual rewrite and a typo version. If only the formal one lands, retrieval or topic selection is too narrow. For topic-level misfires, see the [generative orchestration debugging checklist](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-generative-orchestration-wrong-topic-trigger-debugging/).

## Is the test pane enough before you publish?

No. Microsoft Learn describes the test panel as design-time validation that doesn't fully replicate all published channel behaviors, and warns that timer-based and background events might not fire there. You also test with your own permissions, which can hide access problems other users will hit.

Publish to a small pilot group first, give them a list of real questions including casual phrasings, and include at least one user who lacks access to a source document to confirm the agent does not cite it. Keep the question set and rerun it after every change to instructions or sources. A repeatable approach is described in [how to test AI agents in a repeatable way](https://www.m365.fm/community/u/mirko-p/blog/test-ai-agents-repeatable-way/).

## What can grounding not fix?

Grounding reduces invented facts. It does not fix a wrong or outdated source document, and it cannot answer questions your sources do not cover. If the policy itself is ambiguous, the agent will quote the ambiguity. Content moderation is a separate control for harmful content and does not check accuracy.

For policy agents, my rule is simple: if a human expert would need the document to answer, the agent must not answer without it. Set the switches accordingly and let the fallback topic hand off when nothing is found. More background on the concept is on the [Copilot grounding](https://www.m365.fm/entity/copilot-grounding/) page.

## Sources

- [Knowledge sources summary (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio)
- [Upload files as a knowledge source (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-file-upload)
- [Add a generative answers node (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/nlu-boost-node)
- [Orchestrate agent behavior with generative AI (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions)
- [Test your agent (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-test-bot)
