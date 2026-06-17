---
doc_type: source
venue: ICRA 2026
paper_index: 1008
---

# 1008. Prepare before You Act: Learning from Humans to Rearrange Initial States

## Provenance

- arXiv: http://arxiv.org/abs/2509.18043v1
- PDF: https://arxiv.org/pdf/2509.18043v1
- Authors: Yinlong Dai, Andre Keyser, Dylan P. Losey
- Local PDF: not downloaded

## Linked summary

- [[summaries/1008 - Prepare before You Act - Learning from Humans to Rearrange Initial States]]

## Concepts

- [[concepts/capability-enabling|Capability Enabling]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/often-struggle|Often Struggle]]

## Abstract

Imitation learning (IL) has proven effective across a wide range of manipulation tasks. However, IL
policies often struggle when faced with out-of-distribution observations; for instance, when the
target object is in a previously unseen position or occluded by other objects. In these cases,
extensive demonstrations are needed for current IL methods to reach robust and generalizable
behaviors. But when humans are faced with these sorts of atypical initial states, we often rearrange
the environment for more favorable task execution. For example, a person might rotate a coffee cup
so that it is easier to grasp the handle, or push a box out of the way so they can directly grasp
their target object. In this work we seek to equip robot learners with the same capability: enabling
robots to prepare the environment before executing their given policy. We propose ReSET, an
algorithm that takes initial states -- which are outside the policy's distribution -- and
autonomously modifies object poses so that the restructured scene is similar to training data.
Theoretically, we show that this two step process (rearranging the environment before rolling out
the given policy) reduces the generalization gap. Practically, our ReSET algorithm combines
action-agnostic human videos with task-agnostic teleoperation data to i) decide when to modify the
scene, ii) predict what simplifying actions a human would take, and iii) map those predictions into
robot action primitives. Comparisons with diffusion policies, VLAs, and other baselines show that
using ReSET to prepare the environment enables more robust task execution with equal amounts of
total training data. See videos at our project website: https://reset2025paper.github.io/

