---
sources: [summaries/goal-set-hindsight-relabeling.md]
brief: Goal definitions specified by queries at inference time, not fixed goal states.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2077
focusopia_cluster_tags:
  - focusopia/cluster/queryable-goals-2077
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/queryable-goals-2077
---

# Queryable Goals

## Definition
Queryable goals are goal definitions that can be specified or selected through a query at inference time rather than being fixed as exact target states. The query determines which parts of the state matter for success, making the goal representation more flexible and reusable.

## Core idea
In many robot learning settings, success does not depend on matching the entire state exactly. Instead, only a subset of variables may matter. Queryable goals let a system express that subset explicitly, so the same learned policy or checkpoint can support multiple task definitions without retraining.

## In the source document
The document [[summaries/goal-set-hindsight-relabeling]] presents Goal-Set Hindsight Relabeling (GS-HER), which turns achieved states into evidence for satisfying a goal set defined by a binary query. Rather than relabeling data with a single goal state, GS-HER uses a predicate over relevant variables to decide whether the achieved outcome counts as success.

Key properties from the source:
- The goal predicate is an inference-time input.
- A binary query specifies which variables define success.
- The underlying offline goal-conditioned RL algorithm does not need to change.
- One checkpoint can answer multiple robot goal predicates.

## Why this matters
Queryable goals make robot policies less brittle when nuisance dimensions are present. They help avoid overconstraining learning with exact-state goals, and they provide a practical interface for reusing the same model across different task interpretations.

## Relationship to other concepts
- [[concepts/hindsight-relabelling]] — Queryable goals generalize hindsight relabeling from exact states to goal sets.
- [[concepts/offline-goal-conditioned-reinforcement-learning]] — Queryable goals are especially useful in offline goal-conditioned training.
- [[concepts/robot-goal-representation]] — They are a flexible way to represent what the robot should achieve.
- [[concepts/goal-sets]] — Queryable goals often describe success as membership in a goal set rather than equality with a state.

## Practical takeaway
If a robot task is better described by conditions like "object is grasped" or "drawer is open" than by a full state vector, queryable goals let you define success directly through those conditions and reuse the same learned behavior across variants of the task.