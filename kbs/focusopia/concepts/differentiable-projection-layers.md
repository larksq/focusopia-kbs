---
sources: [summaries/lmi-net-projection-layers-e33a0ffb.md]
brief: Neural layers that enforce constraints by projecting onto feasible sets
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

# Differentiable Projection Layers

## Definition
Differentiable projection layers are neural-network components that map an intermediate prediction into a constrained feasible set while still allowing gradients to flow through the projection step. Instead of merely penalizing violations during training, these layers make constraint satisfaction part of the model structure.

## How they work
A differentiable projection layer typically has two parts:
1. **Forward projection**: the model output is projected onto the constraint set.
2. **Backward differentiation**: gradients are computed through the projection using implicit differentiation or another differentiable solver formulation.

This lets the network learn parameters normally while ensuring that the final output respects the target constraints.

## Why they matter
Projection layers are useful when constraint violations are unacceptable or expensive, such as in:
- control design
- certificate synthesis
- safety-critical optimization
- structured prediction with hard feasibility requirements

They are especially valuable when soft penalties fail to maintain feasibility under distribution shift.

## Relation to the source document
In [[summaries/lmi-net-projection-layers-e33a0ffb]], the projection layer is used to enforce **linear matrix inequality (LMI)** constraints by construction. The method reformulates the feasible set into an affine constraint plus a positive semidefinite cone, then solves the projection with **Douglas-Rachford splitting** and differentiates through it with **implicit differentiation**.

That paper shows how a differentiable projection layer can transform a generic neural network into a model that preserves **formal guarantees** while remaining efficient enough for practical inference.

## Key properties
- **Hard constraint enforcement** rather than approximate regularization
- **Modularity**, since the layer can be inserted into larger networks
- **Differentiability**, enabling end-to-end learning
- **Feasibility guarantees**, when the projection solver converges
- **Efficiency**, often faster at inference than solving a full optimization problem from scratch

## Related concepts
- [[concepts/constrained-learning]]
- [[concepts/differentiable_optimization]]
- [[concepts/formal-guarantees-in-learning]]
- [[concepts/safety_critical_ml]]
- [[concepts/projection_methods]]

## Practical takeaway
Differentiable projection layers are a pattern for combining learning with exact constraint satisfaction: learn the model, but project its outputs into the feasible space every time.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0658__neuro-symbolic-learning-yielding-logical-constraints]]