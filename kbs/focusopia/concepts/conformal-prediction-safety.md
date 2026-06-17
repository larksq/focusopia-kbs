---
sources: [summaries/constrained-convex-reachability-ccfc3f2b.md, summaries/reach-avoid-pomdp-control-8ecd632d.md]
brief: Using conformal prediction to bound safety risk with finite-horizon guarantees.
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

# Conformal Prediction for Safety Guarantees

Conformal prediction is a statistical framework for turning uncertain model outputs into calibrated prediction sets or intervals with finite-sample coverage guarantees. In safety-critical control, it can be used to convert uncertainty about future states, outcomes, or disturbances into probabilistic safety certificates.

In the context of [[summaries/reach-avoid-pomdp-control-8ecd632d]], conformal prediction is used inside **Belief Control Barrier Functions (BCBFs)** to provide **probabilistic safety guarantees over finite horizons**. This is important because the system operates under [[concepts/partial-observability]], where the true state is not directly known and safety must be reasoned about over belief distributions rather than exact states.

## What it does

Conformal prediction helps estimate a conservative safety envelope from data. Instead of assuming perfect knowledge of the dynamics or belief state, it wraps uncertainty in a statistically justified bound that can be checked by a controller.

In safety-critical planning, this means:

- uncertain future trajectories can be turned into prediction regions,
- safety constraints can be enforced on those regions,
- the controller can act with explicit risk control rather than informal heuristics.

## Why it matters

Traditional safety methods often rely on exact models or strong assumptions about noise and state observability. Conformal prediction is attractive because it:

- works with limited distributional assumptions,
- provides finite-sample calibration,
- can be combined with learned models and belief-space planners,
- scales to settings where the belief representation is non-Gaussian or high-dimensional.

This makes it a practical ingredient for [[concepts/safety-critical-control]] and [[concepts/belief-space-control]], especially when the planner must remain real-time and robust.

## In the referenced paper

The paper uses conformal prediction as part of a layered control architecture:

1. **Goal reaching** is handled separately from safety.
2. **Information gathering** is modeled with [[concepts/belief-control-lyapunov-functions]].
3. **Safety** is handled by BCBFs that leverage conformal prediction.

The result is a lightweight quadratic-program-based controller that can provide probabilistic safety guarantees over finite horizons while operating directly in belief space.

## Key takeaways

- Conformal prediction gives a data-driven way to quantify uncertainty with coverage guarantees.
- In control, it can be used to build safety buffers around uncertain future beliefs or trajectories.
- It is especially useful for partially observable and high-dimensional settings.
- In the source document, it powers the safety side of a modular belief-space controller.

## Related concepts

- [[concepts/safety-critical-control]]
- [[concepts/partial-observability]]
- [[concepts/belief-space-control]]
- [[concepts/certificate-based-control]]
- [[concepts/belief-control-barrier-functions]]
- [[summaries/reach-avoid-pomdp-control-8ecd632d]]

See also: [[summaries/constrained-convex-reachability-ccfc3f2b]]