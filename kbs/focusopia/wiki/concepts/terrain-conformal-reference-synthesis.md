---
sources: [summaries/perceptive-motion-priors.md]
brief: Terrain-aware synthesis that converts human motion clips into feasible robot references.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2100
focusopia_cluster_tags:
  - focusopia/cluster/terrain-conformal-reference-synthesis-2100
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/terrain-conformal-reference-synthesis-2100
---

# Terrain-Conformal Reference Synthesis

## Definition
Terrain-Conformal Reference Synthesis (TCRS) is a supervision-generation method that transforms human locomotion clips into references that are physically consistent with a robot's local terrain. It bridges the gap between expressive human motion and the feasibility constraints of humanoid control.

## Why it exists
In motion-prior-based humanoid control, a human demonstration can express *what* behavior should happen without specifying *how* the robot should realize it on uneven or obstructed ground. The same motion may require different footholds, body height, clearance, and contact timing depending on the terrain. TCRS addresses this mismatch by rewriting the reference into a robot-conformal form before policy training.

This concept is central to [[summaries/perceptive-motion-priors]], where it serves as the supervision source for adapting [[concepts/robot-vla]]-style motion priors toward physically grounded control.

## Core operations
TCRS in the source document is described as a pipeline with several terrain-aware steps:

- **Contact-aware foothold construction**: chooses plausible foot placements on the terrain.
- **Foot-geometry-aware swing optimization**: adapts swing trajectories to the robot's foot shape and clearance needs.
- **Support-aware root reconstruction**: adjusts the body root pose to maintain stable support.
- **Collision repair**: fixes poses that would intersect terrain or other obstacles.
- **Multi-point inverse kinematics**: solves for a full-body configuration consistent with the adapted reference.

Together, these operations produce a reference trajectory that preserves the intent of the original human motion while making it executable for a robot in its local environment.

## Role in the training pipeline
TCRS is used to create an **adapted-reference teacher**: a policy trained on terrain-conformal references rather than raw human motion. That teacher then transfers its behavior to a **raw-reference student** via target-frame action alignment.

This means TCRS is not just a preprocessing step; it is the mechanism that makes teacher supervision physically meaningful and teachable.

## Key properties
- **Terrain-aware**: references depend on local geometry, not just the original motion clip.
- **Behavior-preserving**: aims to retain the intent and style of the human demonstration.
- **Robot-specific**: adapts to the robot's morphology, foot geometry, and kinematic limits.
- **Scalable supervision**: enables large-scale synthetic training data without manual retargeting for every terrain.

## Related concepts
- [[summaries/perceptive-motion-priors]] — source summary describing Perceptive BFM and TCRS
- [[concepts/motion-priors]] — reusable human motion as a control prior
- [[concepts/terrain-aware-control]] — adaptation of policies to local ground conditions
- [[concepts/whole-body-control]] — full-body locomotion and posture coordination
- [[concepts/robot-vla]] — robot foundation-model style control using perception and adaptation
- [[concepts/physical-general-intelligence]] — broader aspiration of grounded, general robot behavior

## Takeaway
TCRS converts human motion into robot-feasible reference behavior by grounding it in terrain, contact, and kinematic constraints, making motion priors usable in real-world humanoid control.