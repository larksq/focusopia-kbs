---
source_original_title: "Tunable Input-to-State Safety with Input Constraints"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "tissf-input-safety-e34a0715"
source_nickname: "TISSf Input Safety"
doc_type: short
full_text: sources/tissf-input-safety-e34a0715.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# TISSf Input Safety

## Summary
This paper extends [[concepts/input-to-state-safety]] by introducing a framework that makes tunable input-to-state safety (TISSf) compatible with explicit actuator and input limits. The main idea is to treat the tuning function not as a free design choice, but as something that must satisfy a geometric compatibility condition with the admissible input set.

## Key contributions
- **Input-constrained TISSf synthesis**: The authors integrate general compact [[concepts/input-constraints]] directly into the tuning-function design process.
- **Geometric characterization**: The TISSf condition is rewritten as a **state-dependent half-space constraint**, making compatibility easier to analyze.
- **Support-function certificate**: They derive a verifiable certificate for whether a tuning function is compatible with the allowed input set using [[concepts/support-functions]].
- **Admissible tuning lower bound**: The compatibility requirement becomes a prescriptive lower bound on the tuning function, defining an admissible family of tunings under input constraints.
- **Tractable special cases**: The framework is specialized to **norm-bounded**, **polyhedral**, and **box** constraints, yielding practical design rules.
- **QP safety filter feasibility**: With tuning monotonicity, the proposed conditions guarantee input compatibility and recursive feasibility of the resulting [[concepts/quadratic-program-safety-filters]].
- **Offline global selection**: A covering-based sampling method and an LP-based procedure are used to select parameters that ensure compatibility over the entire safe set.

## Findings
The paper shows that safety-filter tuning can be made both **robust** and **implementable** under realistic actuator limits. Rather than checking compatibility after the fact, the method builds the constraint into the tuning synthesis itself, reducing the risk that a safety controller proposes infeasible actions.

## Example application
A connected cruise control (CCC) case study demonstrates that the approach can maintain robust safety while respecting input bounds by design.

## Conceptual significance
This work is relevant to broader themes in [[concepts/control-theory]], [[concepts/safety-certification]], and constraint-aware controller synthesis. It is especially useful for understanding how geometric certificates and offline parameter selection can make safety filters practical in constrained systems.

## Related ideas
- [[concepts/input-to-state-safety]]
- [[concepts/safety-filters]]
- [[concepts/support-functions]]
- [[concepts/input-constraints]]
- [[concepts/geometric-control-design]]


## Related Concepts
- [[concepts/control-barrier-functions]]
- [[concepts/robust-optimization]]
- [[concepts/interpretable-control-skills]]
- [[concepts/physics-informed-learning]]
