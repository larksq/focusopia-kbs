---
source_original_title: "InteractWeb-Bench: Can Multimodal Agent Escape Blind Execution in Interactive Website Generation?"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "interactweb-bench-daf8aa2d"
source_nickname: "InteractWeb Bench"
doc_type: short
full_text: sources/interactweb-bench-daf8aa2d.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# InteractWeb Bench

## Summary
This paper introduces **InteractWeb-Bench**, a multimodal interactive benchmark for website generation that targets a real weakness in agentic coding systems: the failure mode the authors call **blind execution**. Rather than assuming clean, well-structured prompts and static execution, the benchmark simulates non-expert user conditions where instructions are ambiguous, redundant, incomplete, or contradictory.

The work argues that current multimodal language-model agents struggle when they must infer intent from messy human input and adapt through dialogue. To study this gap, the authors build an interactive environment with a structured action space: **Clarify**, **Implement**, **Verify**, and **Submit**. This setup supports iterative intent refinement, code generation, and visual validation during web development.

## Key ideas
- **Blind execution**: agents proceed with implementation without correctly resolving user intent.
- **Non-expert low-code setting**: the benchmark reflects realistic user-agent interaction rather than idealized specifications.
- **Persona-driven perturbations**: instructions are modified to introduce ambiguity, redundancy, and contradiction.
- **Requirement-defect grounding**: the perturbations are inspired by defect taxonomies from requirement engineering.
- **Interactive execution loop**: agents can ask clarifying questions, implement code, verify results, and submit final output.

## Findings
The paper reports that frontier MLLM-based agents still get trapped in blind execution. Even with an interactive loop available, they show limited ability to:
- recognize user intent reliably,
- recover from unclear or conflicting requirements,
- choose when to clarify instead of prematurely implementing,
- and adapt behavior based on visual feedback.

## Why it matters
InteractWeb-Bench shifts attention from isolated code synthesis to the harder problem of **interactive, intent-aware software generation**. It highlights that future coding agents need stronger **symbolic reasoning**, better **intent inference**, and more robust **human-agent interaction** to work in realistic development settings.

## Related concepts
- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]
- [[concepts/human-agent-interaction]]
- [[concepts/multimodal-agents]]
- [[concepts/interactive-benchmarks]]
- [[concepts/requirement-engineering]]
- [[concepts/website-generation]]
- [[concepts/ambiguity-in-instructions]]


## Related Concepts
- [[concepts/interactive-software-benchmarks]]
- [[concepts/intent-alignment-in-agentic-coding]]
- [[concepts/adaptive-reasoning-environments]]
- [[concepts/closed-loop-ai-optimization]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/coverage-guided-synthesis]]
- [[concepts/program-induction]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/verifiable-synthetic-task-generation]]
- [[concepts/low-resource-code-generation]]
