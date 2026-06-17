---
source_original_title: "X-Coder: Advancing Competitive Programming with Fully Synthetic Tasks, Solutions, and Tests"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "x-coder-synthetic-tasks-d266a361"
source_nickname: "X-Coder Synthetic Tasks"
doc_type: short
full_text: sources/x-coder-synthetic-tasks-d266a361.md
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

# X-Coder Synthetic Tasks

## Summary
X-Coder investigates whether competitive programming models can reach expert-level reasoning performance using **fully synthetic training data** rather than real-world problem corpora. The paper argues that naive synthesis is insufficient and that synthetic data quality must be improved through domain-aware task generation, stronger solution validation, and better test construction.

## Key idea
The central contribution is a **feature-based synthesis pipeline** upgraded with:
- **domain-specific evolution** to make tasks more solvable and realistic,
- **dual verification** to improve both solution correctness and test accuracy,
- an **SFT-then-RL** training recipe that uses the refined synthetic corpus to train X-Coder models.

This makes the work relevant to [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/synthetic-data]].

## What the paper finds
- Off-the-shelf synthetic data generation performs poorly for competitive programming.
- Synthetic data quality depends heavily on how tasks, solutions, and tests are evolved and checked.
- Domain adaptation is crucial: generic synthesis methods do not transfer well to code reasoning.
- Reinforcement after supervised fine-tuning helps convert synthetic supervision into stronger reasoning behavior.

## Reported results
X-Coder-7B achieves strong results on LiveCodeBench:
- **62.9% avg@8 on v5**
- **55.8% avg@8 on v6**

The paper claims these gains outperform larger models trained on real-world data, suggesting that carefully engineered synthetic data can rival or exceed scale-driven approaches.

## Broader implications
The work supports a growing view that reasoning systems may improve not only by collecting more human data, but by building better **synthesis loops**: generate, verify, refine, and train. That aligns with themes in [[concepts/compositional-reasoning]], [[concepts/llm-hybrid-reasoning]], and [[concepts/abstraction-learning]].

## Why it matters
X-Coder is a strong example of how synthetic data pipelines can be designed as a form of **reasoning curriculum** rather than mere data augmentation. Its emphasis on task solvability, solution correctness, and test reliability makes it especially relevant for research on program synthesis and scalable code intelligence.

## Metadata
- Authors: Jie Wu, Haoling Li, Xin Zhang, Jiani Guo, Jane Luo, Steven Liu, Yangyu Huang, Ruihang Chu, Scarlett Li, Yujiu Yang
- Venue: arXiv
- Topic: Program synthesis, symbolic reasoning, and ARC-style problem solving

## Related Concepts
- [[concepts/synthetic-data-for-reasoning]]
- [[concepts/dual-verification-synthesis]]
- [[concepts/execution-filtered-pseudo-labeling]]
- [[concepts/program-repair]]
- [[concepts/self-improving-systems]]
- [[concepts/discriminative-test-generation]]
- [[concepts/lean-verified-search]]
- [[concepts/neural-symbolic-reasoning]]
- [[concepts/llm-heuristic-search]]
- [[concepts/tree-of-thoughts-search]]
- [[concepts/skeleton-guided-generation]]
- [[concepts/type-name-guided-synthesis]]
- [[concepts/formal-scientific-discovery]]
