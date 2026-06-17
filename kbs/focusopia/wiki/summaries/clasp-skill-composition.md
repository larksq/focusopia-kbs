---
doc_type: short
full_text: sources/clasp-skill-composition.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2168
focusopia_cluster_tags:
  - focusopia/cluster/clasp-language-driven-robot-skill-selection-and-composition-using-task-parameter-2168
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/clasp-language-driven-robot-skill-selection-and-composition-using-task-parameter-2168
---

# CLASP: Language-Driven Robot Skill Selection and Composition using Task-Parameterized Learning

## Overview
CLASP proposes a modular robot learning architecture that connects natural-language understanding with data-efficient skill acquisition. It combines pretrained vision-language models (VLMs) with task-parameterized kernelized movement primitives (TP-KMPs) so a robot can select, bind parameters for, and compose skills from language commands without fine-tuning.

## Core idea
The paper addresses a common tradeoff in robotics: foundation-model approaches such as [[concepts/vision-language-action-models|vision-language-action (VLA)]] and [[concepts/vision-language-models|vision-language models (VLMs)]] offer flexible language grounding but often need large datasets, while task-parameterized imitation learning is sample-efficient but less connected to natural language. CLASP bridges this gap by using the VLM as a language-and-reasoning layer over a compact library of learned motor skills.

## How the system works
### Skill learning
- Skills are learned from only 2 to 5 kinesthetic demonstrations per skill.
- Each skill is represented as a TP-KMP, supporting task-parameterized behavior generation.
- The VLM produces skill schemas that describe:
  - skill parameters
  - preconditions
  - how the skill should be interpreted in language

### Execution-time reasoning
Given a command, the VLM:
- interprets the instruction
- selects relevant skills from the library
- reasons about parameter bindings
- composes skills into new behaviors
- uses covariance-weighted composition to merge compatible behaviors

### Active learning / capability expansion
If the robot cannot satisfy a request with existing skills or compositions, CLASP:
- detects the capability gap
- requests targeted demonstrations
- extends the skill set without fine-tuning the model

## Main findings
- Evaluated on a 7-DoF manipulator.
- Achieved success rates from 73.3% to 100% across scenarios involving:
  - skill selection
  - skill composition
  - active learning

## Why it matters
CLASP is a strong example of [[concepts/modular-robot-learning|modular robot learning]] and [[concepts/skill-composition|skill composition]] for physical general intelligence. It suggests that robots may gain broader task flexibility by combining:
- pretrained language understanding
- structured skill libraries
- small amounts of demonstration data
- runtime composition rather than end-to-end retraining

## Key takeaways
- Natural language can guide robot skill reuse without large-scale policy training.
- Parameterized skill libraries enable efficient adaptation from few demonstrations.
- Composition can create novel behaviors from existing skills.
- Active learning closes capability gaps in a targeted way.

## Related concepts
- [[concepts/robot-learning-from-demonstration|learning from demonstration]]
- [[concepts/kinesthetic-demonstration|kinesthetic demonstration]]
- [[concepts/task-parameterization|task parameterization]]
- [[concepts/active-learning-for-robots|active learning for robots]]
- [[concepts/physical-general-intelligence|physical general intelligence]]

## Related Concepts
- [[concepts/skill-composition]]
- [[concepts/task-parameterized-imitation-learning]]
- [[concepts/action-language-alignment]]
- [[concepts/human-in-the-loop-learning]]
- [[concepts/embodied-ai]]
- [[concepts/motion-grounding]]
- [[concepts/object-centric-skill-anchoring]]
- [[concepts/physical-orchestration]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/staged-vlm-to-vla-bridging]]
