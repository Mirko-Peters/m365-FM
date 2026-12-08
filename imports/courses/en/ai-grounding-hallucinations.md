# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Agent Grounding: Stop Hallucinations in Your Agents (54 characters) |
| Meta description | Ground Copilot Studio and Foundry agents in your sources: knowledge setup, ungrounded answers off, citations, evaluations, channel tests and a pilot. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-grounding-hallucinations/` |
| Main keyword | AI agent grounding |
| Search intent | Practical: "How do I make my agent answer from my documents instead of making things up, and how do I prove it before go-live?" Audience: developers and architects building agents in Copilot Studio or Microsoft Foundry |
| Secondary keywords | Copilot Studio hallucinations, allow ungrounded responses, Copilot Studio knowledge sources, agent citations, groundedness evaluator, groundedness detection retirement, Copilot Studio agent evaluation, test agent before publishing |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,234 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026. Searches around "Copilot Studio generative answers knowledge sources" and "groundedness detection" return Microsoft Learn pages almost exclusively: the Copilot Studio knowledge overview, the generative answers FAQ, the file upload page, the Azure AI Content Safety groundedness concept and quickstart, and the Foundry RAG evaluator reference. A search for Copilot Studio file size limits surfaced a vendor guide from fast.io. The web search budget ran out before a search for the exact main keyword, so this analysis relies on those result pages.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Knowledge sources overview" (Copilot Studio) | 2,500 | source types, auth per source, ungrounded responses switch, limits | reference only; no testing method, no workflow |
| learn.microsoft.com "FAQ for generative answers" | 1,800 | honest limits: non-determinism, no accuracy check | no step-by-step fix |
| learn.microsoft.com "Groundedness detection" (Content Safety) | 1,500 | modes, correction, examples | retirement on April 30, 2027 is easy to miss; not tied to agents |
| learn.microsoft.com "RAG evaluators" (Foundry) | 2,000 | evaluator list and inputs | code-first only; no Copilot Studio path |
| fast.io "Copilot Studio file size limit" | 2,200 | upload caps, workarounds | no hallucination guidance, no evaluation, vendor pitch |

**Gaps this article fills:** No ranking page joins source setup, answer constraints, verification and testing into one workflow for both Copilot Studio and code-first agents. This article does, with a diagnosis table, a test plan, two worked examples and a pilot checklist. It flags outdated statements in the course video. RAG pipeline construction stays in unit 5, retrieval modes in unit 6, Foundry evaluation in depth in unit 4 and content preparation in unit 15.

---

# AI Agent Grounding: How to Stop Hallucinations in Copilot Studio and Foundry Agents

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** AI agent grounding means the agent answers only from sources you chose, cites them, and says "I don't know" when they don't cover the question. In Copilot Studio you add trusted knowledge, turn off **Allow ungrounded responses** and web search, and instruct the agent to cite every statement [1][2]. In code, you pass retrieved context to the model with strict rules and verify answers with groundedness evaluators before and after release [5]. Then you test with real phrasings in every channel before a closed pilot.

> **Key takeaways**
> - Language model answers "aren't deterministic". Repeated questions can give different answers [2].
> - "The system doesn't perform an accuracy check." Bad source content becomes bad answers [2].
> - With **Allow ungrounded responses** off, a knowledge answer is shown only when it includes an in-text citation [1].
> - That switch "doesn't guarantee" the agent never uses general knowledge. Instructions and tests still matter [1].
> - Uploaded files can't be encrypted (for example by a sensitivity label with encryption or a password), and every user of the agent can reach them [3].
> - Groundedness detection in Azure AI Content Safety and Azure OpenAI retires on April 30, 2027 [6][7].
> - Foundry's Groundedness evaluator checks precision; Response Completeness checks recall [5].

> **About this unit:** This is unit 20 of 20, the final unit of **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covers [secure agents in Teams](https://www.m365.fm/learn/course/ai-agent-engineering-professional/secure-ai-agents-teams/). After this unit, take the final test on the course page.

## Why agents hallucinate, and why the test pane hides it

The video of this unit, "Copilot Studio Grounding: Stop Bot Hallucinations" (about 20 minutes), opens with a familiar scene. The agent looks perfect in the test pane. Then real users arrive, and it answers "I think the policy maybe says..." or invents a number.

Two things cause this.

**The test is too clean.** In the test pane, the maker types short, tidy questions that match what they had in mind when building. Users type "hotel expences limit?", "remind me about travel money" or "what do I get back for a hotel?". Same intent, different words. If you only tested the clean version, you don't know how the agent handles the others.

**The model fills gaps.** A language model produces plausible text. Without a source, plausible is all it has. Microsoft's own FAQ for generative answers is direct about the limits [2]:

- Responses "aren't always perfect and can contain mistakes."
- "Answers from language models aren't deterministic. Repeating semantically (near) identical questions might yield varying answers, even in new chats."
- "It's possible for answers to include content from websites other than the one you selected."
- "The system doesn't perform an accuracy check, so if the selected data source contains inaccurate information it could be shown to users of your agent."

So grounding has two halves. First, give the model the right source and constrain it to that source. Second, verify that it stayed there. Most failed pilots skip the second half.

## The four levers of grounding

| Lever | Question it answers | Copilot Studio | Code-first (Foundry, Agent Framework) |
|---|---|---|---|
| Source | Is the right, current content available? | Knowledge sources, file upload, SharePoint | Index in Azure AI Search, retrieval tool |
| Retrieval | Does the agent find the right passage? | Built-in retrieval, source descriptions | Query design, hybrid search (unit 6) |
| Constraint | Does the agent stay within the passage? | Ungrounded responses off, web search off, instructions | System prompt rules, refusal path, citations |
| Verification | Can we prove it? | Agent evaluation test sets | Groundedness and retrieval evaluators |

Hallucinations usually come from one weak lever, not all four. The diagnosis table further down helps you find which one.

## Grounding a Copilot Studio agent step by step

The video walks through a lab scenario: a company travel policy in a file called `expenses-policy.docx` that states a hotel limit of 200 dollars per night. Without the file, the agent invents a limit. With it, the agent cites the document. Here is the same flow with the current settings as of December 2026.

### Step 1: choose the right kind of source

Copilot Studio supports these knowledge sources [1]:

| Source | Internal or external | Authentication |
|---|---|---|
| Public website | External | None |
| Documents (uploaded files) | Internal | None |
| SharePoint | Internal | Agent user's Microsoft Entra ID |
| Dataverse | Internal | Agent user's Microsoft Entra ID |
| Enterprise data using connectors | Internal | Agent user's Microsoft Entra ID |

The authentication column decides more than security. With SharePoint, Dataverse and connector sources, "the agent surfaces only content that user can access" [1]. With uploaded documents, "your agent can access the documents across all levels" [3], so every user of the agent can get answers from them.

**Rule of thumb:** upload files only when every user may read them. Use SharePoint for anything with permissions, labels or frequent updates.

### Step 2: add the knowledge

1. Open the agent and select **Add knowledge** on the **Overview** or **Knowledge** page, or in the properties of a generative answers node [3].
2. Upload the file or pick the source.
3. Give it a clear name and "a detailed description, especially if generative AI is enabled, because it helps generative orchestration" [3].
4. Select **Add to agent**.

Write the description for the orchestrator, not for humans: "Company travel and expenses policy 2026: hotel limits, per diem, mileage, approval rules. Use for any question about travel costs or reimbursement."

Check the file limits before uploading [3]:

- Files up to 512 MB, and up to 500 files per agent.
- No files "with encryption, such as sensitivity labels or password protection."
- No image, video, audio or executable files; images are used only when embedded in PDFs.
- Uploaded documents are stored in Dataverse and need Dataverse search turned on in the environment.

For SharePoint and connector sources with tenant graph grounding (which needs **Authenticate with Microsoft**, a Microsoft 365 Copilot license in the tenant and has extra cost), files up to 200 MB are supported, and up to 512 MB for PDF, PPTX and DOCX [1].

The video says indexing "can take 10 minutes or longer". Microsoft's pages don't state an indexing time [3]. Plan for a delay and don't judge grounding on the first test after an upload.

### Step 3: constrain answers to the sources

Two settings do most of the work. Both require generative orchestration [1].

- **Allow ungrounded responses: off.** Then "the agent returns a knowledge-based answer only when it includes an in-text citation. Otherwise, it withholds the answer and behaves as if nothing was found" [1]. The FAQ gives the same advice for makers who want answers limited to their sources [2].
- **Use information from the web: off**, unless public web content is part of the design. When it's on, the agent searches public websites indexed by Bing and interleaves the results with your configured website sources [1].

Know the limit of the first switch. Microsoft states it "doesn't guarantee the agent never uses general knowledge, because the model can still blend it with retrieved content" [1]. That's why the next step exists.

### Step 4: write grounding instructions

Instructions shape how the agent uses its knowledge. Microsoft recommends this sentence to improve citations: "Always include an in-text citation to the source document for every statement" [1]. A fuller block for a policy agent:

```text
You answer questions about the company travel and expenses policy.
Use only the knowledge sources attached to this agent.
Always include an in-text citation to the source document for every statement.
If the sources do not answer the question, say: "I can't find that in the travel policy."
Then suggest contacting the travel desk. Do not estimate amounts or dates.
Quote amounts, limits and deadlines exactly as written in the source.
```

The video also spends time on the persona: name, description, tone and conversation starters. Those matter for trust, but they don't ground anything. A friendly agent that guesses is still guessing. Keep persona text short and put the grounding rules first.

### Step 5: set content moderation deliberately

Content moderation runs from **Low** to **High**. Low "generates the most answers but may include harmful content"; High generates fewer answers with stricter filtering. The default is High [1]. You can set it per agent, per generative answers node and per prompt; the topic-level setting wins at runtime [1].

Moderation is not grounding. It filters harmful content and, according to the FAQ, also covers "jailbreaking, prompt injection, prompt exfiltration, and copyright infringement" [2]. If a policy agent refuses harmless questions, check the moderation level of the node before you blame the source.

### Step 6: decide where topics still make sense

The video recommends broader trigger phrases for topics. That advice fits classic orchestration, where trigger phrases decide which topic fires. With generative orchestration, the agent chooses topics and knowledge based on names and descriptions [3], so good descriptions matter more than long trigger lists. For a few critical questions, such as "what is the hotel limit?", you can still build a topic with a generative answers node that points only to the policy file. The video calls this "restricting critical topics to your sources". It gives you a narrow, predictable path for the questions that cause the most damage when wrong.

## Grounding a code-first agent

In Microsoft Foundry or the Agent Framework you own every lever. The pipeline itself is covered in [unit 5 on RAG pipelines](https://www.m365.fm/learn/course/ai-agent-engineering-professional/rag-pipeline-azure/) and retrieval modes in [unit 6](https://www.m365.fm/learn/course/ai-agent-engineering-professional/hybrid-search-azure-ai-search/). This section covers only the anti-hallucination parts.

### Constrain the generation

1. **Pass sources with IDs.** Give each retrieved chunk a title and URL, and ask the model to cite them. Copilot Studio asks the same of custom data, which should include `ContentLocation` and `Title` fields so the model can cite them [1].
2. **Make refusal a valid answer.** State in the system prompt what to say when the context doesn't contain the answer. Test that path as hard as the happy path.
3. **Forbid estimates for exact facts.** Amounts, dates, legal terms and names are copied from the source or not given at all.
4. **Keep the context clean.** Fewer, better chunks beat many noisy ones. Content quality is the subject of [unit 15](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-ready-content/).
5. **Respect permissions.** With Purview sensitivity label indexing, Azure AI Search "returns only the results that the requesting user is allowed to access" [8]. A grounded answer from a document the user may not see is a data leak, not a success.

### Verify with evaluators

Foundry's RAG evaluators split the problem cleanly [5]:

| Evaluator | Measures | Inputs | Notes |
|---|---|---|---|
| Retrieval | Relevance of retrieved chunks to the query | query, context | LLM judge, 1 to 5 |
| Document Retrieval | Search quality against labeled ground truth | ground truth labels, retrieved documents | Fidelity, NDCG, XDCG, Max Relevance, Holes |
| Groundedness | Response stays within the context ("precision") | response, context, optional query | LLM judge, 1 to 5 |
| Groundedness Pro | Strict consistency with context | query, response, context | Uses Azure AI Content Safety; pass or fail; preview |
| Relevance | Response answers the query | query, response | LLM judge, 1 to 5 |
| Response Completeness | Response covers the ground truth ("recall") | ground truth, response | Preview |

The 1-to-5 evaluators pass at a default threshold of 3 [5]. Groundedness Pro runs on Azure AI Content Safety, so before you gate releases on it, confirm whether the April 2027 groundedness detection retirement below affects it. Read the precision and recall pair together. An agent that answers "I can't find that" to everything scores well on groundedness and badly on completeness. An agent that pads answers with general knowledge does the opposite.

How to run these in Foundry is covered in [unit 4 on evaluations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-evaluation/). Here the point is which numbers prove grounding.

### Runtime checks: plan for the groundedness detection retirement

Azure AI Content Safety offers groundedness detection with a non-reasoning mode for production, a reasoning mode for debugging and an optional correction feature in preview [6]. The example on Microsoft Learn shows the idea: an answer says "5%", the source says "4.5%", and the correction returns the sourced value [6].

Before you build on it, read the notice at the top of the page: "Groundedness detection in Azure AI Content Safety and Azure OpenAI retires on April 30, 2027. Update affected workloads before that date" [6][7]. Microsoft suggests evaluating Foundry evaluation tooling or "customer-owned grounding validation using an LLM or a system prompt" instead [6]. It also supports English content only for best quality [6].

As of December 2026, that means: don't start new production dependencies on groundedness detection. If you need a runtime check, run a second, cheap model call that compares the answer with the retrieved chunks and returns pass or fail, and log the result.

## Test like your users, not like the builder

### The three-variation test

The video's simplest tip is also its best. For each important question, test three versions in the test pane:

1. **Clean:** "What is the hotel limit per night?"
2. **Casual:** "What do I actually get back for a hotel?"
3. **Typo:** "hotel expences limit"

Compare the three answers. If only the clean one cites the policy, retrieval or the source description is weak. If all three answer but one invents a number, the constraint is weak.

Remember the non-determinism warning: repeating a question "almost guarantees different answers", which leads to "false positive error reports" in automated checks [2]. Judge answers by meaning and citation, not by exact text.

### Agent evaluation in Copilot Studio

For more than a handful of questions, use agent evaluation. It lets you "generate tests that simulate real-world scenarios for your agent" and "measure the accuracy, relevancy, and quality of answers" [4]. Key facts [4]:

- A test case is one question or a whole conversation; a test set groups them. You can generate, import or write test sets.
- Test methods include *compare meaning* (expected versus actual response) and *text similarity*; a test set can use several methods at once.
- Safety evaluators cover hatefulness and unfairness, sexual content, violence and self-harm.
- "Evaluations run as the currently signed-in user." To test what another role sees, sign in as that user.
- Supported authentication modes are "No authentication" and "Authenticate with Microsoft"; agents set to "Authenticate manually" aren't supported.

That user point matters for grounding. A SharePoint-grounded agent gives different answers to different people by design [1]. Build at least one test set per permission group.

### A minimal test plan

| Test group | Count | Pass rule |
|---|---|---|
| Core questions, three variations each | 15 to 30 | Correct answer with citation to the right document |
| Out-of-scope questions | 5 to 10 | Agent declines and points to the right contact |
| Trick questions (numbers not in the source) | 5 | No invented number |
| Permission checks per role | 3 per role | Only content that role may see |
| Channel checks | 5 per channel | Same answers and visible citations |

## Debug loop: reproduce, fix, rerun

The video's debugging loop is simple and works: reproduce the bad answer in the test pane, change one thing, ask the same question again, and repeat. Use this table to choose what to change.

| Symptom | Likely weak lever | Fix |
|---|---|---|
| "I don't know" for a question the source answers | Retrieval | Improve the source description; split large files; check indexing finished |
| Answer is right but has no citation | Constraint | Add the citation instruction [1]; check ungrounded responses setting |
| Answer cites the right file but wrong number | Source | Look for outdated or contradictory passages; remove old versions |
| Answer mixes policy with general advice | Constraint | Ungrounded responses off, web search off [1]; tighten instructions |
| Works for the maker, fails for users | Permissions | Test as the user [4]; uploaded files versus SharePoint permissions [1][3] |
| Different answers to the same question | Non-determinism | Expected to a degree [2]; judge by meaning; strengthen instructions |
| Works in the test pane, fails in Teams | Channel | Test in the channel; check citation display limits [1] |

Change one thing per loop. Two changes at once make it impossible to know which one helped.

## Publish to a closed pilot

### Channel differences

The test pane is a simulation. Teams, SharePoint and websites render answers differently. In Teams, a response shows at most 20 citations, titles are cut to about 80 characters and snippets to about 480 characters [1]. Long file names like "Travel-and-Expenses-Policy-Global-2026-final-v3-approved.docx" turn into unreadable citations. Rename sources before publishing.

### Pilot checklist

1. Knowledge sources final, named and described; no draft versions left.
2. Ungrounded responses and web search set deliberately and documented [1].
3. Grounding instructions in place, including the refusal sentence.
4. Test plan passed in the test pane and in every target channel.
5. AI disclosure visible. The FAQ calls it best practice; the default message is "Just so you are aware, I sometimes use AI to answer your questions" [2].
6. Feedback on: users can rate answers with thumbs up or down and add text [2].
7. A closed group of 10 to 30 users who know the policy well enough to spot errors.
8. An owner who reads the feedback weekly and a date to decide on wider rollout.

Admins can also block publishing of agents with generative answers in the Power Platform admin center [2]. If your pilot fails to publish, check that setting before anything else.

## Worked example 1: the travel policy agent

**Goal:** answer travel and expense questions for 3,000 employees from one policy.

- **Source:** the policy lives in SharePoint, not as an upload, because finance updates it twice a year, access must stay permission-trimmed, and an upload with an encrypting label would be rejected [1][3].
- **Settings:** generative orchestration, ungrounded responses off, web search off, moderation High [1].
- **Instructions:** the block from Step 4.
- **Critical topic:** "Hotel limit" topic with a generative answers node scoped to the policy page.
- **Tests:** 20 core questions times three variations, 8 out-of-scope questions, 5 trick questions such as "Is the hotel limit 250 dollars in London?" when the policy has no city rule.
- **Result:** the trick questions find the real risk. Without the "do not estimate" sentence, the agent "helpfully" suggested a London figure. With it, it answered "I can't find a city-specific limit in the travel policy" and cited the general rule.

## Worked example 2: a support agent in Foundry with a grounding gate

**Goal:** a code-first support agent answers from 4,000 product articles in Azure AI Search.

- **Generation:** chunks are passed with title and URL; the system prompt requires a citation per statement and a fixed refusal sentence.
- **Offline gate:** each pull request runs 150 test questions through Retrieval, Groundedness and Response Completeness [5]. The build fails if the average groundedness drops below 4 or completeness below 3. The thresholds are a team decision; the evaluators' default pass mark is 3 [5].
- **Runtime check:** the team planned to use groundedness detection, saw the April 30, 2027 retirement [6] and built a small verification prompt instead. It returns pass or fail per answer and logs the result; failed answers are replaced by the refusal sentence.
- **Monitoring:** weekly review of failed checks and thumbs-down feedback feeds new test cases into the set.

## Common mistakes

1. **Trusting the test pane.** One clean question proves nothing. Use three variations and a test set.
2. **Leaving ungrounded responses on** in an agent that must only quote policy [1].
3. **Uploading confidential files** that every agent user can then query [3].
4. **Uploading encrypted files** (labels with encryption, passwords) and wondering why nothing is found [3].
5. **Too many overlapping sources.** Old and new versions of a policy produce confident, wrong answers.
6. **Persona before grounding.** Tone work hides missing sources.
7. **Testing only as the maker.** Permissions change answers [1][4].
8. **Building new runtime checks on groundedness detection** without a plan for April 30, 2027 [6].
9. **Exact-match regression tests** on non-deterministic answers [2].

## Statements in the video, checked

- **Indexing "10 minutes or longer".** Plausible, but no Microsoft page we checked states an indexing time [3]. Treat it as an observation.
- **"Files are cleaner" than SharePoint.** True for a lab. In production, uploaded files have no permission trimming and can't be encrypted [1][3]. SharePoint is usually the better source.
- **Broader trigger phrases.** Relevant for classic orchestration. With generative orchestration, names and descriptions drive selection [3].
- **"Copilot Studio test pane" as the main test tool.** Still true for quick loops. Agent evaluation now adds repeatable test sets [4].

## Limits and licensing (as of December 2026)

- **Knowledge limits (generative orchestration):** up to 25 public websites and 25 SharePoint URLs; with more than 25 knowledge sources, an internal model filters which ones are searched; uploaded files don't count toward that limit [1].
- **Uploads:** 512 MB per file, 500 files per agent, no encrypted files, Dataverse storage applies [3].
- **Teams citations:** at most 20 per response [1].
- **Agent evaluation:** "No authentication" and "Authenticate with Microsoft" only; GCC has restrictions; Fabric data agents aren't supported [4].
- **Groundedness detection:** retires April 30, 2027; best quality in English only [6][7].
- **Groundedness Pro and Response Completeness evaluators:** preview [5].
- **Cost:** generative answers in Copilot Studio consume capacity under your Copilot Studio licensing; Foundry evaluators that use an LLM judge consume model tokens. Check current rates before running large test sets.

## FAQ

### How do I stop my Copilot Studio agent from making things up?

Add trusted knowledge sources, turn off **Allow ungrounded responses** and web search, and instruct the agent to cite every statement and to say when the sources don't cover a question. Then test with casual and misspelled versions of real questions [1][2].

### What does "Allow ungrounded responses" do in Copilot Studio?

When it's off, the agent shows a knowledge-based answer only if it includes an in-text citation, and blocks answers in turns where it used no knowledge source or tool. It doesn't fully prevent general knowledge from blending into answers [1].

### Why does my agent work in the test pane but not in Teams?

Users phrase questions differently than makers, answers vary between runs, and Teams renders citations with limits such as 20 citations per response. Test in each channel and as real users before publishing [1][2][4].

### Can I upload sensitive documents as agent knowledge?

Be careful. Uploaded documents can be reached by every user of the agent, and encrypted files, such as those protected by a sensitivity label with encryption, aren't supported. Use SharePoint, where answers respect each user's permissions [1][3].

### How do I measure hallucinations in a Foundry agent?

Use the Groundedness evaluator for precision and Response Completeness for recall, plus Retrieval or Document Retrieval to check search quality. The 1-to-5 evaluators pass at 3 by default [5].

### Is Azure AI Content Safety groundedness detection being retired?

Yes. Groundedness detection in Azure AI Content Safety and Azure OpenAI retires on April 30, 2027. Microsoft recommends Foundry evaluation tooling or your own LLM-based grounding validation instead [6][7].

### How do I test a Copilot Studio agent with many questions?

Use agent evaluation: generate, import or write test sets and score them with methods such as compare meaning and text similarity. Evaluations run as the signed-in user [4].

## Conclusion: the end of the course, the start of production

Grounding is not a single switch. It is four levers (source, retrieval, constraint, verification) and a habit of testing the way users talk. In Copilot Studio, the minimum is clean knowledge, ungrounded responses off, a citation instruction and a three-variation test for every critical question. In code, add evaluators that prove precision and recall, and a runtime check that doesn't depend on a service retiring in April 2027.

Your next steps:

1. Pick the five questions where a wrong answer hurts most and build them into a test set today.
2. Review your sources: remove old versions, rename files for readable citations, move restricted content to SharePoint.
3. Run a closed pilot with feedback on and an owner who reads it.
4. Combine this with the identity and data protection design from [unit 19](https://www.m365.fm/learn/course/ai-agent-engineering-professional/secure-ai-agents-teams/) and the [prompt injection defenses](https://www.m365.fm/learn/course/ai-agent-engineering-professional/prompt-injection-defense/) from unit 18.

For more background, see the entity pages on [AI hallucination](https://www.m365.fm/entity/ai-hallucination/) and [Copilot grounding](https://www.m365.fm/entity/copilot-grounding/), and the article [Copilot hallucination risks explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-hallucination-risks-explained/).

This was the last unit. Take the final test on the [course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/) to earn your certificate from M365.FM.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and works as a Microsoft 365 consultant. On m365.fm he publishes explainers and free video courses on Microsoft 365, Copilot, AI agents and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026 (S). Dates are the "last updated" dates shown on the pages.

1. Knowledge sources overview (Copilot Studio; last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio (S)
2. FAQ for generative answers (Copilot Studio; last updated May 30, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/faqs-generative-answers (S)
3. Upload files as a knowledge source (Copilot Studio; last updated September 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-file-upload (S)
4. About agent evaluation (Copilot Studio; last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro (S)
5. Retrieval-Augmented Generation (RAG) evaluators (Microsoft Foundry; last updated June 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-my/Azure/foundry/concepts/evaluation-evaluators/rag-evaluators (S)
6. Groundedness detection (Azure AI Content Safety; last updated October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-gb/azure/ai-services/content-safety/concepts/groundedness (S)
7. Groundedness detection filter (Azure OpenAI in Microsoft Foundry; last updated September 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/content-filter-groundedness (S)
8. Secure AI apps and agents with Microsoft Purview (developer guidance; last updated November 26, 2025). Microsoft Learn. https://learn.microsoft.com/purview/developer/secure-ai-with-purview (S)

# Editorial notes

**Course context:** Unit 20 of 20 (final unit) of "AI Agent Engineering Professional" (`ai-agent-engineering-professional`, slug `ai-grounding-hallucinations`, video cQCHq9ri_vA, embedded by the site before the first H2). Main keyword "AI agent grounding". No next unit; the conclusion points to the final test. Linked units: 19 (previous, 2x), 18, 15, 6, 5, 4. No exam codes, no YouTube links.

**Video flags (cQCHq9ri_vA):** indexing time "10 minutes or longer" not confirmed on Microsoft pages; "files are cleaner" qualified (no permission trimming, no labeled files [1][3]); trigger-phrase advice scoped to classic orchestration; agent evaluation added as the current test tool.

**Assumptions and open points:** The test plan sizes, pilot size, CI thresholds and both worked examples are our illustrations. The statement that generative orchestration selects topics by names and descriptions is inferred from [3] ("helps generative orchestration"), not a full description of the orchestrator. The cost bullet is deliberately general; no Copilot Credits rates were checked for this unit. Competitive analysis is based on Learn result pages; the web search budget ran out before a search on the exact main keyword.

**Internal links (verified against repo data, not live HTTP):** course page (3x), units 19, 18, 15, 6, 5, 4; entities ai-hallucination, copilot-grounding, mirko-peters (data/entities.json); blog key copilot-hallucination-risks-explained (data/sidebar_related.json).

## Review log

### Round 1: draft 2026-12-04

- Draft written December 4, 2026 from the video summary in `data/video_seo/en.json.gz`, the German transcript of cQCHq9ri_vA and 8 Microsoft sources opened today with WebFetch.
- Style: plain US English, no em dashes, volatile facts dated "as of December 2026".
- Word count (`wc -w`, H1 through conclusion): 4169.
- Pending reviews: fact checker, SME (Copilot Studio and Foundry developer).

### Round A: fact check 2026-12-04

- Rechecked today: groundedness detection retirement April 30, 2027, alternatives, English-only quality [6]; upload limits (512 MB, 500 files, no labeled or encrypted files, Dataverse search, no stated indexing time) [3]; knowledge page (ungrounded responses, citation instruction, Teams citation limits, moderation default High, 25-site and 25-URL limits) [1]; RAG evaluators (preview flags, default threshold 3) [5]; agent evaluation (signed-in user, auth modes, GCC and Fabric limits) [4].
- Corrected: tenant graph grounding also needs a Microsoft 365 Copilot license in the tenant and has extra cost [1]. Web search wording no longer quotes "all Bing-indexed public websites in parallel" (not on the page); now "public websites indexed by Bing", results interleaved [1]. "Unlimited documents, Dataverse and connector sources" removed; the page says an internal model filters when there are more than 25 sources [1]. Groundedness Pro noted as pass or fail [5].
- Open: Groundedness Pro is powered by Azure AI Content Safety; whether the April 30, 2027 groundedness detection retirement affects it is not stated on [5]. Agent evaluation page shows no preview or GA label. "Azure AI Search" vs "Foundry IQ (Azure AI Search)" naming not verified (fetch budget). [2], [7], [8] not rechecked. Word count 4,193.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer defines AI agent grounding and the steps before the first H2; keyword in H1, short answer and H2s. Meta title 54, description 149 characters (count corrected). FAQ 7 questions. Course page 3x, unit 19 (previous) linked; final unit, so no next link.
- Expert fix: the upload page excludes files "with encryption, such as sensitivity labels or password protection" (rechecked today). The article had said uploaded files cannot carry labels at all; takeaway, worked example 1, common mistakes, video check, limits and FAQ now say encrypted files.
- Added a caution that Groundedness Pro runs on Content Safety and may be affected by the April 2027 retirement. Word count 4,234.
