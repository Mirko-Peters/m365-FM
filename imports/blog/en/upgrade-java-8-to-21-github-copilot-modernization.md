---
title: "Upgrade Java 8 to 21 With GitHub Copilot Modernization"
summary: "Upgrade Java 8 to 21 with GitHub Copilot modernization: prerequisites, the plan.md review, build and CVE checks, and when to use the cloud agent instead."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [java, github-copilot, github-copilot-agent-mode, github-copilot-coding-agent, azure-app-service]
video: eIIw7HX2rso
video_title: "How to Upgrade Java 8 to 21 with AI Agents (Fast & Secure)"
video_date: 2026-10-26
keypoints:
  - "GitHub Copilot modernization upgrades Java projects between versions 8, 11, 17, 21 and 25 and supports Maven and Gradle projects."
  - "Microsoft's FAQ says the tool is available with any GitHub Copilot plan; modernization tasks consume premium requests."
  - "The agent writes a plan.md first and waits for your confirmation before it changes any code."
  - "After the code steps, the agent scans dependencies for CVEs, upgrades affected libraries and lists unfixable CVEs in summary.md."
  - "Gradle projects need the Gradle wrapper version 5 or later, and Kotlin DSL build scripts are not supported."
  - "In the Copilot cloud agent, each upgrade runs on its own appmod/java-upgrade branch and ends with a pull request."
faq:
  - q: "Do I need both JDK 8 and JDK 21 installed?"
    a: "Yes. Microsoft's quickstart asks for the source and the target JDK. Where the source JDK is available, the agent runs a baseline build with it first, then validates every step against the new one. It records both JDK paths in the Available Tools section of plan.md."
  - q: "Can I upgrade Spring Boot in the same run?"
    a: "Yes. When the project uses Spring Boot, the agent asks for the target Spring Boot version together with the Java version. Derived upgrades such as the javax to jakarta namespace move for Spring Boot 3.x appear in plan.md, so you can review them before anything changes."
  - q: "Does GitHub Copilot modernization store my source code?"
    a: "Microsoft's FAQ says no. It uses GitHub Copilot the same way you do when editing code and doesn't keep code snippets beyond the session. Custom skills aren't collected either, but usage telemetry is."
  - q: "What do I do when the agent stops after showing the plan?"
    a: "It is waiting for you. Type yes or continue in chat. If it keeps asking you to select Continue, Microsoft suggests Always Allow in VS Code and raising chat.agent.maxRequests to 300."
  - q: "Can I upgrade many applications at once?"
    a: "You can scan many projects with the AppCAT CLI and its bulk option. Microsoft still recommends upgrading one project at a time. Turn the changes from the first project into your own migration task and reuse it on the next ones."
---

To upgrade Java 8 to 21 with GitHub Copilot modernization, open your Git-managed Maven or Gradle project in VS Code or IntelliJ IDEA. Start the **Upgrade Java Runtime & Frameworks** task and pick Java 21 as the target. Review and confirm the generated plan.md. The agent then changes code, rebuilds after every step, fixes CVEs and writes a summary.

Done by hand, a Java 8 to 21 upgrade means tracking down transitive dependencies and deprecated APIs through the whole codebase. The agent handles the repetitive part, and your team reviews and approves the result. This guide covers the prerequisites, the run and the checks you still own.

## What is GitHub Copilot modernization for Java?

GitHub Copilot modernization is an AI assistant, built on GitHub Copilot agent mode, that assesses, upgrades and migrates Java applications. Many Microsoft documentation URLs still contain the string "app-modernization".

It upgrades projects between Java 8, 11, 17, 21 and 25. It supports Maven and Gradle projects, with a special focus on Spring Boot. Besides the JDK, Microsoft's FAQ lists Spring Boot up to version 3.5, legacy Spring Framework up to version 6.2+, Java EE (javax) to Jakarta EE up to version 10, JUnit and various third-party dependencies.

## What do you need before you upgrade Java 8 to 21?

You need a GitHub Copilot plan, both JDKs and a project that meets the build rules below. Microsoft's FAQ says modernization is available with any GitHub Copilot plan. Tasks consume premium requests from your plan's monthly allowance.

| Requirement | What Microsoft documents |
|---|---|
| Copilot plan | Free, Pro, Pro+, Business or Enterprise (IDE); Pro, Pro+, Business or Enterprise (cloud agent) |
| JDKs | Source JDK (8) and target JDK (21) installed |
| Version control | Git only; other systems aren't supported |
| Maven | Access to Maven Central; Maven Wrapper supported |
| Gradle | Gradle wrapper 5 or later; Kotlin DSL not supported |
| IDE | Latest VS Code with the GitHub Copilot modernization extension, or IntelliJ IDEA (Windows and macOS only) |
| Azure account | Only for deployment, not for code changes |

My rule of thumb: get the project building cleanly on Java 8 before you start. If the baseline build is red, the agent spends its loop fixing old problems instead of upgrading.

## How do you run the Java 21 upgrade step by step?

Start the predefined upgrade task, confirm the plan, then let the agent work through its steps. The steps below use VS Code.

1. Open the project in VS Code and open the **GitHub Copilot modernization** panel in the sidebar.
2. Select **Upgrade Java Runtime & Frameworks**. Copilot Chat opens in agent mode. You can also type "Upgrade my Java project to Java 21".
3. Choose Java 21 as the target and, if asked, the target Spring Boot version.
4. Read **plan.md**. It lists Available Tools, Guidelines, Options (working branch and test settings), Upgrade Goals, Technology Stack, Derived Upgrades, Impact Analysis and Upgrade Steps.
5. Edit the plan if needed, then confirm. Follow the run in **progress.md**.
6. Review **summary.md** when the agent finishes.

In IntelliJ IDEA the task is called **Upgrade Runtime & Frameworks**. For a terminal workflow, the GitHub Copilot CLI has a modernize-java plugin. You start it with the modernize-java agent and type a request such as "upgrade to Java 21". The [GitHub Copilot CLI getting-started guide](https://www.m365.fm/community/u/mirko-p/blog/github-copilot-cli-getting-started-agents-skills-and-instructions/) covers the CLI basics.

## How do you customize the upgrade plan?

Write your rules into plan.md before you confirm. Under **Guidelines**, add build parameters with the phrase `Use build options:`, for example a custom Maven settings.xml. You can also add constraints such as "do not use the Log4j 1 to Log4j 2 bridge", or point to your coding conventions. Under **Upgrade Goals**, add extra targets, for example a specific Log4j version or an internal library.

My recommendation: always add one guideline that asks for a comment explaining each code change. It makes the review faster and gives auditors a reason for every diff.

## How does the agent handle builds, tests and CVEs?

The agent validates the build after each step and runs tests when the plan's options enable them. It checks for security vulnerabilities once the code steps are done.

The sequence after you confirm:

- It changes code and configuration for the target versions.
- It runs build validation after every step to make sure the project still compiles.
- It runs test validation if tests are enabled in Options.
- It scans dependencies for Common Vulnerabilities and Exposures (CVEs) and upgrades affected libraries without manual work.
- A final validation confirms the project still builds and passes tests.

Issues it can't fix appear under **Limitations** in summary.md, and the recommended next steps include addressing any unfixed CVEs. The cloud agent's instructions allow a newer patch version within the same minor line, for example 3.5.0 to 3.5.14, and record CVEs without an available patch as remaining. Treat that list as your backlog, not as noise.

## Should you use the IDE or the Copilot cloud agent?

Use the IDE when you want to watch and steer each step. Use the cloud agent when you want the upgrade to run in the background and land as a pull request.

| | IDE (VS Code, IntelliJ) | Copilot cloud agent |
|---|---|---|
| Plans | Any Copilot plan | Pro, Pro+, Business, Enterprise |
| Setup | Install extension or plugin | Repo admin adds MCP configuration and `.github/agents/modernize-java.agent.md` |
| Plan confirmation | In chat | Mandatory before execution |
| Output | Changes in your working copy | Branch `appmod/java-upgrade-<SESSION_ID>` and a pull request |
| Commits | You decide | One per step, with compile and test results in the message |

The per-step commits are what governance teams like. Each message names the step, the compile result and the passed tests, so rolling back a step takes a single revert. For how custom agents and MCP fit together, see [GitHub Copilot instructions, skills, MCP and custom agents](https://www.m365.fm/community/u/mirko-p/blog/github-copilot-instructions-skills-mcp-and-custom-agents-setup/).

## What comes after the Java 21 upgrade?

Migration to Azure is a separate step. It starts with App Assessments, which report cloud readiness issues and recommend code changes. Predefined tasks cover moves such as switching from passwords to managed identities or from AWS S3 to Azure Blob Storage. The current documentation names [Azure App Service](https://www.m365.fm/entity/azure-app-service/), Azure Container Apps, AKS and AKS Automatic as deployment targets. The agent can also generate Dockerfiles.

On the new JDK, Microsoft suggests the Azure Command Launcher for Java (`jaz`). Replace `java` with `jaz` in your launch script or Dockerfile to apply JVM flags suited to the new JDK.

Microsoft is clear that the output isn't guaranteed to be optimal. Review every change, run your full test suite and QA checks, and merge to production branches only after that. The agent does the tedious work, but the decision to merge stays with you.

## Sources

- https://learn.microsoft.com/en-us/java/upgrade/overview
- https://learn.microsoft.com/java/upgrade/quickstart-upgrade
- https://learn.microsoft.com/en-us/java/upgrade/faq
- https://learn.microsoft.com/en-us/azure/developer/github-copilot-app-modernization/customize-upgrade-plan
- https://learn.microsoft.com/en-ca/azure/developer/java/migration/github-copilot-app-modernization-for-java-coding-agent
- https://learn.microsoft.com/en-us/azure/developer/java/migration/migrate-github-copilot-app-modernization-for-java
