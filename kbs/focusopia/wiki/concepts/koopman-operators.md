---
sources: [summaries/deep-koopman-control.md]
brief: Koopman operators lift nonlinear dynamics into a linear observable space.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2065
focusopia_cluster_tags:
  - focusopia/cluster/koopman-operators-2065
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/koopman-operators-2065
---

# Koopman Operators

## Overview
Koopman operators are a way to represent **nonlinear dynamical systems** by lifting them into a higher-dimensional **observable space** where the evolution can be approximated as **linear**. This makes it easier to analyze, predict, and control complex systems while keeping some of the mathematical convenience of linear models.

## Core idea
Instead of modeling the state directly, the Koopman approach models how **observables** of the state evolve over time. In practice, a nonlinear system can be transformed into a feature space where a linear operator advances those features forward. That linear structure is especially attractive for prediction and control because it can simplify optimization and improve interpretability.

## Why it matters
Koopman methods are useful when a system is too nonlinear for a simple linear controller, but fully nonlinear control is too expensive or hard to solve online. They are often used in:
- [[concepts/model-predictive-control]]
- [[concepts/real-time-robot-control]]
- [[concepts/safe-control]]
- [[concepts/reinforcement-learning-for-control]]

## Connection to deep learning
In modern systems, a **deep Koopman** model learns the lifting map from data rather than hand-designing observables. This lets the model discover a latent representation that behaves more linearly over time, which is useful for prediction and planning under uncertainty.

## Relation to the source document
In [[summaries/deep-koopman-control]], the paper uses a **deep-Koopman-based predictor** to lift autonomous-vehicle dynamics into an interpretable linear observable space. That representation supports a **learning predictive control (LPC)** framework that combines:
- data-driven dynamics modeling,
- receding-horizon policy learning,
- and safety-aware obstacle handling.

This is a strong example of how Koopman operators can bridge the gap between **classical control structure** and **learning-based policies**.

## Key properties
- **Linear evolution in lifted space**: nonlinear behavior becomes easier to model.
- **Data-driven learning**: deep models can learn the lifting function from trajectories.
- **Interpretability**: the latent dynamics can remain more structured than a purely black-box policy.
- **Control utility**: works well with predictive control and policy learning pipelines.

## Related concepts
- [[concepts/model-predictive-control]]
- [[concepts/reinforcement-learning-for-control]]
- [[concepts/safe-control]]
- [[concepts/real-time-robot-control]]
- [[summaries/deep-koopman-control]]
