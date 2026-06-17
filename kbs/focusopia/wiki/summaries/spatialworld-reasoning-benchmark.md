---
doc_type: short
full_text: sources/spatialworld-reasoning-benchmark.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2247
focusopia_cluster_tags:
  - focusopia/cluster/verification-2247
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/verification-2216
  - focusopia/cluster/verification-2247
---

# SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks

## Overview
SpatialWorld is a benchmark for evaluating the **interactive spatial reasoning** abilities of multimodal large language models and other multimodal agents in realistic, task-oriented environments. Unlike passive spatial benchmarks that focus on static visual question answering, it tests whether agents can **actively explore**, **collect egocentric visual evidence**, and **act through a unified text-based interface** under partial observability.

## Core Contribution
The benchmark introduces a **simulator-agnostic protocol** that integrates **eight heterogeneous simulation backends** into a common evaluation framework. It includes **760 human-annotated tasks** spanning domains such as:

- household routines
- travel
- social collaboration

Each task provides:

- a human-validated initial state
- a reference trajectory
- a terminal-state verifier

This makes the benchmark suitable for reliable assessment of task completion and final-state correctness.

## Why It Matters
SpatialWorld is designed to probe a capability gap in current multimodal agents: many systems can interpret images or answer static spatial questions, but still struggle with **interactive spatial understanding**, **long-horizon planning**, and **efficient action execution** in dynamic environments. This connects closely to [[concepts/embodied-ai]], [[concepts/multimodal-agents]], and [[concepts/long-horizon-planning]].

## Main Findings
Evaluation across **15 advanced agents** shows that robust spatial task solving remains difficult:

- **GPT-5** achieves the strongest reported average task success rate at **17.4%**
- **Qwen-3.5** is the leading open-source model at **14.1%**

The paper also reports:

- a clear mismatch between **task success** and **execution efficiency**
- substantial **domain-specific performance variation**
- weaknesses in **active exploration** and **long-horizon decision-making**

## Implications
SpatialWorld positions itself as a rigorous testbed for future spatial agents by emphasizing the skills needed for real-world operation:

- perception under partial observability
- interactive evidence gathering
- action selection via text commands
- sequential planning toward goal completion

It is especially relevant for research on [[concepts/physical-general-intelligence]], [[concepts/interactive-evaluation]], and [[concepts/spatial-reasoning]].

## Key Takeaways
- Spatial reasoning should be evaluated as an **interactive control problem**, not only a perception task.
- Simulation benchmarks need **standardized protocols** to compare agents fairly across environments.
- Current multimodal agents still struggle with **efficient, reliable physical-world reasoning**.
- Human-annotated tasks and terminal-state verifiers improve benchmark reliability.


## Related Concepts
- [[concepts/interactive-spatial-reasoning]]
- [[concepts/simulator-agnostic-benchmarking]]
- [[concepts/long-horizon-agent-evaluation]]
- [[concepts/verifiable-agent-trajectories]]
- [[concepts/recovery-aware-evaluation]]
- [[concepts/agentic-ai]]
- [[concepts/feedback-conditioned-planning]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/failure-and-recovery-analysis]]
- [[concepts/physical-orchestration]]
