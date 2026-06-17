---
sources: [summaries/world-models-physical-ai.md, summaries/g-mapp-reactive-motion.md, summaries/navwam-goal-navigation.md, summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation.md, summaries/deep-koopman-control.md]
brief: Learning predictive control learns foresight-driven feedback policies for closed-loop action.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2066
focusopia_cluster_tags:
  - focusopia/cluster/learning-predictive-control-2066
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/learning-predictive-control-2066
---

# Learning Predictive Control

**Learning predictive control** is a control paradigm that combines the horizon-based foresight of predictive control with data-driven policy learning. Rather than relying only on hand-derived dynamics and repeated online optimization, it learns a policy that can anticipate future system behavior and act in a closed-loop way.

## Core idea
Traditional [[concepts/model-predictive-control]] computes an action sequence by solving an optimization problem at each step. Learning predictive control keeps the prediction-horizon structure of MPC, but replaces part or all of the online planning burden with learned models or policies, often trained with [[concepts/reinforcement-learning-for-control]] or related sequence-modeling methods.

The result is a controller that still reasons over future outcomes, but is faster to evaluate at runtime and can be more adaptable in uncertain or nonlinear environments.

## How it works
A learning predictive control method typically includes some combination of:
- a **predictive model** of system evolution,
- a **receding-horizon objective** that scores near-future outcomes,
- a **feedback policy** that maps observations or state to action,
- and often a mechanism for handling constraints, safety, or action chunking.

In the source document [[summaries/deep-koopman-control]], this idea appears as a deep Koopman-based control framework: the system is lifted into a structured latent space, and an actor-critic policy is trained to produce closed-loop control inside a prediction interval rather than only generating open-loop plans.

A closely related navigation example appears in [[summaries/navwam-goal-navigation]]. There, NavWAM learns a navigation policy that jointly represents future observations, goal-progress values, and action chunks in a shared latent sequence. Instead of using a world model only as a prediction module, NavWAM turns visual foresight directly into executable robot control.

## Why it matters
Learning predictive control tries to get the best of both worlds:
- the **structure, interpretability, and foresight** of [[concepts/model-predictive-control]], and
- the **runtime efficiency and adaptability** of learned policies.

That makes it especially useful for real-time domains such as autonomous driving, robotics, and other forms of [[concepts/real-time-robot-control]]. It is also a natural fit when planning and control need to be tightly coupled, as in navigation with partial observability.

## Safety and constraints
A major challenge is preserving safety while using learning. In the deep Koopman control paper, this is addressed by:
- building local convex surrogate representations of obstacles,
- using potential-field functions to encode nonconvex environmental constraints,
- and embedding those safety terms directly into the learning architecture.

This connects learning predictive control to [[concepts/safe-control]] and constraint-aware motion planning.

NavWAM suggests a different but complementary route: it learns predictive structure that can support closed-loop behavior without requiring a separate CEM-style search stage at inference time. That makes the controller simpler to deploy while still leveraging foresight.

## Relation to world models and latent dynamics
Learning predictive control often overlaps with [[concepts/world-models]] and latent-dynamics learning. The key distinction is that the learned prediction is not just for forecasting; it is used to choose actions.

The NavWAM paper is an example of this control-oriented framing in visual navigation. It combines:
- future observation prediction,
- goal-progress estimation,
- and action generation,

within a shared latent sequence, making the model a direct policy rather than a separate planner plus predictor.

## Relation to Koopman-based control
One concrete instantiation of learning predictive control uses [[concepts/koopman-operators]] to lift dynamics into a linear observable space. This preserves some interpretability while making prediction more tractable for control design. The deep Koopman example in [[summaries/deep-koopman-control]] illustrates this style.

## Example from the source documents
- In [[summaries/deep-koopman-control]], the authors propose a learning predictive control framework for autonomous vehicle motion planning, aiming for real-time obstacle avoidance while balancing safety, efficiency, and comfort.
- In [[summaries/navwam-goal-navigation]], the authors propose NavWAM, a diffusion-transformer policy for goal-conditioned visual navigation that learns future prediction and action jointly, improving over planning-based world-model baselines in their evaluations.

Taken together, these examples show that learning predictive control can span both classical continuous control and embodied navigation.

## Related concepts
- [[concepts/model-predictive-control]]
- [[concepts/koopman-operators]]
- [[concepts/reinforcement-learning-for-control]]
- [[concepts/safe-control]]
- [[concepts/real-time-robot-control]]
- [[concepts/autonomous-driving-motion-planning]]
- [[concepts/world-models]]
- [[concepts/goal-conditioned-navigation]]
- [[concepts/diffusion-policies]]
- [[summaries/deep-koopman-control]]
- [[summaries/navwam-goal-navigation]]

See also: [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]]

See also: [[summaries/g-mapp-reactive-motion]]

See also: [[summaries/world-models-physical-ai]]