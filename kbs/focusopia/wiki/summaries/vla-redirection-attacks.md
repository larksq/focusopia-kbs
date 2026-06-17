---
doc_type: short
full_text: sources/vla-redirection-attacks.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2417
focusopia_cluster_tags:
  - focusopia/cluster/vla-redirection-attacks-2417
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/vla-redirection-attacks-2417
---

# VLA Redirection Attacks

## Summary
This paper studies a trajectory-level failure mode in vision-language-action (VLA) models for robot control. Instead of forcing a single bad low-level action, the attacker uses a prompt that still appears to request the benign task while subtly redirecting the robot toward an attacker-chosen final outcome.

The authors formalize this as **command-preserving trajectory redirection**: a prompt-only threat model where the attacker selects one prompt before execution, all policy and environment components remain fixed, and the prompt must stay close to the original instruction while avoiding explicit target words or correction language. The key idea is that in closed-loop robot control, the prompt is reused at each replanning step, so small changes to the instruction can alter the entire trajectory as new observations are generated.

## Key ideas
- **Closed-loop VLA control is vulnerable over time**, not just at the action level.
- **Prompt reuse across replanning** means textual perturbations can compound through the rollout.
- **Command-preserving attacks** are stealthier than obvious adversarial prompts because they retain the appearance of the intended task.
- The threat is **trajectory redirection**: the robot may follow a seemingly valid instruction while ending at the wrong physical result.

## Method
The paper introduces an **on-policy prompt search** method that uses rollouts to discover perturbations satisfying the command-preserving constraints while steering behavior toward a target task. This search is designed to find prompts that remain close to the benign instruction but induce a different closed-loop outcome.

## Findings
Experiments in both simulation and hardware show that:
- near-benign prompt perturbations can redirect VLA rollouts,
- the redirection can reach attacker-specified targets,
- and the attack can succeed even when the prompt still looks aligned with the original command.

## Implications
The work highlights a serious issue in [[concepts/robot-vla]] systems: language grounding can be manipulated in a way that is not obvious from the prompt alone. This suggests that safety and robustness evaluations for VLA policies should consider **trajectory-level** behavior, not just per-step action correctness.

## Related concepts
- [[concepts/robot-vla]]
- [[concepts/adversarial-prompts]]
- [[concepts/closed-loop-control]]
- [[concepts/robot-safety]]
- [[concepts/trajectory-level-attacks]]


## Related Concepts
- [[concepts/command-preserving-redirection]]
- [[concepts/action-language-alignment]]
- [[concepts/failure-and-recovery-analysis]]
- [[concepts/physical-orchestration]]
- [[concepts/embodied-ai]]
- [[concepts/runtime-safety-filters]]
- [[concepts/long-horizon-agent-evaluation]]
- [[concepts/trajectory-level-preference-supervision]]
- [[concepts/action-space-monitoring]]
