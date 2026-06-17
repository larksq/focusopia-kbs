---
sources: [summaries/clasp-skill-composition.md]
brief: Imitation learning that encodes skills with task-specific parameters for flexible reuse.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2095
focusopia_cluster_tags:
  - focusopia/cluster/task-parameterized-imitation-learning-2095
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/task-parameterized-imitation-learning-2095
---

# Task-Parameterized Imitation Learning

Task-Parameterized Imitation Learning is an imitation learning approach where a robot learns skills in a form that explicitly depends on task context, such as object pose, frame of reference, or goal conditions. Instead of storing a behavior as a single fixed trajectory, the skill is parameterized so it can be adapted to new situations at execution time.

## Core idea

Traditional imitation learning can reproduce demonstrated behavior well, but often struggles to generalize when the environment or task context changes. Task-parameterized methods address this by representing a skill relative to task-relevant frames or variables, allowing the same learned behavior to be instantiated in different settings.

This makes the approach especially useful for robot manipulation, where the same action may need to be executed around different objects, locations, or orientations.

## Why it matters

Task-parameterized imitation learning provides a middle ground between:

- rigid demonstration replay, which is brittle,
- and large end-to-end foundation-model policies, which may need substantial data.

It supports:

- sample-efficient skill acquisition,
- reuse of learned behaviors,
- adaptation to new task geometries,
- composition with higher-level reasoning systems.

## In [[summaries/clasp-skill-composition]]

The CLASP system uses task-parameterized kernelized movement primitives (TP-KMPs) as the low-level skill representation. In that document, task-parameterized imitation learning is central because:

- skills are learned from only 2 to 5 kinesthetic demonstrations,
- each skill is represented as a parameterized movement primitive,
- the robot can later bind language-described parameters to these skills,
- and multiple skills can be composed into new behaviors using covariance-weighted composition.

This combination lets CLASP bridge language grounding and data-efficient motor learning without fine-tuning.

## Key characteristics

- **Context-aware representation**: skills depend on task parameters rather than fixed trajectories.
- **Few-shot learning**: often requires only a small number of demonstrations.
- **Generalization**: learned skills can transfer across different object placements or task instances.
- **Composable structure**: parameterized skills can be selected and combined by a higher-level controller.

## Related concepts

- [[concepts/robot-learning-from-demonstration]]
- [[concepts/kinesthetic-demonstration]]
- [[concepts/skill-composition]]
- [[concepts/active-learning-for-robots]]
- [[concepts/physical-general-intelligence]]
- [[summaries/clasp-skill-composition]]