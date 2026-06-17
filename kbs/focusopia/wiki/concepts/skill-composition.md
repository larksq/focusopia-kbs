---
sources: [summaries/labvla-lab-grounding.md, summaries/skill-grounding-refactoring.md, summaries/diffusion-behavior-discovery.md, summaries/clasp-skill-composition.md]
brief: Combining learned robot skills into new behaviors for novel tasks and settings.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2084
focusopia_cluster_tags:
  - focusopia/cluster/skill-composition-2084
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/skill-composition-2084
---

# Skill Composition

Skill composition is the process of combining multiple learned robot skills into a new behavior that can satisfy a task the robot has not explicitly seen before. Instead of treating each task as a separate policy, composition lets a robot reuse a library of smaller skills and coordinate them through parameter binding, ordering, blending, refactoring, or other forms of structured reuse.

## Core idea

A composed behavior is built from existing skills that already know how to perform sub-tasks. The system decides:
- which skills are relevant
- how their parameters should be set
- how the skills should be combined
- whether the result is sufficient for the user’s command

This makes skill composition a key mechanism for [[concepts/modular-robot-learning|modular robot learning]] and a practical route toward [[concepts/physical-general-intelligence|physical general intelligence]].

## Two complementary reuse patterns

Skill composition is one form of reuse, but not the only one. In classic composition systems, the main challenge is to select and connect existing primitives so they work together in a novel task. In newer skill-grounding approaches, the challenge is sometimes less about chaining skills and more about making a reusable skill executable in a new embodiment or environment.

The source document [[summaries/skill-grounding-refactoring]] adds an important perspective here: instead of regenerating a full policy, RECENT grounds a skill by preserving its semantic control structure and changing only the execution bindings through localized code refactoring. This is closely related to composition because both approaches aim to reuse prior skill structure, but RECENT emphasizes **adaptation of one skill across contexts**, while composition emphasizes **assembling multiple skills into a larger behavior**.

## In the CLASP system

The source document [[summaries/clasp-skill-composition]] describes CLASP, a language-driven robot architecture that uses skill composition together with pretrained VLM reasoning.

In CLASP:
- skills are learned from only a few kinesthetic demonstrations
- each skill is represented as a task-parameterized primitive
- a VLM interprets a language instruction and selects skills
- the system binds parameters and composes skills into novel behaviors
- covariance-weighted composition is used to merge compatible motion behaviors

This means the robot can go beyond direct skill retrieval and create new behaviors from existing components.

## In scientific laboratory robotics

The source document [[summaries/labvla-lab-grounding]] extends the idea of skill composition into scientific laboratories, where tasks are structured but physically demanding. It introduces **RoboGenesis**, a simulation-based workflow and data engine that composes laboratory workflows from **atomic skills**, validates and filters rollouts, and exports structured demonstrations for different robot profiles.

This is a strong example of skill composition as a data-generation strategy:
- complex lab protocols are decomposed into reusable atomic skills
- workflows are assembled from those skills in simulation
- the resulting rollouts are filtered into higher-quality demonstrations
- the system supports multiple embodiments through a shared workflow abstraction

In the same paper, **LabVLA** uses a two-stage recipe that makes a VLM backbone action-aware before continuous control learning, then adds a flow-matching action expert. The broader implication is that composition is not only a policy-level concept; it can also be a **training and dataset construction principle**. In lab settings, where instruments, liquids, and fixed procedures make direct end-to-end learning brittle, composing workflows from smaller skills is a practical route to scalable robot learning.

## Why it matters

Skill composition is important because it improves flexibility without requiring full end-to-end retraining. It helps robots:
- generalize from limited demonstrations
- reuse prior experience efficiently
- respond to new language instructions
- expand capability incrementally through targeted demonstrations
- execute long-horizon workflows by chaining smaller behaviors

In practice, composition is especially useful when a task is too complex for a single skill but can be solved by chaining or blending several simpler ones. It also pairs well with [[concepts/task-parameterization|task parameterization]], because skills must often be expressed in a form that supports reuse across goals, scenes, embodiments, and protocol steps.

## Connection to skill grounding and refactoring

[[summaries/skill-grounding-refactoring]] broadens the design space for skill reuse. RECENT shows that when the main obstacle is not selecting among multiple skills but making one skill work in a new setting, localized refactoring can preserve skill semantics while updating only the environment-specific parts.

Taken together, these approaches suggest a layered view of robot reuse:
- **composition** assembles multiple skills into a new behavior
- **grounding/refactoring** adapts a skill to new conditions
- **workflow composition** can build whole task pipelines from atomic skills, as in [[summaries/labvla-lab-grounding]]
- both depend on preserving useful structure rather than relearning everything from scratch

This is especially relevant for [[concepts/embodied-agents|embodied agents]] operating in dynamic, partially observable environments, where efficient reuse is often more practical than full regeneration.

## Related ideas

- [[concepts/task-parameterization|task parameterization]] — representing skills so they can adapt to new goals and contexts
- [[concepts/learning-from-demonstration|learning from demonstration]] — acquiring skills from human examples
- [[concepts/kinesthetic-demonstration|kinesthetic demonstration]] — physically guiding the robot during training
- [[concepts/vision-language-models|vision-language models]] — language reasoning used to choose and assemble skills
- [[concepts/active-learning-for-robots|active learning for robots]] — requesting new demonstrations when composition is insufficient
- [[concepts/embodied-agents|embodied agents]] — agents operating in the physical world under environmental constraints
- [[concepts/lab-robotics]] — structured physical workflows in scientific environments
- [[concepts/robotics-simulation-data-generation]] — generating training data by composing and validating simulated rollouts

## Related source

- [[summaries/clasp-skill-composition]]
- [[summaries/skill-grounding-refactoring]]
- [[summaries/labvla-lab-grounding]]

See also: [[summaries/diffusion-behavior-discovery]]