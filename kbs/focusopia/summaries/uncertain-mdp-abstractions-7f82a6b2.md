---
source_original_title: "On the Optimality of Uncertain MDP Abstractions"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "uncertain-mdp-abstractions-7f82a6b2"
source_nickname: "Uncertain MDP Abstractions"
doc_type: short
full_text: sources/uncertain-mdp-abstractions-7f82a6b2.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/unification-1948
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Uncertain MDP Abstractions

## Overview
This paper studies when abstraction-based control synthesis can provably converge to an optimal controller. The focus is on **uncertain MDPs (UMDPs)** as abstractions for nonlinear stochastic systems with temporal logic specifications.

## Main Contribution
The authors analyze **abstraction-refinement** algorithms and identify a sufficient condition called **vanishing ambiguity**. Under this condition, refining the abstraction eventually yields:

- an **optimal controller**
- a **zero error bound** in the limit
- **completeness** of the refinement process, meaning near-optimal solutions are found in finite time

## Method
The proposed workflow is:

1. Abstract the original system into a [[concepts/uncertain-mdp-abstractions|UMDP]]
2. Synthesize a controller using **robust dynamic programming**
3. Iteratively refine the abstraction until a near-optimality criterion is satisfied

This provides performance guarantees for control synthesis over systems with general vector fields and temporal logic objectives.

## Key Findings
- **Vanishing ambiguity** is sufficient for asymptotic optimality of the abstraction process.
- The same condition also guarantees **algorithmic completeness**.
- **Set-valued MDP abstractions** satisfy the vanishing ambiguity condition.
- **Interval MDP abstractions** do **not** provide the same guarantee.

## Why It Matters
The paper gives a theoretical foundation for choosing abstraction schemes in control synthesis. It clarifies when refinement-based reasoning can be trusted to converge, which is relevant to broader work on [[concepts/abstraction-refinement|abstraction-refinement]], [[concepts/robust-dynamic-programming|robust dynamic programming]], and [[concepts/symbolic-reasoning|symbolic reasoning]] for hard decision-making problems.

## Related Ideas
- [[concepts/temporal-logic-specifications|Temporal logic specifications]] as control objectives
- [[concepts/abstraction-refinement|Refinement loops]] for improving coarse models
- [[concepts/uncertainty-representation|Uncertainty representation]] in MDP abstractions
- [[concepts/completeness|Completeness]] in search and synthesis algorithms

## Related Concepts
- [[concepts/abstraction-refinement]]
- [[concepts/uncertain-mdp-abstractions]]
- [[concepts/vanishing-ambiguity]]
- [[concepts/robust-dynamic-programming]]
- [[concepts/temporal-logic-specifications]]
- [[concepts/completeness]]
