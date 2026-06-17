---
source_original_title: "REST: Receding Horizon Explorative Steiner Tree for Zero-Shot Object-Goal Navigation"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "rest-steiner-tree-cc6ca853"
source_nickname: "REST Steiner Tree"
doc_type: short
full_text: sources/rest-steiner-tree-cc6ca853.md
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

# REST Steiner Tree

REST proposes a training-free approach to zero-shot object-goal navigation that treats the action space as a tree of paths rather than a list of isolated waypoints. The central idea is that path structure matters: intermediate segments can carry useful information gain, and shared path prefixes let the policy reason coarsely before deciding among finer alternatives.

## Core idea

Traditional hierarchical ZSON systems often separate **belief** construction from **policy** selection, but still represent options as individual subgoals scored independently. REST argues this misses two important signals:

- **Information gathered along the route**, not just at the endpoint
- **Relationships among candidate subgoals**, which are lost when options are treated as a flat set

To address this, REST models the option space as a [[concepts/path-tree-planning|tree of paths]] built from safe and informative routes.

## Method

REST is a **training-free framework** with three main components:

1. **Open-vocabulary 3D mapping** from online RGB-D observations
2. **Agent-centric tree growth** using sampling-based planning to propose safe, informative path branches
3. **LLM-based branch selection** by converting each branch into a spatial narrative and using chain-of-thought reasoning to choose the next best path

This design combines embodied perception, explicit route planning, and language-guided selection into a unified decision process.

## Main contribution

The paper's key contribution is the claim that the option space in ZSON should be structured as a [[concepts/hierarchical-decision-making|hierarchical decision tree]] of paths. This supports:

- Better use of en-route information gain
- Efficient pruning of poor branches early
- Coarse-to-fine reasoning over subgoals
- More interpretable navigation decisions

## Results

Across the **Gibson**, **HM3D**, and **HSSD** benchmarks, REST is reported to:

- Rank among the top methods in **success rate**
- Achieve the **best or second-best path efficiency**
- Offer a strong balance between success and efficiency

## Why it matters

REST is notable because it reframes navigation as [[concepts/search-over-paths|search over paths]] instead of search over destinations. That makes it a useful example of:

- Training-free embodied AI
- Path-level planning with explicit structure
- LLM-guided decision making in spatial tasks
- Efficient exploration under uncertainty

## Notes

Although this document is filed under a systematic investing and market analysis topic, its actual subject is robotic navigation and planning. The most reusable ideas are the tree-structured option space, receding-horizon planning, and reasoning over partial trajectories rather than endpoints.

## Related Concepts
- [[concepts/path-tree-planning]]
- [[concepts/branch-level-llm-reasoning]]
- [[concepts/value-of-information]]
- [[concepts/monte-carlo-tree-search]]
- [[concepts/trajectory-structure-in-agents]]
- [[concepts/sequential-decision-making]]
- [[concepts/belief-state-updating]]
- [[concepts/test-time-scaling-law]]
- [[concepts/environment-feedback-reasoning]]
