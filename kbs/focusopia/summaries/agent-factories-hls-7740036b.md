---
source_original_title: "Agent Factories for High Level Synthesis: How Far Can General-Purpose Coding Agents Go in Hardware Optimization?"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "agent-factories-hls-7740036b"
source_nickname: "Agent Factories HLS"
doc_type: short
full_text: sources/agent-factories-hls-7740036b.md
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

# Agent Factories HLS

## Summary
This paper studies how far general-purpose coding agents can optimize hardware designs from high-level algorithmic specifications, without any hardware-specific training. The core contribution is an **agent factory**: a two-stage pipeline that coordinates multiple autonomous agents to search for better High-Level Synthesis (HLS) implementations.

## Key idea
The method combines **[[concepts/compositional-reasoning]]** with search over hardware transformations:

1. **Stage 1: Sub-kernel decomposition and ILP assembly**
   - The design is split into sub-kernels.
   - Each sub-kernel is optimized independently using pragma and code-level transformations.
   - An **Integer Linear Program (ILP)** is then used to select globally promising combinations under an area constraint.

2. **Stage 2: Multi-agent global refinement**
   - The system launches `N` expert agents over the top ILP candidates.
   - These agents explore cross-function optimizations such as:
     - pragma recombination
     - loop fusion
     - memory restructuring
   - This stage is meant to catch improvements that the sub-kernel decomposition cannot express.

## Findings
- Evaluated on **12 kernels** from **HLS-Eval** and **Rodinia-HLS**.
- Used **Claude Code (Opus 4.5/4.6)** together with **AMD Vitis HLS**.
- Scaling from **1 to 10 agents** produced a **mean 8.27× speedup** over baseline.
- Gains were larger on harder benchmarks:
  - **streamcluster** exceeded **20×**
  - **kmeans** reached about **10×**
- The agents often rediscovered known hardware optimization patterns **without domain-specific training**.
- The best-performing designs frequently did **not** come from the top-ranked ILP solutions, suggesting that global refinement can find improvements missed by the initial decomposition.

## Why it matters
The work suggests that **agent scaling** is a practical lever for hardware optimization. Rather than relying on a single model or handcrafted hardware expertise, the pipeline uses multiple agents plus structured search to explore a broader design space.

This connects to broader themes in [[concepts/symbolic-reasoning]], [[concepts/program-synthesis]], and [[concepts/llm_hybrid_systems]], especially where decomposition, abstraction, and search are used to solve hard engineering problems.

## Takeaway
General-purpose coding agents can be surprisingly effective for HLS optimization when organized into a structured multi-agent search pipeline, and the combination of decomposition plus global refinement appears crucial for strong results.

## Related Concepts
- [[concepts/multi-agent-optimization-pipelines]]
- [[concepts/hardware-software-co-design]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/combinatorial-generalization]]
- [[concepts/exploration-exploitation-tradeoff]]
- [[concepts/offline-online-optimization]]
- [[concepts/program-induction]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/closed-loop-ai-optimization]]
