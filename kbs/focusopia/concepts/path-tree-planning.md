---
sources: [summaries/rest-steiner-tree-cc6ca853.md]
brief: Planning over structured trees of candidate paths instead of flat waypoints
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Path-Tree Planning

**Path-tree planning** is a planning approach that represents candidate actions as a **tree of paths** rather than as a flat list of isolated waypoints or subgoals. The goal is to preserve the structure of shared route segments, expose information gained along the journey, and support coarse-to-fine decision-making.

## Core idea

In many navigation and search problems, systems score individual destinations independently. Path-tree planning argues that this loses important information:

- A path can reveal **intermediate information gain** before reaching its endpoint.
- Multiple candidate routes often share common prefixes, and that shared structure is useful.
- Decision-makers can prune or prioritize **entire branches** before examining individual leaves.

This turns the option space into a structured hierarchy that is easier to search, reason about, and explain.

## How it works in REST

The paper [[summaries/rest-steiner-tree-cc6ca853|REST: Receding Horizon Explorative Steiner Tree for Zero-Shot Object-Goal Navigation]] instantiates path-tree planning in a training-free zero-shot object-goal navigation system.

REST combines three ingredients:

1. **Open-vocabulary 3D mapping** from online RGB-D streams
2. **Sampling-based planning** to grow an agent-centric tree of safe, informative paths
3. **LLM reasoning over branch narratives** to choose the next best path

In this setup, each branch in the tree is not just a route but an option candidate with context, structure, and potential future value.

## Why the tree structure matters

Path-tree planning is useful because it supports:

- **Branch-level pruning**: eliminate poor route families early
- **Hierarchical reasoning**: move from broad route families to specific next steps
- **Information-aware choice**: value a path for what it reveals en route, not only where it ends
- **Interpretability**: express candidate actions as narratives or structured branches

This is especially helpful in uncertain environments where the best action depends on evolving beliefs.

## Key properties

- **Structured options**: options are paths grouped into a tree
- **Receding horizon**: only the next decision is committed, while the tree is continuously updated
- **Shared segments**: common route prefixes compress the search space
- **Safety and informativeness**: branches are selected not only for feasibility but also for useful exploration

## Related concepts

- [[concepts/hierarchical-decision-making]] — planning that proceeds from coarse choices to fine choices
- [[concepts/search-over-paths]] — searching among trajectories rather than endpoints
- [[concepts/llm-guided-planning]] — using language models to rank or select among candidate actions
- [[concepts/exploration-exploitation-tradeoff]] — balancing discovery of new information with progress toward a goal

## Source connection

This concept is directly motivated by the insight in REST that the option space in zero-shot navigation should be a **tree of paths**. The method uses that tree to combine planning, exploration, and LLM-based selection into a single decision framework.

## Related Documents
- [[summaries/rest-steiner-tree-cc6ca853]]


See also: [[summaries/systematic-investing-trading-and-market-analysis__0145__camera-trajectory-generation-a-comprehensive-survey-of-methods-metrics-and-futur]]