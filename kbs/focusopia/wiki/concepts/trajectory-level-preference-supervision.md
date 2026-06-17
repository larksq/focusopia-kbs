---
sources: [summaries/preference-flow-navigation.md, summaries/vla-redirection-attacks.md, summaries/2604-14768-cotevol-self-evolving-chain-of-thoughts-for-data-synthesis-in-mathematical-reaso.md, summaries/reward-state-alignment.md, summaries/t2-grpo-caregiver-agents.md, summaries/ltlf-constraint-injection.md, summaries/goal-set-hindsight-relabeling.md, summaries/counterfactual-trajectory-flows.md]
brief: Preference supervision built from pairwise comparisons at trajectory level
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2101
focusopia_cluster_tags:
  - focusopia/cluster/trajectory-level-preference-supervision-2101
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/trajectory-level-preference-supervision-2101
---

# Trajectory-Level Preference Supervision

Trajectory-level preference supervision is a learning signal built from comparisons between whole trajectories rather than individual actions or states. A model is trained to prefer one trajectory over another when the preferred trajectory has better task-specific feedback, return, or outcome quality.

## Core idea
Instead of requiring dense annotations or direct expert demonstrations, trajectory-level preference supervision turns offline data into weak supervision by comparing pairs of trajectories:

- one trajectory is treated as the candidate or lower-feedback example,
- another nearby trajectory is treated as a better reference,
- the model learns a refinement or ranking direction from that comparison.

This is especially useful when exact ground-truth labels are unavailable but historical outcomes can be measured.

## Why it matters
This kind of supervision is useful in [[concepts/offline-reinforcement-learning]] because offline datasets already contain many trajectories, but not necessarily explicit preferences. By extracting pairwise comparisons from logged behavior, a system can improve decision-making while staying grounded in observed data.

In [[summaries/counterfactual-trajectory-flows]], the method constructs local preference pairs in latent trajectory space from nearby trajectories with higher feedback. Those comparisons provide weak supervision for conservative refinement, allowing the model to improve a candidate trajectory without drifting too far from the offline support.

## Key characteristics
- **Trajectory-level, not step-level**: supervision applies to the full path of behavior.
- **Pairwise comparisons**: learning often uses relative ordering between two trajectories.
- **Weak supervision**: labels come from measurable feedback rather than manual annotations.
- **Conservative improvement**: the preferred update should remain close to the data distribution.
- **Interpretable refinement**: the learned preference direction can explain how a trajectory is being improved.

## In the source document
The counterfactual transport flows paper uses trajectory-level preference supervision as follows:

1. It starts with a low-feedback candidate trajectory.
2. It searches for nearby trajectories in latent space.
3. It selects trajectories with higher task-specific feedback.
4. It forms local preference pairs from those comparisons.
5. It uses them to guide conservative trajectory refinement.

This makes preference supervision local and instance-specific rather than global.

## Related concepts
- [[concepts/preference-learning]]
- [[concepts/offline-reinforcement-learning]]
- [[concepts/conservative-offline-rl]]
- [[concepts/trajectory-refinement]]
- [[concepts/latent-trajectory-space]]
- [[summaries/counterfactual-trajectory-flows]]

See also: [[summaries/goal-set-hindsight-relabeling]]

See also: [[summaries/ltlf-constraint-injection]]

See also: [[summaries/t2-grpo-caregiver-agents]]

See also: [[summaries/reward-state-alignment]]

See also: [[summaries/2604-14768-cotevol-self-evolving-chain-of-thoughts-for-data-synthesis-in-mathematical-reaso]]

See also: [[summaries/vla-redirection-attacks]]

See also: [[summaries/preference-flow-navigation]]