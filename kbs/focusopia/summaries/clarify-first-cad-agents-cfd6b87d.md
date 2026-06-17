---
source_original_title: "Clarify Before You Draw: Proactive Agents for Robust Text-to-CAD Generation"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "clarify-first-cad-agents-cfd6b87d"
source_nickname: "Clarify-First CAD Agents"
doc_type: short
full_text: sources/clarify-first-cad-agents-cfd6b87d.md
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

# Clarify-First CAD Agents

This paper introduces **ProCAD**, a proactive agentic framework for **text-to-CAD generation** that reduces errors caused by ambiguous or inconsistent natural-language specifications. Instead of directly synthesizing CadQuery code from a prompt, ProCAD first audits the specification and asks targeted clarification questions only when needed, then generates an executable CAD program from the refined spec.

## Main idea

Text-to-CAD systems often fail when prompts omit critical dimensions or contain conflicting constraints. Prior fine-tuned models tend to respond **reactively** and may hallucinate missing details. ProCAD addresses this by separating the task into two stages:

1. A **clarifying agent** checks whether the prompt is self-consistent and complete.
2. A **CAD coding agent** converts the clarified specification into CadQuery code.

This design makes the system more reliable on under-specified inputs while keeping the amount of user interaction low.

## What the paper contributes

- A **proactive clarification pipeline** for text-to-CAD generation.
- A clarifying agent trained with **agentic supervised fine-tuning (SFT)** on clarification trajectories.
- A coding agent fine-tuned on a curated high-quality **text-to-CadQuery dataset**.
- Evidence that asking questions before code synthesis improves robustness without heavy interaction overhead.

## Key findings

The reported results show strong gains over frontier closed-source models, including Claude Sonnet 4.5:

- **Mean Chamfer distance** reduced by **79.9%**
- **Invalidity ratio** reduced from **4.8%** to **0.9%**

These numbers suggest that proactive specification repair is highly effective for geometric generation tasks where precision matters.

## Why it matters

This work is relevant to [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and agentic problem solving because it treats generation as a **specification + synthesis** workflow rather than a one-shot prediction problem. The clarifying agent plays a role similar to a symbolic debugger or constraint checker, helping bridge natural language ambiguity and executable structured output.

It also connects to broader themes in [[concepts/llm-agents]] and [[concepts/interactive-reasoning]], where systems improve reliability by deciding when to ask questions instead of guessing.

## Takeaway

ProCAD shows that for structured generation tasks like CAD, **clarify first, then draw** is a better strategy than blindly synthesizing code from ambiguous prompts.

## Related concepts

- [[concepts/text-to-cad-generation]]
- [[concepts/clarification-agents]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-agents]]

## Related Concepts
- [[concepts/verification-driven-code-synthesis]]
- [[concepts/test-time-agentic-computation]]
- [[concepts/controllable-structured-data-generation]]
- [[concepts/grammar-repair]]
- [[concepts/programming-by-example]]
- [[concepts/learned-abstractions]]
- [[concepts/code-as-policy]]
