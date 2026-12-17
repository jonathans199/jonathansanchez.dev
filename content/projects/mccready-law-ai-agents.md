---
title: "McCready Law AI Agents"
tagline: "Ten AI agents for a personal injury law firm"
type: "Web app"
summary: "Ten AI agents for McCready Law, a personal injury firm: a case assistant staff can ask in plain English, call transcription and summaries, and eight agents that draft demand letters, lien letters, policy limit estimates and case reviews, each filed in the case for an attorney to review."
tech:
  - "LangChain"
  - "LangGraph"
  - "Claude"
  - "Gemini"
  - "Pinecone"
  - "TypeScript"
  - "Node.js"
  - "Express"
  - "React"
  - "MySQL"
  - "Google Cloud"
  - "AWS"
  - "AssemblyAI"
  - "MCP"
features:
  - "Case assistant: ask thousands of cases a question in plain English"
  - "Semantic search with reranking across 30+ fields per case"
  - "Every inbound call transcribed, summarized and filed on the matching case"
  - "Demand letter agent: drafts the letter, an internal memo and the exhibit packet"
  - "Lien reduction letters, one per provider, in the firm's own template"
  - "Policy limits estimate drafted from the police report"
  - "Investigation roadmap for every newly opened case"
  - "30, 90 and 180-day case reviews"
  - "Medical records completeness check before the demand"
  - "Each agent picks its model, Claude or Gemini, with a fallback"
  - "Records of a thousand pages or more trimmed in priority order to fit the model"
  - "Hours-saved dashboard and a worklist for every agent"
privateCode: true
featured: 1
---

McCready Law is a personal injury firm. Its staff spent hours searching cases in SmartAdvocate, their case management system, and attorneys wrote demand letters, lien letters and case reviews by hand.

We built ten AI agents that work inside that system.

- **Michael, the case assistant.** A LangGraph agent that staff ask in plain English, like "show me all DUI cases from 2024 still in discovery." It picks from nine tools: semantic search over every case, case lookup, pattern counts, time-on-desk, call transcripts, notes and contacts. Answers come back in seconds instead of hours.
- **Call transcriber.** Every recorded call is transcribed, summarized and posted as a note on the matching case, and stored so staff can search and replay it.
- **Eight drafting agents.** Demand letters, lien reduction letters, policy limits estimates, investigation roadmaps, a medical records completeness check, and 30, 90 and 180-day case reviews. Staff flag a case in SmartAdvocate; the agent reads everything on the case and files a draft back into it.

## Guardrails

The agents are fast, and the rules around them make them safe to use.

- **An attorney reviews every draft.** Nothing goes outside the firm on its own.
- **Firm-only access.** Accounts are created by an admin, and each worklist shows exactly what an agent did.
- **A model per agent.** Each agent runs on Claude or Gemini, chosen per agent, with a fallback if the first model fails.
- **Large files handled on purpose.** Some cases hold thousands of pages. The agents measure every document first and leave out forms and old letters before medical records, so the draft is built from what matters.
