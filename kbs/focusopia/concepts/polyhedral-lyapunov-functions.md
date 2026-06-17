---
sources: [summaries/polyhedral-lyapunov-mdps-71c849c9.md]
brief: Piecewise-linear Lyapunov functions for stability and robust synthesis.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/penalty-methods-2248
---

# Polyhedral Lyapunov Functions

## Overview
Polyhedral Lyapunov functions are a class of [[concepts/lyapunov-functions]] whose level sets are polyhedra rather than ellipsoids or spheres. They are used in stability analysis and control synthesis to certify convergence, invariance, and robustness with a geometry that can better fit systems with constraints or piecewise structure.

## Core Idea
Like other Lyapunov functions, a polyhedral Lyapunov function assigns a scalar measure of “distance” from a desired target or stable region. The key difference is that its contours are defined by linear inequalities, which makes it especially useful for systems where polyhedral constraints and switching dynamics matter.

This representation can be more expressive than quadratic Lyapunov functions in some settings, while remaining compatible with optimization and reachability methods.

## Why They Matter
Polyhedral Lyapunov functions are valuable when a system:
- has **uncertainty** or switching behavior,
- is described by **linear or affine dynamics**,
- is constrained by **polyhedral state/action sets**,
- needs a certificate of **invariance** or **convergence**.

Compared with quadratic Lyapunov methods, polyhedral forms can align more naturally with the geometry of discrete or constrained decision systems.

## Use in the Source Document
In [[summaries/polyhedral-lyapunov-mdps-71c849c9]], the authors use polyhedral Lyapunov functions to synthesize policies for multi-objective interval MDPs.

Key roles in that paper:
- the value-iteration process is reformulated as a **switched affine system with interval uncertainties**,
- the polyhedral Lyapunov construction helps manage uncertainty more accurately than quadratic alternatives,
- an **invariant set of attraction** is built to guarantee convergence toward a target set,
- the method reduces the need for costly **Pareto curve computation** by directly producing a policy that meets target ranges.

## Key Properties
- **Geometric flexibility:** level sets can match polyhedral constraints.
- **Stability certification:** supports proofs of convergence and invariance.
- **Robustness:** useful for uncertain or interval-valued models.
- **Optimization-friendly:** often pairs well with linear programming and related methods.

## Related Concepts
- [[concepts/lyapunov-functions]]
- [[concepts/stability-analysis]]
- [[concepts/invariance]]
- [[concepts/decision-making-under-uncertainty]]
- [[concepts/interval-mdps]]
- [[concepts/safe-policy-synthesis]]
- [[concepts/dynamic-programming]]

## In Practice
Polyhedral Lyapunov functions are especially useful in control-theoretic synthesis pipelines where one wants to:
1. define a target region,
2. certify that trajectories remain within a safe or attracting set,
3. synthesize a policy or controller that provably moves the system toward the target.

They are a strong fit for robust control, safety verification, and constrained synthesis problems where linear structure is prominent.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0351__distributionally-robust-lmi-synthesis-for-lti-systems]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0538__unraveling-tensor-structures-in-correct-by-design-controller-synthesis]]