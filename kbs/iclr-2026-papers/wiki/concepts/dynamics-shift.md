---
sources: [summaries/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer.md]
brief: Change in environment dynamics that can break policy transfer
---

# Dynamics Shift

**Dynamics shift** refers to changes in how an environment responds to actions over time. In reinforcement learning, this often means that a policy trained in one setting no longer behaves well when the transition dynamics change in another setting, even if the task itself looks similar.

## Why it matters

A policy can fail under dynamics shift because it has learned behaviors that depend on the original environment’s physical rules, timing, friction, actuation limits, or other transition properties. This is a major challenge in [[concepts/transfer-learning]], especially when the agent must operate without further online fine-tuning.

Dynamics shift is especially difficult in [[concepts/offline-reinforcement-learning]], where the agent must rely on fixed data and cannot interact with the target environment to adapt.

## In the source paper

The paper [[summaries/0019 - Masked Skill Token Training for Hierarchical Off-Dynamics Transfer]] focuses directly on transfer under altered dynamics. Its main idea is that a policy should not just learn from past trajectories, but also prepare for shifted environment behavior.

The proposed MSTT framework addresses this by:

- learning a discrete skill space from observation-only demonstrations,
- using **masked Bellman updates** to simulate the effect of disabled skills,
- and training a skill-conditioned value function that is more robust to shifts in dynamics.

In this paper’s framing, masking is used as a surrogate for dynamics variation: by selectively disabling skills during training, the method encourages planning that remains valid when the environment behaves differently than expected.

## Key characteristics

- **Occurs across environments:** the task may stay the same while the transition rules change.
- **Breaks brittle policies:** behaviors learned in one dynamics regime may not transfer.
- **Hard in offline settings:** there may be no chance to adapt by trial and error.
- **Often requires abstraction:** skills, latent plans, or higher-level action structures can help.

## Related ideas

- [[concepts/hierarchical-reinforcement-learning]] — dynamics shift is often easier to handle at the skill level than at the primitive action level.
- [[concepts/skill-discovery]] — discovering reusable skills can improve robustness under changing dynamics.
- [[concepts/embodied-ai]] — real-world agents commonly face dynamics shifts when moving between simulators, robots, or physical settings.
- [[concepts/diffusion-models]] — generative models can help produce executable behavior under uncertainty or shift.
- [[concepts/dynamics-shift]] is often linked with distribution change, but the focus here is specifically on transition behavior rather than observations alone.

## Takeaway

Dynamics shift is the mismatch between learned behavior and changed environment response; it is a central obstacle for robust transfer in RL.