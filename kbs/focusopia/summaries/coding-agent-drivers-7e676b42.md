---
source_original_title: "Beyond Resolution Rates: Behavioral Drivers of Coding Agent Success and Failure"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "coding-agent-drivers-7e676b42"
source_nickname: "Coding Agent Drivers"
doc_type: short
full_text: sources/coding-agent-drivers-7e676b42.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Coding Agent Drivers

This paper studies why coding agents succeed or fail beyond simple benchmark resolution rates. Using **9,374 trajectories** from **19 agents** spanning **8 frameworks** and **14 LLMs** on **500 tasks**, the authors analyze failure modes, behavioral patterns, and the relative impact of LLM capability versus framework design.

## Core contribution
The main finding is that agent performance is driven less by superficial signals like trajectory length and more by **behavioral strategy**, **task difficulty**, and especially the **underlying LLM**. The framework matters, but its effect shrinks as model quality improves.

## Key findings

### 1. Task difficulty is not captured by patch complexity alone
The study finds that some tasks that were never solved by any agent required only simple patches and were judged easy by humans. This means failure can stem from deeper issues such as:
- weak [[architectural reasoning]]
- missing [[domain knowledge]]
- poor problem decomposition

### 2. Trajectory length is a confounded signal
A commonly reported pattern—longer trajectories correlate with failure—reverses once task difficulty is controlled for. The paper argues that trajectory length is not inherently bad; it is often just a proxy for harder tasks.

### 3. Trajectory structure matters more than length
More predictive than raw length is **how** the agent acts:
- gathering context before editing
- validating changes before finishing

Agents that follow these behaviors succeed more often. Importantly, these tactics appear to be **agent-determined**, not merely reactions to the task.

### 4. The LLM is the dominant driver
When comparing agents that share the same LLM versus the same framework, the authors find stronger agreement among agents sharing the same model. This suggests:
- the [[LLM capability]] is the primary determinant of both outcomes and behavior
- framework differences matter, but less than model quality
- the framework performance gap narrows as models improve

### 5. Framework prompts still influence tactics
Framework prompts do shape agent behavior, but that influence weakens as the LLM becomes stronger. In other words, better models are less constrained by framework-specific prompting.

## Implications
This work suggests that evaluating coding agents should move beyond success rates and simple runtime metrics. Better analysis should consider:
- behavioral sequencing
- validation habits
- context-gathering strategy
- model/framework interaction
- task difficulty controls

## Related concepts
Potential cross-document themes include:
- [[behavioral drivers of agent performance]]
- [[coding agent evaluation]]
- [[LLM capability vs framework design]]
- [[trajectory analysis]]
- [[task difficulty confounding]]

## Bottom line
The paper argues that coding-agent failure is often behavioral and model-driven, not just a function of patch complexity or framework choice.

## Related Concepts
- [[concepts/coding-agent-behavior-analysis]]
- [[concepts/trajectory-structure-in-agents]]
- [[concepts/llm-vs-framework-dominance]]
- [[concepts/environment-feedback-reasoning]]
- [[concepts/testing-as-feedback-loop]]
- [[concepts/retrieval-generation-evaluation-loops]]
- [[concepts/prompt-decomposition]]
- [[concepts/prompt-self-critique]]
- [[concepts/multi-agent-software-development]]
- [[concepts/test-time-scaling-law]]
- [[concepts/paper-to-agent-transformation]]
