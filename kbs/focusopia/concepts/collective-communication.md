---
sources: [summaries/adaptive-photonic-switching-539e0553.md]
brief: Communication patterns where many nodes coordinate data movement.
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

# Collective Communication

Collective communication refers to communication patterns in which a group of participants coordinate data movement as a single operation rather than as isolated point-to-point messages. These operations are common in parallel computing, distributed systems, and high-performance networking, where the goal is to move data efficiently across many nodes, accelerators, or ranks.

## What it is

Instead of sending individual messages manually, collective communication uses structured patterns such as:

- **Broadcast**: one sender distributes data to many receivers
- **Reduce**: many inputs are combined into one result
- **AllReduce**: all participants contribute and receive the reduced result
- **Scatter / Gather**: one-to-many or many-to-one data distribution patterns
- **All-to-all**: every participant exchanges data with every other participant

These patterns are usually built into communication libraries and runtime systems because their structure enables specialized optimization.

## Why it matters

Collective communication is important because it often becomes a bottleneck in distributed workloads. Performance depends not only on raw bandwidth, but also on:

- network topology
- routing and congestion
- synchronization overhead
- propagation delay
- algorithm structure

A good collective implementation can significantly improve end-to-end application throughput.

## In the Harvest paper

The document [[summaries/adaptive-photonic-switching-539e0553]] uses collective communication as the target workload for topology reconfiguration in silicon photonic interconnects. In that setting, Harvest takes a fixed collective communication schedule and synthesizes a reconfiguration plan for the interconnect that minimizes completion time.

Key ideas from that paper include:

- collective communication is treated as a **structured schedule** rather than an ad hoc traffic stream
- reconfiguration decisions must balance **communication efficiency** against **switching overhead**
- the algorithmic structure of a collective, such as Recursive Doubling AllReduce, can be exploited to derive better schedules

## Related concepts

- [[concepts/photonic-interconnects]]
- [[concepts/topology-optimization]]
- [[concepts/dynamic-programming]]
- [[concepts/compositional-reasoning]]
- [[concepts/algorithm-aware-optimization]]

## Summary

Collective communication is the coordinated exchange of data among many participants using structured patterns like AllReduce, broadcast, and gather. Because these operations are central to distributed and parallel workloads, optimizing them can have a large impact on system performance.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0818__allo-a-programming-model-for-composable-accelerator-design]]