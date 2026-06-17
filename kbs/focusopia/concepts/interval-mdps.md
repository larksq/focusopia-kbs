---
sources: [summaries/polyhedral-lyapunov-mdps-71c849c9.md]
brief: MDPs with transition probabilities specified as intervals.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/penalty-methods-2248
---

# Interval Markov Decision Processes

## Overview
Interval Markov Decision Processes (interval MDPs) are a robust extension of standard [[concepts/markov-decision-processes]] in which transition probabilities are not fixed exactly, but instead lie within intervals. This lets a model represent uncertainty, incomplete knowledge, or bounded variation in how the system evolves over time.

## Core Idea
In a standard MDP, each action at a state leads to a precise probability distribution over next states. In an interval MDP, those probabilities are only known within lower and upper bounds. The result is a family of possible MDPs rather than a single fully specified one.

This makes interval MDPs useful for problems where the environment is uncertain but still constrained enough to support formal analysis and policy synthesis.

## Why They Matter
Interval MDPs are a natural model for safety-critical decision-making under uncertainty. They support reasoning about:
- uncertain sensors or actuators
- model approximation error
- bounded adversarial disturbance
- robust control and planning

Because transition dynamics are imprecise, policies must often be synthesized to work across all admissible realizations of the model, not just one nominal case.

## Key Properties
- **State-action structure:** like ordinary MDPs, decisions depend on the current state and action.
- **Interval transition bounds:** each transition probability is constrained by lower and upper limits.
- **Robust semantics:** policies may be evaluated under worst-case or best-case interpretations of the uncertainty.
- **Multi-objective support:** interval MDPs can encode multiple goals or tradeoffs, often with robust satisfaction criteria.

## Relation to the Source Document
The paper [[summaries/polyhedral-lyapunov-mdps-71c849c9]] uses interval MDPs as the foundation for a policy synthesis method under uncertainty. Its key contribution is a control-theoretic approach that:
- reformulates value iteration as a switched affine system with interval uncertainties,
- uses [[concepts/lyapunov-functions|polyhedral Lyapunov functions]] to handle the uncertainty,
- constructs an invariant attraction set to guarantee convergence,
- and avoids expensive Pareto-curve computation by directly finding a policy that stays within target ranges.

This shows how interval MDPs can serve as a practical bridge between probabilistic planning and robust control.

## Related Concepts
- [[concepts/decision-making-under-uncertainty]]
- [[concepts/markov-decision-processes]]
- [[concepts/dynamic-programming]]
- [[concepts/lyapunov-functions]]
- [[concepts/safe-policy-synthesis]]
- [[concepts/stability-analysis]]