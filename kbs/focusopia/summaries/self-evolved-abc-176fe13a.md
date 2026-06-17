---
source_original_title: "Autonomous Evolution of EDA Tools: Multi-Agent Self-Evolved ABC"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "self-evolved-abc-176fe13a"
source_nickname: "Self-Evolved ABC"
doc_type: short
full_text: sources/self-evolved-abc-176fe13a.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2245
focusopia_cluster_tags:
  - focusopia/cluster/threshold-logic-2245
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/threshold-logic-2220
  - focusopia/cluster/threshold-logic-2245
---

# Self-Evolved ABC

## Overview
This paper presents a self-evolving logic synthesis framework that uses [[concepts/llm-agents]] to autonomously improve the source code of **ABC**, a widely used logic synthesis system. The key contribution is not just using LLMs for code assistance, but embedding them in an end-to-end evolution loop that can rewrite, compile, validate, and benchmark an integrated EDA codebase at large scale.

## Main Idea
The system starts from existing open-source synthesis components and then lets a team of LLM-based agents iteratively modify specific sub-components of ABC under ``programming guidance`` prompts. The process is guided by a unified loop focused on:

- **Correctness** of the resulting binary
- **Quality of results (QoR)** improvements
- **Compilation and integration** into the full ABC system

This makes the approach a form of [[concepts/self-improving-systems]] for EDA, where the software evolves through repeated proposal, evaluation, and feedback cycles.

## What the Framework Does
The framework operates on the **entire integrated ABC codebase**, while preserving ABC’s traditional single-binary execution model and command interface. In each cycle, the agents:

1. Propose code modifications
2. Compile the integrated binary
3. Validate correctness
4. Evaluate QoR on benchmark suites
5. Use feedback to guide the next evolution step

This creates a closed-loop optimization process that can discover new synthesis strategies beyond hand-designed heuristics.

## Evaluation Scope
The paper reports evaluation across multiple benchmark families, including:

- ISCAS 85/89/99
- VTR
- EPFL
- IWLS 2005

Using these suites helps show whether the evolved heuristics generalize across different logic synthesis workloads.

## Key Findings
The central finding is that LLM-driven agents can progressively improve a mature EDA tool at full system scale. The evolution process reportedly discovers optimizations that were not manually injected, suggesting that the agent loop can learn useful synthesis strategies through iterative software modification rather than explicit heuristic design.

## Why It Matters
This work connects [[concepts/program-synthesis]] with practical EDA tooling and shows a pathway for using [[concepts/symbolic-reasoning]]-adjacent agent systems to improve complex software systems. It is notable for:

- Applying LLM agents to a real million-line-scale codebase
- Keeping the system integrated rather than producing isolated patches
- Optimizing toward measurable engineering objectives instead of only code generation quality
- Demonstrating a template for autonomous tool evolution in domain-specific software

## Related Themes
This paper is relevant to several broader ideas:

- [[concepts/llm-agents]] for iterative software repair and improvement
- [[concepts/self-improving-systems]] and autonomous optimization loops
- [[concepts/program-synthesis]] as a route to discovering new heuristics
- [[concepts/symbolic-reasoning]] in the context of combinational and logic optimization
- [[concepts/eda]] and automated hardware design tool refinement

## Summary
In short, the paper shows that a multi-agent LLM workflow can autonomously evolve ABC’s internal synthesis logic, using correctness checks and QoR benchmarks to guide continuous improvements. It is a strong example of self-directed software evolution applied to a critical EDA system.

## Related Concepts
- [[concepts/neural-symbolic-reasoning]]
- [[concepts/program-repair]]
- [[concepts/tree-of-thoughts-search]]
