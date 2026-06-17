---
source_original_title: "Autopoiesis: A Self-Evolving System Paradigm for LLM Serving Under Runtime Dynamics"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "autopoiesis-serving-paradigm-d88e1123"
source_nickname: "Autopoiesis Serving Paradigm"
doc_type: short
full_text: sources/autopoiesis-serving-paradigm-d88e1123.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# Autopoiesis Serving Paradigm

## Overview
Autopoiesis proposes a new approach to LLM serving: instead of relying on fixed, human-designed policies, the system continuously rewrites its own serving policy code during deployment. The core idea is to use [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]] to adapt scheduling and rescheduling behavior to changing runtime conditions such as workload spikes, autoscaling events, and shifting trade-offs.

## Main Contribution
The paper introduces an online self-evolving serving framework where an LLM-driven synthesis loop observes real system behavior, reasons about current trade-offs, and updates policy code continuously. This shifts serving policy design from a one-time offline optimization problem into an ongoing adaptive process.

## Key Ideas
- **Runtime dynamics are workload-specific and non-stationary**: the best serving policy changes as conditions evolve.
- **Static policies are brittle**: fixed scheduling strategies cannot reliably balance competing objectives over time.
- **Policy evolution via program synthesis**: an LLM generates or rewrites serving policies based on observed dynamics.
- **Continuous adaptation loop**: synthesis happens while serving is active, enabling ongoing correction and improvement.
- **Living code for infrastructure**: policies become mutable artifacts that evolve during deployment rather than frozen design outputs.

## Problem Setting
The target setting is LLM serving under volatile infrastructure conditions, where policies must balance trade-offs such as:
- scheduling overhead vs. execution efficiency
- rescheduling frequency vs. reconfiguration cost
- responsiveness vs. stability

These trade-offs are described as multi-dimensional and shifting over time, which motivates an adaptive, synthesis-based controller.

## Findings
The system is reported to improve performance substantially over state-of-the-art LLM serving systems, with gains of up to 53% and an average improvement of 34%.

## Why It Matters
Autopoiesis connects systems optimization with [[concepts/program-synthesis]] and [[concepts/llm-driven-reasoning]] by treating operational policy as a continuously evolving artifact. That makes it relevant to broader work on adaptive systems, symbolic control, and learned abstractions that modify themselves in response to environment feedback.

## Related Themes
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-driven-reasoning]]
- [[concepts/adaptive-systems]]
- [[concepts/runtime-optimization]]
- [[concepts/self-modifying-code]]

## Notes
This paper is primarily about infrastructure adaptation rather than ARC-style benchmark solving, but it fits the broader topic of using synthesis and reasoning to discover useful abstractions under changing conditions.

## Related Concepts
- [[concepts/differentiable-programming]]
- [[concepts/knowledge-integration]]
- [[concepts/physics-informed-learning]]
