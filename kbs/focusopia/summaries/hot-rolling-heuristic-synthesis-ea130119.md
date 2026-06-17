---
source_original_title: "LLM-Driven Heuristic Synthesis for Industrial Process Control: Lessons from Hot Steel Rolling"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "hot-rolling-heuristic-synthesis-ea130119"
source_nickname: "Hot Rolling Heuristic Synthesis"
doc_type: short
full_text: sources/hot-rolling-heuristic-synthesis-ea130119.md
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

# Hot Rolling Heuristic Synthesis

## Summary
This paper studies how an LLM can help synthesize **human-readable control heuristics** for industrial process control, using **hot steel rolling** as the testbed. Rather than producing a black-box policy, the system iteratively generates and refines explicit Python controllers, making the resulting logic easier to inspect, audit, and validate.

## Core idea
The main contribution is an **LLM-driven heuristic synthesis pipeline** that searches over control logic for variables such as:
- height reduction
- interpass time
- rolling velocity

The LLM does not act alone: it receives **rich behavioral feedback** from a physics-based simulator and uses that feedback to propose better controller programs over multiple iterations. This makes the workflow closer to [[concepts/program-synthesis]] than to standard end-to-end policy learning.

## Key contributions
### 1) Auditable controller synthesis
The synthesized controllers are explicit programs, not opaque neural weights. That enables:
- expert review of the logic
- interpretability for operators
- easier debugging and modification

The authors also pair synthesis with an **automated audit pipeline** that formally verifies important **safety** and **monotonicity** properties for the best synthesized heuristic. This connects the work to [[concepts/symbolic-reasoning]] and verified program construction.

### 2) Budget allocation for heuristic search
The paper introduces a principled search-budget strategy for LLM-driven heuristic synthesis: **Luby-style universal restarts**.

Key finding:
- universal restarts transfer well to this setting
- they reduce the need for problem-specific tuning
- a single 160-iteration Luby campaign comes close to the hindsight-optimal allocation
- this is compared against 52 ad-hoc runs totaling 730 iterations

This is a useful result for [[concepts/llm-heuristic-search]], especially when search performance is sensitive to how compute is allocated.

## Why it matters
Industrial control systems often require policies that are both **effective** and **auditable**. The paper argues that LLMs can support this requirement by generating code-like heuristics instead of hidden representations. That makes the approach appealing for safety-critical domains where transparency matters more than raw end-to-end performance.

## Relation to broader themes
This work sits at the intersection of:
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-heuristic-search]]
- [[concepts/industrial-process-control]]
- [[concepts/universal-restarts]]

It is especially relevant to systems that combine **natural-language-guided search**, **explicit abstractions**, and **formal verification**.

## Takeaway
The paper shows that LLMs can be used as a practical engine for synthesizing **auditable industrial controllers**, and that search can be made more robust by borrowing a classic randomized-algorithm idea: **universal restarts**.

## Related Concepts
- [[concepts/formal-scientific-discovery]]
- [[concepts/lean-verified-search]]
- [[concepts/self-improving-systems]]
- [[concepts/neural-symbolic-reasoning]]
- [[concepts/program-repair]]
- [[concepts/llm-agents]]
- [[concepts/tree-of-thoughts-search]]
- [[concepts/verification-artifact-reuse]]
- [[concepts/contract-synthesis]]
- [[concepts/abstract-semantics]]
