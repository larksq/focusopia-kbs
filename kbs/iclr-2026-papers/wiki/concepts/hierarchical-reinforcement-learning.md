---
sources: [summaries/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer.md]
brief: A control paradigm that learns reusable skills for long-horizon decision-making.
---

# Hierarchical Reinforcement Learning

Hierarchical Reinforcement Learning (HRL) is a reinforcement learning approach that decomposes complex decision-making into multiple levels of control. Instead of learning only primitive actions end to end, an HRL agent learns or uses higher-level skills, options, subpolicies, or temporal abstractions that produce **temporally extended behavior**. This structure can make long-horizon tasks easier to learn, more interpretable, and more transferable across environments.

## Core idea

HRL introduces a hierarchy between planning and execution:

- **High-level policy**: selects goals, skills, or subgoals.
- **Low-level policy**: executes actions over a shorter horizon.
- **Skill or option layer**: represents reusable behavior chunks that can be composed to solve complex tasks.

This separation helps agents reason over extended time scales, reduce effective planning depth, and reuse learned behaviors across tasks.

## Why it matters

Many reinforcement learning problems are difficult because rewards are sparse, horizons are long, and useful behaviors must be composed over time. HRL addresses these issues by introducing structure into the policy. It is especially useful when:

- tasks require multi-step coordination,
- reusable behaviors can be identified,
- the action space is large or continuous,
- or the environment changes but the underlying skills remain useful.

HRL is closely connected to **[[concepts/skill-discovery]]**, **[[concepts/offline-reinforcement-learning]]**, and **[[concepts/transfer-learning]]**.

## Common forms

HRL appears in several related formulations:

- **Options framework**: policies over temporally extended actions with initiation and termination conditions.
- **Skills and subpolicies**: learned behavior primitives that can be selected and composed.
- **Goal-conditioned hierarchies**: high-level controllers emit subgoals for lower-level policies.
- **Tree or stack-based control**: nested decision structures for complex task decomposition.

## Connections to recent work

A recent paper on **Masked Skill Token Training for Hierarchical Off-Dynamics Transfer** extends the HRL idea into offline transfer settings. It learns a discrete skill space from observation-only demonstrations, then trains a skill-conditioned value function using **masked Bellman updates** to simulate dynamics shifts. The method also uses diffusion-based trajectory generation plus feasibility filtering to produce executable temporally extended behavior without action labels or target-environment interaction.

This is a useful example of how HRL can support **robust transfer under dynamics shift** by planning over skills rather than primitive actions. It also shows how HRL can combine with **[[concepts/diffusion-models]]** and **[[concepts/embodied-ai]]**.

## Key benefits

- **Temporal abstraction**: reduces long-horizon complexity.
- **Reuse**: enables skills to be shared across tasks.
- **Interpretability**: high-level decisions are often easier to inspect.
- **Transfer**: learned skills can generalize better than raw action policies.
- **Scalability**: modular structure can improve learning efficiency.

## Challenges

HRL also introduces new difficulties:

- discovering useful skills automatically,
- ensuring skills are diverse and composable,
- training stable high-level value functions,
- aligning high-level plans with low-level executability,
- and handling distribution shift when transferring skills.

The MSTT paper highlights one such challenge: **off-dynamics transfer**, where the environment changes but direct adaptation is unavailable. Its masked skill training approach suggests that hierarchy can be paired with structured value learning to improve robustness.

## Related concepts

- [[concepts/offline-reinforcement-learning]]
- [[concepts/skill-discovery]]
- [[concepts/transfer-learning]]
- [[concepts/embodied-ai]]
- [[concepts/diffusion-models]]
- [[concepts/dynamics-shift]]

## Takeaway

Hierarchical Reinforcement Learning makes complex control problems more tractable by organizing behavior into reusable temporal abstractions, and it is increasingly important for transfer, robustness, and long-horizon planning.

## Related Documents
- [[summaries/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer]]
