---
sources: [summaries/adaptdiff-identity-guidance-dba98c4d.md]
brief: Adaptive control of guidance weights across a generation trajectory.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Guidance Scheduling

## Concept
Guidance scheduling is the practice of **changing conditioning strength over time during a generative process** instead of keeping it fixed. In diffusion models, this means the model can use different guidance weights at different sampling steps to better balance competing goals such as **fidelity**, **diversity**, and **attribute suppression**.

This concept is especially useful when the “best” guidance setting is not constant across the whole trajectory. Early denoising steps may benefit from broad structural guidance, while later steps may need stronger or weaker control to refine details without overconstraining the sample.

## Why it matters
A fixed guidance weight can be a blunt instrument: it may improve one aspect of generation while hurting another. Guidance scheduling tries to resolve that tension by making guidance **trajectory-aware**.

Common benefits include:
- better tradeoffs between **quality and diversity**
- improved control over **identity consistency** or other constraints
- reduced over-suppression or over-sharpening from static guidance
- more effective use of **positive and negative conditions** at different stages

## Relation to the source document
In [[summaries/adaptdiff-identity-guidance-dba98c4d]], AdaptDiff proposes a **dynamic weighting scheme for the negative condition** in classifier-free guidance.

The key idea is that:
- identity-conditioned diffusion can preserve subject identity,
- negative conditioning can suppress unwanted attributes,
- and a **time-varying weight** can combine these effects more effectively than a static one.

That makes AdaptDiff a concrete example of guidance scheduling applied to **face synthesis**, where the goal is to generate outputs that are both **diverse** and **identity-consistent**.

## Core patterns
### 1. Static vs. scheduled guidance
- **Static guidance**: the same weight is used at every sampling step.
- **Scheduled guidance**: the weight is adjusted according to the step, noise level, or generation stage.

### 2. Positive and negative conditioning
Guidance scheduling is often useful when the generator receives multiple signals:
- a **positive condition** that encourages the desired target
- a **negative condition** that suppresses undesired traits

A schedule can shift emphasis between them as generation proceeds.

### 3. Trajectory-aware control
The schedule can reflect an assumption that early and late diffusion steps serve different purposes:
- early steps shape coarse global structure
- later steps refine attributes and details

## Related concepts
- [[concepts/compositional-generation]]
- [[concepts/representation-control]]
- [[concepts/classifier-free-guidance]]
- [[concepts/diffusion-models]]
- [[concepts/conditioning-strategies]]

## Practical takeaway
Guidance scheduling is a general control technique for generative models: rather than asking one fixed guidance setting to solve every step of sampling, it **adapts guidance to the stage of generation**.

In AdaptDiff, this idea is used to improve the balance between **identity preservation** and **sample diversity**, showing how scheduled control can make diffusion outputs more flexible and better aligned with the task.
