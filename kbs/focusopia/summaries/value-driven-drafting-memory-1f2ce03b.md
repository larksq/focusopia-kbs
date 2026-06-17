---
source_original_title: "Towards Cold-Start Drafting and Continual Refining: A Value-Driven Memory Approach with Application to NPU Kernel Synthesis"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "value-driven-drafting-memory-1f2ce03b"
source_nickname: "Value-Driven Drafting Memory"
doc_type: short
full_text: sources/value-driven-drafting-memory-1f2ce03b.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Value-Driven Drafting Memory

## Overview
This paper introduces **EvoKernel**, a self-evolving agentic framework for kernel synthesis on data-scarce hardware platforms such as NPUs. The core idea is to treat kernel writing as a **memory-based reinforcement learning** problem, where the system learns which past experiences are most useful at each stage of the workflow: first generating a feasible draft, then iteratively refining it for better latency and correctness.

The work is motivated by the **data wall** in emerging domain-specific architectures. While large language models perform well on data-rich ecosystems like CUDA, they degrade sharply when training data is limited. EvoKernel aims to reduce this cold-start barrier without requiring expensive fine-tuning.

## Key ideas
- **Cold-start drafting**: produce an initial workable kernel even when examples are scarce.
- **Continual refining**: improve the draft through iterative feedback and execution-aware updates.
- **Value-driven retrieval**: prioritize memories by learned stage-specific Q-values rather than generic similarity alone.
- **Cross-task memory sharing**: transfer useful abstractions from simpler operators to more complex ones.
- **Agentic synthesis loop**: automate the lifecycle from draft creation to performance optimization.

## Method
EvoKernel formulates synthesis as a reinforcement learning process over memory. Instead of storing every interaction equally, it learns to retrieve experiences according to their expected utility for the current objective. This makes the memory system stage-sensitive:

- during **bootstrapping**, it favors examples that help produce a valid first draft;
- during **refinement**, it favors examples that improve performance, especially latency.

This approach resembles broader themes in [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/memory-based-reasoning]], where reusable structure and experience accumulation matter more than brute-force scale.

## Findings
The authors evaluate EvoKernel on an NPU variant of KernelBench. Reported results include:

- frontier model correctness improving from **11.0% to 83.0%**;
- a **3.60x median speedup** over initial drafts after refinement.

These results suggest that value-guided experience selection can substantially improve kernel synthesis on niche hardware ecosystems where supervision is limited.

## Why it matters
The paper shows a practical route for combining LLMs, memory systems, and reinforcement-learning-style retrieval to solve hard synthesis problems in low-data environments. It is especially relevant to work on:

- [[concepts/compositional-reasoning]]
- [[concepts/dsl-growth]]
- [[concepts/symbolic-plus-llm-hybrids]]
- [[concepts/abstraction-learning]]
- [[concepts/arc-style-problem-solving]]

The broader takeaway is that a model does not need to know everything upfront; it can instead **accumulate and rank experience by value** as it moves from rough draft to optimized solution.

## Source metadata
- Authors: Yujie Zheng, Zhuo Li, Shengtao Zhang, Hanjing Wang, Junjie Sheng, Jiaqian Wang, Junchi Yan, Weinan Zhang, Ying Wen, Bo Tang, Muning Wen
- Venue: arXiv
- Published: 2026-03-11
- Official page: https://evokernel.zhuo.li


## Related Concepts
- [[concepts/value-driven-memory-retrieval]]
- [[concepts/hardware-constrained-search]]
- [[concepts/learned-abstractions]]
- [[concepts/test-time-agentic-computation]]
- [[concepts/verifiable-reward-rl]]
- [[concepts/code-as-policy]]
