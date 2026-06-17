---
source_original_title: "Safety-critical Control Under Partial Observability: Reach-Avoid POMDP meets Belief Space Control"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "reach-avoid-pomdp-control-8ecd632d"
source_nickname: "Reach-Avoid POMDP Control"
doc_type: short
full_text: sources/reach-avoid-pomdp-control-8ecd632d.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2241
---

# Reach-Avoid POMDP Control

This paper proposes a modular control architecture for [[concepts/partial-observability]] planning in safety-critical robotics. Instead of solving reach-avoid POMDPs with a single belief-tree search, the method separates three coupled objectives: goal reaching, active information gathering, and safety.

## Core idea

The main contribution is a layered, certificate-based approach that operates directly in belief space:

- **Goal reaching** is handled as the nominal task objective.
- **Information gathering** is formalized with **Belief Control Lyapunov Functions (BCLFs)**.
- **Safety** is enforced with **Belief Control Barrier Functions (BCBFs)**.

This decomposition is designed to address the conflicting time scales that make unified online POMDP solvers difficult to scale.

## Key concepts

### Belief Control Lyapunov Functions (BCLFs)
BCLFs cast information gathering as a convergence problem in belief space. The paper argues that these functions can be learned with [[concepts/reinforcement-learning]], making exploration and uncertainty reduction part of a structured control objective rather than an ad hoc heuristic.

### Belief Control Barrier Functions (BCBFs)
BCBFs extend barrier-function-style safety certificates to belief space. The method uses [[concepts/conformal-prediction]] to obtain probabilistic finite-horizon safety guarantees.

### Quadratic-program-based synthesis
Once the certificates are defined, control synthesis reduces to lightweight quadratic programs. This makes the approach suitable for real-time execution, including for non-Gaussian belief representations with dimension greater than 10^4.

## Findings

The paper reports that the method achieves:

- real-time performance,
- improved safety,
- better task success than state-of-the-art constrained POMDP solvers,
- demonstrated effectiveness in both simulation and a space-robotics platform.

## Why it matters

The work is a notable example of [[concepts/certificate-based-control]] for uncertainty-aware decision-making. Its main architectural insight is that safety, exploration, and task completion do not need to be solved by the same planner; instead, they can be coupled through modular belief-space certificates and optimized efficiently.

## Related themes

- [[concepts/belief-space-control]] for control policies that act on distributions rather than states
- [[concepts/safety-critical-control]] for safety guarantees under uncertainty
- [[concepts/pomdp]] for decision-making with partial observability
- [[concepts/active-information-gathering]] for exploration driven by uncertainty reduction
- [[concepts/quadratic-programming]] for real-time constrained control synthesis


## Related Concepts
- [[concepts/conformal-prediction-safety]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/exploration-exploitation-tradeoff]]
- [[concepts/world-model-planning]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/program-induction]]
- [[concepts/grounded-physical-verification]]
