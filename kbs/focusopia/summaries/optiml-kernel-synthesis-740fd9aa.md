---
source_original_title: "OptiML: An End-to-End Framework for Program Synthesis and CUDA Kernel Optimization"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "optiml-kernel-synthesis-740fd9aa"
source_nickname: "OptiML Kernel Synthesis"
doc_type: short
full_text: sources/optiml-kernel-synthesis-740fd9aa.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# OptiML Kernel Synthesis

## Overview
OptiML is an end-to-end framework for turning either natural-language intent or existing CUDA code into performance-optimized kernels. Its core contribution is to treat CUDA optimization as a **search-under-verification** problem, combining LLM-generated proposals with hardware-aware exploration and compiler/profiler feedback.

## Main Idea
The paper argues that functional correctness is not enough for competitive GPU performance. Because CUDA optimization involves a large combinatorial space of low-level transformations, OptiML separates the problem into two stages:

1. **OptiML-G**: a proposal stage that generates an initial executable kernel from natural language.
2. **OptiML-X**: a search-based optimizer that refines kernels using Monte Carlo Tree Search over LLM-driven edits.

This makes the system a hybrid of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and hardware-guided optimization.

## How the Framework Works
### 1) Synthesis stage: OptiML-G
When the input is natural language, OptiML-G acts as a Mixture-of-Thoughts generator over kernel implementation strategies. It produces a first-pass program that is executable and ready for further optimization.

### 2) Optimization stage: OptiML-X
OptiML-X improves either synthesized kernels or user-provided CUDA code. It uses:

- **Monte Carlo Tree Search** to explore edit sequences
- **LLM-driven transformations** as candidate actions
- **Compilation and verification** for every candidate
- **Nsight Compute profiling** to measure hardware behavior
- **Composite reward functions** that balance runtime, bottleneck proxies, and regression guards

This creates an iterative loop where edits are not accepted unless they pass verification and improve the hardware-aware objective.

## Key Contributions
- **Unified synthesis + optimization pipeline** for CUDA kernels
- **Search-based refinement** rather than one-shot generation
- **Hardware-aware reward design** grounded in profiler evidence
- **Verified improvements** over strong LLM baselines
- **Interpretable optimization trajectories** that explain why changes help performance

## Findings
The evaluation shows that OptiML consistently finds verified performance improvements in both:

- **Synthesis-and-optimize settings**, where kernels are generated from natural language and then tuned
- **Optimization-only settings**, where existing CUDA code is improved

The resulting optimization paths are described as interpretable because they are anchored in profiler feedback rather than opaque model output.

## Why It Matters
OptiML is relevant to research on [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/hybrid-llm-symbolic-systems]] because it demonstrates a practical pattern:

- use an LLM to propose edits or programs,
- use structured search to explore alternatives,
- use formal or compiler-based checks to filter candidates,
- use real hardware feedback to guide improvement.

That combination is especially useful for domains where correctness and performance both matter.

## Related Themes
- [[concepts/search-under-verification]]
- [[concepts/llm-guided-program-optimization]]
- [[concepts/cuda-kernel-optimization]]
- [[concepts/hardware-aware-reward-modeling]]

## Takeaway
OptiML shows that high-performance CUDA optimization can be framed as a disciplined search process, where LLMs provide candidate edits and verification plus profiling determine which transformations survive.

## Related Concepts
- [[concepts/hardware-aware-optimization]]
- [[concepts/llm-guided-search]]
- [[concepts/constraint-guided-generation]]
- [[concepts/compiler-hint-synthesis]]
- [[concepts/interactive-program-synthesis]]
- [[concepts/multi-modal-verification]]
- [[concepts/execution-centric-data-curation]]
- [[concepts/neural-symbolic-verification]]
