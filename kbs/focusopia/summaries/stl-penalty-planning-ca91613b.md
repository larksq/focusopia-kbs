---
source_original_title: "Multi-Agent Temporal Logic Planning via Penalty Functions and Block-Coordinate Optimization"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "stl-penalty-planning-ca91613b"
source_nickname: "STL Penalty Planning"
doc_type: short
full_text: sources/stl-penalty-planning-ca91613b.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/penalty-methods-2248
---

# STL Penalty Planning

## Summary
This paper presents a scalable approach to **multi-agent Signal Temporal Logic (STL) planning** by reformulating the constrained planning problem as a **penalty-based unconstrained optimization** problem. The core idea is to replace difficult joint constraints with a smooth quadratic penalty built from STL semantics, then solve the resulting objective with **Block-Coordinate Gradient Descent (BCGD)**, where each block corresponds to one agent’s decision variables.

## Key ideas
- **Multi-agent STL planning is hard** because the joint decision space grows quickly with the number of agents and constraints.
- The authors introduce a **quadratic penalty relaxation** that turns feasibility requirements into optimization terms.
- A **smooth STL semantics** formulation makes the penalty objective differentiable and suitable for gradient-based methods.
- **BCGD** reduces complexity by updating one agent’s variables at a time rather than optimizing the full joint trajectory simultaneously.
- A **two-layer optimization scheme** is used:
  - an **inner loop** runs BCGD for a fixed penalty parameter,
  - an **outer loop** increases the penalty parameter to improve robustness and drive the solution toward feasibility.

## Findings and guarantees
- Under standard regularity assumptions, the BCGD iterations converge to a **stationary point** of the penalized problem.
- Increasing the penalty parameter over outer iterations helps enforce the original STL constraints more strongly.
- The framework is designed to retain **scalability** while still supporting complex collaborative planning tasks.

## Why it matters
This work is relevant to [[concepts/multi-agent-planning]], [[concepts/temporal-logic-planning]], and [[concepts/block-coordinate-optimization]] because it shows how difficult global coordination problems can be made more tractable through optimization structure. It also connects to broader themes in [[concepts/penalty-methods]] and constrained reasoning, where hard requirements are progressively enforced through smooth relaxations.

## Applications
The method is validated on **complex multi-robot planning scenarios**, suggesting it may be useful for coordinated robotics tasks that require temporal guarantees, such as:
- synchronized motion planning
- collision avoidance with timing constraints
- collaborative mission execution
- robust temporal task satisfaction

## Concept links
- [[concepts/multi-agent-planning]]
- [[concepts/temporal-logic-planning]]
- [[concepts/block-coordinate-optimization]]
- [[concepts/penalty-methods]]
- [[concepts/smooth-optimization]]

## Takeaway
The main contribution is a practical optimization framework that makes **multi-agent STL planning more scalable** by combining smooth penalty relaxation with block-wise gradient descent.

## Related Concepts
- [[concepts/constrained-learning]]
- [[concepts/formal-guarantees-in-learning]]
- [[concepts/temporal-stream-logic]]
- [[concepts/program-synthesis]]
- [[concepts/syntax-guided-synthesis]]
- [[concepts/compositional-reasoning]]
