---
sources: [summaries/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer.md]
brief: Learning reusable skills from data without manual labels.
---

# Skill Discovery

**Skill discovery** is the process of learning a set of reusable, structured behaviors from data rather than hand-designing them. In reinforcement learning, this often means extracting discrete or latent skills from trajectories so an agent can plan at a higher level than primitive actions.

## Why it matters

Skill discovery helps agents handle long-horizon tasks by compressing complex behavior into a smaller action vocabulary. This is especially useful when:

- actions are expensive to label,
- direct environment interaction is limited,
- tasks require temporally extended behavior,
- or transfer across environments is needed.

It is a core idea in **[[concepts/hierarchical-reinforcement-learning]]**, and it often supports **[[concepts/offline-reinforcement-learning]]** and **[[concepts/transfer-learning]]**.

## Core idea

A skill is a higher-level unit of behavior that can represent a sequence of low-level actions, a trajectory segment, or a latent policy mode. Skill discovery methods typically aim to learn skills that are:

- **distinct** from one another,
- **reusable** across tasks,
- **temporally extended**, and
- **useful for planning or control**.

Common approaches include clustering trajectory segments, learning latent codes, tokenizing behavior, or optimizing for diversity and predictability.

## In the context of MSTT

The paper [[summaries/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer]] uses **unsupervised trajectory tokenization** to construct a discrete skill space from observation-only demonstrations. This is a concrete instance of skill discovery where:

- trajectories are converted into skill tokens,
- tokens serve as the basis for hierarchical planning,
- and the learned skill space can be reused under altered dynamics.

MSTT shows how skill discovery can support **off-dynamics transfer** by enabling the agent to reason over skills rather than raw actions.

## Key properties

- **Unsupervised**: skills can be learned without manual annotation.
- **Composable**: discovered skills can be combined into longer plans.
- **Transferable**: skills may generalize better than primitive actions.
- **Abstract**: skills reduce the complexity of planning and control.

## Related concepts

- **[[concepts/hierarchical-reinforcement-learning]]** — control organized at multiple levels.
- **[[concepts/offline-reinforcement-learning]]** — learning from fixed datasets.
- **[[concepts/transfer-learning]]** — reusing behavior across tasks or environments.
- **[[concepts/dynamics-shift]]** — changes in environment behavior that can break direct policy reuse.
- **[[concepts/embodied-ai]]** — agents acting in physical or simulated environments.

## Takeaway

Skill discovery turns raw behavior into reusable building blocks, making planning, generalization, and transfer more scalable.