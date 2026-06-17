---
sources: [summaries/clarify-first-cad-agents-cfd6b87d.md]
brief: Agents that ask targeted questions to resolve ambiguity before generating output.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Clarification Agents

Clarification agents are systems that inspect an underspecified or inconsistent request and decide whether to ask targeted follow-up questions before generating a final output. Their goal is to convert an ambiguous input into a self-consistent specification, reducing hallucinations, invalid outputs, and downstream repair work.

## Core idea

Instead of immediately producing an answer, a clarification agent first evaluates whether the request contains:

- missing critical details
- conflicting constraints
- ambiguities that would affect correctness
- insufficient structure for reliable synthesis

If the request is incomplete, the agent asks only the minimum set of questions needed to make the task solvable. If the request is already sufficiently clear, it proceeds without interruption.

## Why clarification agents matter

Many generation systems behave reactively: they try to satisfy the prompt as written, even when the prompt is underspecified. In structured domains, that often leads to guessed values, invalid outputs, or hidden errors. Clarification agents improve reliability by treating uncertainty as something to resolve explicitly.

This pattern is especially useful when the output must be executable, constraint-satisfying, or geometrically precise, such as in [[concepts/text-to-cad-generation]] or broader [[concepts/program-synthesis]] settings.

## Example from the source document

In [[summaries/clarify-first-cad-agents-cfd6b87d]], the paper introduces ProCAD, a two-stage framework for text-to-CadQuery generation:

1. a proactive clarifying agent audits the prompt
2. a CAD coding agent turns the clarified specification into executable code

The clarifying agent is trained on clarification trajectories using agentic SFT, and it only asks questions when needed to make the specification self-consistent. This reduces invalid CAD programs and improves geometric accuracy.

## Key properties

- **Targeted**: asks only the questions needed to resolve uncertainty
- **Proactive**: intervenes before generation fails
- **Specification-oriented**: focuses on making requirements explicit
- **Interaction-efficient**: keeps user burden low
- **Reliability-focused**: reduces hallucinated or invalid outputs

## Relationship to other ideas

Clarification agents are closely related to:

- [[concepts/interactive-reasoning]] — using dialogue to refine a task before solving it
- [[concepts/llm-agents]] — agentic systems that plan, inspect, and act in stages
- [[concepts/symbolic-reasoning]] — enforcing consistency and constraints before synthesis
- [[concepts/program-synthesis]] — generating structured artifacts from formalized requirements

They differ from ordinary conversational assistants because their purpose is not just to answer questions, but to **repair uncertainty in the input specification itself**.

## Takeaway

Clarification agents make generation systems more robust by asking questions before guessing. In domains where correctness depends on precise specifications, this can be the difference between a useful result and an invalid one.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0271__prism-an-agentic-multimodal-benchmark-for-scientific-reasoning-via-python-ground]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0590__can-humans-teach-machines-to-code]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0601__dynex-dynamic-code-synthesis-with-structured-design-exploration-for-accelerated-]]