---
sources: [summaries/game-based-chw-training-e08b8a5a.md]
brief: Modeling joint tasks by capturing intent, roles, and coordination.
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

# Collaborative Activity Modeling

## Overview
Collaborative activity modeling is the problem of representing how multiple people coordinate toward a shared goal. It goes beyond modeling individual actions by capturing teammates’ intentions, role changes, communication, and the timing dependencies that make group work succeed.

This concept is central to [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0079__interactive-program-synthesis-for-modeling-collaborative-physical-activities-fro]], which frames collaborative physical task learning as [[concepts/program-synthesis]] over editable, interpretable programs.

## What makes collaboration different
Compared with single-agent activity modeling, collaborative settings add several layers of uncertainty:

- **Teammate intent is ambiguous**: a move may depend on what another person is expected to do next.
- **Behavior is dynamic**: good coordination changes with context, state, and partial observation.
- **Roles are relational**: actions matter relative to other participants’ actions.
- **Errors are shared**: a failure may come from mismatch in coordination rather than one incorrect action.

Because of this, collaborative activity models need to be more than predictive traces of motion. They must support reasoning about joint plans, expectations, and corrections.

## Core modeling goals
A useful collaborative activity model should be:

- **Interpretable** so people can inspect what the system believes the group is doing.
- **Editable** so users can correct mistaken assumptions.
- **Expressive enough** to capture cooperation, not just isolated motion.
- **Responsive to language** so narration can explain intent and context.

These goals connect collaborative activity modeling with [[concepts/interpretable-models]] and [[concepts/human-in-the-loop-learning]].

## Relation to the source document
The source paper applies this concept to collaborative physical tasks, especially multiplayer soccer tactics. Its key contribution is to represent learned behavior as a program that users can teach, inspect, and refine using narrated demonstrations. That approach treats collaboration as a structured logic problem rather than a black-box policy learning problem.

Important ideas from the paper include:

- pairing physical demonstration with natural language narration,
- exposing learned behavior as editable program structure,
- using the same interaction channel for teaching and explanation,
- enabling correction when the system infers the wrong teammate intent.

## Why it matters
Collaborative activity modeling matters for any system that learns from or acts with groups of people, such as sports coaching, teamwork assistants, social robots, or multi-agent training environments. The main challenge is aligning the model with human expectations about joint action.

By making collaboration explicit and editable, systems can move closer to trustworthy [[concepts/symbolic-reasoning]] for embodied group behavior.

## Related concepts
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/interactive-learning]]
- [[concepts/interpretable-models]]
- [[concepts/human-in-the-loop-learning]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0079__interactive-program-synthesis-for-modeling-collaborative-physical-activities-fro]]

See also: [[summaries/game-based-chw-training-e08b8a5a]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0803__large-language-models-for-in-context-student-modeling-synthesizing-student-s-beh]]