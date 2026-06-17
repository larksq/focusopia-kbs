---
sources: [summaries/tissf-input-safety-e34a0715.md]
brief: A safety framework that keeps states within safe sets under disturbances.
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

# Input-to-State Safety

## Overview
Input-to-state safety (ISSf) is a control-theoretic framework for maintaining a system within a prescribed safe set despite disturbances or bounded uncertainties. It extends the idea of safety certificates by explicitly accounting for external inputs that can perturb the system, making it useful for robust safety enforcement in feedback-controlled systems.

ISSf is closely related to [[concepts/safety-certification]], [[concepts/safety-filters]], and robust control design. The core objective is not only to avoid unsafe states, but to do so in a way that remains stable and feasible under uncertain inputs.

## Core idea
At a high level, ISSf provides a condition under which a controller can guarantee that the system state remains safe, even when the dynamics are affected by adversarial or unknown inputs. This is typically done by defining a safety function or certificate that measures how far the current state is from violating safety, and then enforcing conditions on the control input that preserve that safety margin.

The framework is especially relevant when a controller must balance two goals:
- preserve safety under perturbations,
- remain feasible under input and actuator limitations.

## Key characteristics
- **Robust safety under disturbances**: ISSf models safety as resilient to bounded perturbations.
- **Safety certificates**: It uses mathematical conditions to certify that trajectories remain inside safe regions.
- **Controller compatibility**: The safety condition must be satisfiable by the available control inputs.
- **Feasibility concerns**: In practical systems, the safety-enforcing control law must respect [[concepts/input-constraints]].

## Relation to tunable ISSf
The summarized paper, [[summaries/tissf-input-safety-e34a0715]], focuses on **tunable input-to-state safety (TISSf)**, a generalization of ISSf that introduces a tuning function to adjust how conservative the safety condition is. This makes the safety behavior more flexible, but also creates a new challenge: the tuning function must remain compatible with the admissible control set.

The paper addresses this by:
- incorporating compact input constraints directly into tuning synthesis,
- deriving a geometric compatibility condition,
- using support functions to certify whether a tuning is feasible,
- ensuring recursive feasibility of a [[concepts/quadratic-program-safety-filters]] formulation.

This shows that ISSf is not only a theoretical safety concept, but also a foundation for practical constrained safety-filter design.

## Why it matters
ISSf is important because it provides a principled way to reason about safety in systems where uncertainty cannot be ignored. It is widely relevant in robotics, autonomous driving, and cyber-physical systems, where the controller must react safely in real time.

Its tunable variants, such as TISSf, make the framework more adaptable to system-specific performance needs while preserving formal safety guarantees.

## Related concepts
- [[concepts/input-constraints]]
- [[concepts/support-functions]]
- [[concepts/quadratic-program-safety-filters]]
- [[concepts/geometric-control-design]]
- [[concepts/control-theory]]
- [[summaries/tissf-input-safety-e34a0715]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0443__safe-and-performant-controller-synthesis-using-gradient-based-model-predictive-c]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0487__safety-guarantees-for-neural-network-dynamic-systems-via-stochastic-barrier-func]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0586__control-barrier-function-based-attack-recovery-with-provable-guarantees]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0938__safe-exit-controllers-synthesis-for-continuous-time-stochastic-systems]]