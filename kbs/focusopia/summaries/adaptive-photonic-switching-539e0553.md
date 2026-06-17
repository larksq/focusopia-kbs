---
source_original_title: "Harvest: Adaptive Photonic Switching Schedules for Collective Communication in Scale-up Domains"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "adaptive-photonic-switching-539e0553"
source_nickname: "Adaptive Photonic Switching"
doc_type: short
full_text: sources/adaptive-photonic-switching-539e0553.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2222
focusopia_cluster_tags:
  - focusopia/cluster/structural-memory-2222
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/gamification-1620
  - focusopia/cluster/code-world-models-1952
  - focusopia/cluster/structural-memory-2222
---

# Adaptive Photonic Switching

## Summary
Harvest presents a synthesis framework for **topology reconfiguration scheduling** in chip-to-chip silicon photonic interconnects. The core problem is how to decide **when** the interconnect should be reconfigured during a collective communication algorithm so that the system benefits from low-latency optical paths without paying excessive reconfiguration overhead.

The paper models this as a **schedule synthesis** task: given a fixed collective communication pattern, determine an interconnect evolution plan that minimizes overall completion time. The approach explicitly balances three competing costs:

- **Reconfiguration delay** from changing the photonic topology
- **Congestion** caused by suboptimal routing
- **Propagation delay** across the network

## Key Ideas
- **Systematic synthesis**: Harvest reduces the scheduling problem to a dynamic program with an underlying topology optimization subproblem.
- **Algorithm-agnostic formulation**: The method applies to arbitrary collective communication algorithms, not just one hand-tuned protocol.
- **Structure-aware optimization**: For Recursive Doubling AllReduce, the authors exploit algorithmic structure to derive optimal schedules without using generic optimizers.
- **Technology parameterization**: The formulation is parameterized by reconfiguration delay, allowing it to adapt to different photonic hardware assumptions.

## Findings
The evaluation combines:

- **Packet-level simulation**
- **Flow-level simulation**
- **Hardware emulation on commercial GPUs**

Across multiple collective algorithms, the schedules synthesized by Harvest significantly reduce collective completion time compared with:

- **Static interconnects**
- **Reconfigure-every-step baselines**

## Why it matters
Although the paper is primarily about photonic networking, it has a strong connection to [[concepts/symbolic-reasoning]] and [[concepts/program-synthesis]] because it frames a systems optimization problem as a **formal synthesis task**. The work is also relevant to [[concepts/compositional-reasoning]] in that it derives global schedules from algorithm structure and hardware constraints.

## Conceptual Takeaways
- Reconfiguration in photonic networks should be treated as a **planning problem**, not a local decision.
- Optimal communication performance comes from **joint reasoning** over algorithm schedule and network topology.
- Domain structure can eliminate the need for generic search or optimization in some cases.
- Parameterized formulations help make synthesis methods robust across hardware generations.

## Related themes
- [[concepts/collective-communication]]
- [[concepts/photonic-interconnects]]
- [[concepts/topology-optimization]]
- [[concepts/dynamic-programming]]
- [[concepts/algorithm-aware-optimization]]

## Related Concepts
- [[concepts/constrained-optimization]]
- [[concepts/hybrid-scientific-computing]]
- [[concepts/classical-numerical-methods]]
- [[concepts/robust-control]]
