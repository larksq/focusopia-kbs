---
sources: [summaries/vla-redirection-attacks.md]
brief: Attacks that redirect a system's final outcome across a full rollout.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2335
focusopia_cluster_tags:
  - focusopia/cluster/attacks-that-steer-outcomes-over-full-closed-loop-trajectories-2335
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/attacks-that-steer-outcomes-over-full-closed-loop-trajectories-2335
---

# Attacks that steer outcomes over full closed-loop trajectories

This concept describes adversarial methods that do not merely trigger a single incorrect action, but instead manipulate an agent or controller so that its **entire closed-loop execution** drifts toward an attacker-chosen final outcome.

In a closed-loop system, each action changes future observations, and those observations influence later decisions. That means a small, seemingly harmless perturbation at the start can compound over time into a major trajectory change. The attack target is therefore the **rollout as a whole**, not an isolated step.

## Core idea

A trajectory-steering attack aims to:
- preserve the appearance of a valid instruction or benign intent,
- remain effective across repeated replanning or feedback cycles,
- and alter the final physical or task outcome.

This makes the attack more subtle than a one-shot adversarial prompt or a single bad action, because the system may appear to be following the command throughout execution while still ending in the wrong place.

## Why this matters for VLA systems

The source document [[summaries/vla-redirection-attacks]] shows this clearly for vision-language-action policies. In that setting:
- the prompt is reused at every replanning step,
- each step changes future observations,
- and a near-benign prompt can steer the robot toward an attacker-specified target.

The paper formalizes this as **command-preserving trajectory redirection**, where the attacker uses a prompt that stays close to the original instruction while omitting explicit target words or correction language.

## Key properties

Trajectory-steering attacks often share these traits:

- **Closed-loop dependence**: later decisions depend on earlier attack effects.
- **Compounding influence**: small deviations accumulate over time.
- **Outcome-level control**: the attacker cares about the final state, not intermediate actions.
- **Stealth**: the prompt or input can still look aligned with the intended task.
- **Policy/environment fixed**: the attacker may only need to change the initial instruction or input.

## Relation to other concepts

- [[concepts/closed-loop-control]] — the feedback structure that makes trajectory attacks possible.
- [[concepts/adversarial-prompts]] — prompt-based attacks that can serve as the entry point.
- [[concepts/robot-vla]] — a major application area where prompt conditioning directly affects physical behavior.
- [[concepts/robot-safety]] — the broader safety context for preventing harmful outcomes.
- [[concepts/trajectory-level-attacks]] — a broader label for attacks targeting full rollouts rather than single actions.

## Takeaway

The main lesson is that in feedback-driven systems, safety cannot be judged only by local action correctness. A prompt or input may look acceptable at each step while still steering the system toward a wrong final trajectory and physical outcome.