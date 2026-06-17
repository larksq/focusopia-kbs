---
sources: [summaries/vla-redirection-attacks.md, summaries/avi-bench-omni-mllms.md, summaries/t2-grpo-caregiver-agents.md, summaries/omnigamearena-ue5-benchmark.md, summaries/actprobe-failure-detection.md, summaries/closed-loop-reading-heuristics.md, summaries/video-llm-interventions.md, summaries/echo-memory-action-worlds.md, summaries/end-using-reinforcement-learning.md, summaries/recovla-reward-compilation.md, summaries/oasis-humanoid-loco-manipulation.md, summaries/videomae-v2-accident-anticipation.md, summaries/pre-imagined-milestone-recovery.md, summaries/human-in-the-loop-behavior-cloning.md, summaries/regil-single-demo-imitation.md, summaries/probeact-failure-recovery.md, summaries/spatialworld-reasoning-benchmark.md, summaries/volo-orchestrator.md, summaries/so-101-recovery-analysis.md]
brief: Evaluates failures, detection, recovery, and disturbance resilience in embodied systems.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-09-1923
focusopia_cluster_tags:
  - focusopia/cluster/failure-and-recovery-analysis-1923
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/failure-and-recovery-analysis-1923
---

# Failure and Recovery Analysis

## Definition
Failure and recovery analysis is an evaluation approach that studies not only whether a system succeeds, but also **how it fails, how it detects failure, how it recovers, and how disturbances alter the outcome**. It is especially important in robotics, embodied AI, and safety-critical perception, where real-world execution involves instability, uncertainty, interruptions, partial task completion, and adversarial or accidental perturbations.

The core idea is that a single success rate is not enough. Two systems with the same final outcome can differ substantially in when they fail, what causes the failure, whether they detect it, whether they can recover without external intervention, and whether they remain vulnerable to misleading inputs that look benign.

## Why it matters
Traditional benchmarks often collapse behavior into binary success/failure. That can hide differences between systems that:
- fail early vs. fail late
- fail during planning vs. during execution
- recover autonomously vs. remain stuck
- degrade gracefully vs. collapse under small disturbances
- warn about an imminent failure vs. only react after damage is done
- preserve the appearance of the task while being redirected to a wrong outcome

Failure and recovery analysis gives a deeper view of [[concepts/robustness]] and helps distinguish policies that are merely capable from those that are dependable in deployment. In embodied settings, it reveals whether a system can react when the world changes mid-task, which is central to [[concepts/physical-orchestration]]. In perception systems, it also captures whether models can anticipate danger before a failure happens, as in zero-shot accident anticipation. In adversarial settings, it also measures whether a system can be subtly redirected by inputs that appear to preserve the command while changing the physical result.

## What failure and recovery analysis looks at
A useful failure analysis usually separates several layers:

### 1. Failure mode
What went wrong?
- planning error
- perception error
- control instability
- execution slip
- state misestimation
- interruption handling failure
- insufficient temporal risk estimation
- action-space drift before an unrecoverable collapse
- trajectory-level redirection from a seemingly valid instruction

### 2. Failure timing
When did the system break down?
- before action execution
- during grasping
- during transport
- at placement
- after an environmental perturbation
- shortly before an imminent accident
- after several inconsistent action chunks in a generative policy
- only after the full rollout has already been redirected to the wrong endpoint

### 3. Failure detection
Did the system recognize that it had deviated?
- explicit anomaly detection
- semantic mismatch detection
- state-based failure flags
- no detection until task completion fails
- frame-level risk signaling before collision
- action-space probes that detect impending failure from emitted actions alone
- command-preserving prompt checks that still miss trajectory redirection

### 4. Recovery behavior
Did the system notice the error, adapt, and continue?
- autonomous correction
- re-planning
- action filtering
- task restart
- milestone-based redirection
- complete derailment
- pre-impact avoidance or mitigation
- runtime intervention around a frozen or pretrained policy
- redirecting a rollout back toward the intended task after a perturbation

### 5. Recovery quality
How well did the system recover?
- minimal deviation from the intended plan
- repeated retries with eventual success
- partial repair but degraded behavior
- no recovery
- early warning that enables avoidance before failure occurs
- reduced environment interactions during downstream fine-tuning
- resistance to prompt perturbations that look benign but change the final physical outcome

## In the SO-101 benchmark
In [[summaries/so-101-recovery-analysis]], this concept is applied to vision-language-action (VLA) policies tested on the low-cost SO-101 robot platform. The paper expands evaluation beyond task success by adding:
- a structured failure taxonomy
- semantic-level failure decomposition
- execution-level failure decomposition
- recovery-aware evaluation metrics

This makes it possible to compare policies not only by success rate, but by the quality of their failure handling and their ability to recover from errors.

## In VoLo orchestration
The idea becomes even more important in [[summaries/volo-orchestrator]], where long-horizon manipulation is framed as a **physical orchestration** problem. VoLoAgent treats a VLA/WAM as an interruptible tool and uses a VLM to plan, monitor, and recover during rollout. In this setting, failure and recovery analysis is not just an evaluation lens; it becomes a way to understand whether the orchestrator can:
- detect when a plan is drifting off track
- interrupt and redirect execution mid-rollout
- use perception and state tracking to diagnose the issue
- recover from errors without restarting the whole task

VoLo also introduces **RoboVoLo**, which explicitly includes failure-mode diagnostics alongside task success. This reinforces the idea that long-horizon robotic intelligence should be measured by both outcome quality and behavior when things go wrong.

## In ProbeAct failure recovery
[[summaries/probeact-failure-recovery]] adds a complementary perspective: rather than only measuring failure and recovery, it shows how recovery can be implemented as a **training-free runtime intervention** for VLA systems.

ProbeAct combines three mechanisms:
- a lightweight hidden-state probe that predicts 3D positions of task-relevant objects from intermediate VLA features
- an object-agnostic kinematic state machine that detects grasp, transport, and placement failures using gripper and end-effector signals
- a hierarchical [[concepts/control-barrier-functions|Control Barrier Function]] filter that soft-constrains actions near repeated-failure regions

This is significant for failure and recovery analysis because it demonstrates that recovery need not come from retraining or extra demonstrations. Instead, it can be added as an online corrective layer around a pretrained policy. On [[concepts/libero-plus-benchmark|LIBERO-plus]], ProbeAct improved OpenVLA-OFT from 69.6% to 74.1%, suggesting that runtime recovery mechanisms can meaningfully improve robustness in manipulation.

## In ActProbe failure detection
[[summaries/actprobe-failure-detection]] sharpens the failure-detection side of this concept by showing that the policy’s own emitted actions can predict failure before the failure becomes visually obvious. **ActProbe** is a lightweight, pure action-space detector for generative robot policies that avoids white-box access and avoids runtime overhead from resampling or observation-side features.

Its key signals are:
- **Temporal Consistency Error (TCE):** mismatch between consecutive action chunks
- **Action Chunk Magnitude (ACM):** scale of the current action chunk

A task-conditioned LSTM-MLP converts these signals into per-step failure probabilities. The method matters for failure and recovery analysis because it moves detection earlier in the loop: instead of reacting after a visible mistake, the detector warns when action-space dynamics start to drift toward failure. Across multiple policies and benchmarks, ActProbe improved the accuracy-timeliness Pareto frontier with an average **+12.7% hypervolume** gain over internal- and external-feature baselines, and delivered a **+9.0% early-detection ROC-AUC** lead on unseen tasks. It also transferred to real-robot pick tasks and helped accelerate PPO fine-tuning with **2.9x fewer environment interactions**.

## In Back to the Familiar Future (B2FF)
[[summaries/pre-imagined-milestone-recovery]] extends failure and recovery analysis with a foresight-driven strategy for recovery in VLA policies. The method, called **Back to the Familiar Future (B2FF)**, treats recovery as a search for a **pre-imagined milestone** rather than a direct replanning problem.

B2FF works by:
- generating a bank of future visual milestones before execution, conditioned on the clean initial observation
- selecting a recovery milestone with a recoverability-aware selector when failure occurs
- enforcing the selected milestone as a fixed visual goal

This is an important conceptual shift. When a VLA policy deviates, direct replanning can destabilize the action sequence because the current state may be unfamiliar. B2FF instead maps the off-trajectory observation back toward a future state that the model already imagined in advance, making recovery more stable and more grounded in the policy's own visual foresight.

On failure-injected LIBERO, under controlled recovery timing aligned with the injected failure, B2FF improved the baseline VLA success rate from **56.3% to 74.0%**. That result shows that pre-imagined milestones can serve as a practical recovery interface without fine-tuning the low-level action generator.

## In ReCoVLA reward compilation
[[summaries/recovla-reward-compilation]] adds another important angle: recovery can be improved by using a VLM not as a direct controller, but as a **semantic reward selector** for residual-policy training.

ReCoVLA keeps a pretrained VLA frozen and uses an external [[concepts/vision-language-models|VLM]] to infer:
- the likely failure mode
- the recovery stage
- a reward mask over task-relevant components

That semantic interpretation is then used to compile structured rewards for training a residual recovery policy in simulation. The result is a failure-conditioned recovery system that is still compatible with different pretrained VLAs, and that can be deployed zero-shot from simulation to the real world.

This strengthens failure and recovery analysis in two ways:
- it shows that recovery can be learned from structured reward compilation, not only from direct replanning or runtime filtering
- it demonstrates a clear separation between high-level failure understanding and low-level corrective control

ReCoVLA reported strong gains on manipulation recovery tasks, improving average simulated success from **36.7%** for the fine-tuned $π_{0.5}$ baseline to **66.7%**, and achieving **61.7%** average success in physical zero-shot sim-to-real experiments. This makes reward compilation an important recovery mechanism alongside probing, milestone selection, and orchestration.

## In zero-shot accident anticipation
[[summaries/videomae-v2-accident-anticipation]] shows that failure and recovery analysis also applies to **safety-critical perception**, not only to robot control. The paper studies **zero-shot traffic accident anticipation**, where the model must estimate the likelihood of an imminent collision at every frame of a dashcam video without any target-domain training data.

The method uses a **VideoMAE-v2** backbone with a per-frame prediction head and a sliding-window protocol to bridge the gap between:
- coarse binary accident labels in source data, and
- dense frame-level risk estimation needed for deployment

This adds a predictive, anticipatory layer to failure analysis:
- instead of detecting failure after impact, the model estimates **imminent risk before collision**
- instead of relying on target-domain accident footage, the model must **generalize zero-shot**
- instead of outputting a clip-level label, the model produces **temporal risk traces** that can support intervention

In this sense, accident anticipation is a form of recovery-oriented evaluation for perception systems: the valuable behavior is not only recognizing that a bad event happened, but surfacing risk early enough that a downstream agent could avoid the failure altogether. The method achieved **2nd place** in the 2026 CVPR@AUTOPILOT Zero-Shot Accident Anticipation competition, underscoring the usefulness of pretrained video foundation models for early warning under domain shift.

## In VLA redirection attacks
[[summaries/vla-redirection-attacks]] extends failure analysis from accidental breakdowns to **adversarial trajectory redirection** in [[concepts/vision-language-action-models]]. The paper studies prompt-only attacks in which a user instruction remains close to the benign command, but the resulting closed-loop rollout is steered toward an attacker-specified physical outcome.

The key threat model is **command-preserving trajectory redirection**:
- the attacker chooses one prompt before the episode
- the policy and environment remain fixed
- the prompt stays close to the original instruction
- the prompt omits obvious target words and correction language
- yet the rollout can still be redirected to the wrong final state

This matters for failure and recovery analysis because it shows that a system can appear to be following the task while actually failing at the level that matters most: the final physical outcome. In closed-loop VLA control, the same prompt is reused at every replanning step, so a subtle textual perturbation can propagate through the full trajectory. The paper introduces an on-policy prompt search method that uses rollouts to discover such perturbations, and shows in simulation and on hardware that near-benign prompts can successfully redirect behavior.

This adds two important dimensions to the concept:
- **failure detection must consider semantic deception**, not just visible execution errors
- **recovery must sometimes defend against malicious redirection**, not merely repair accidental drift

## Core ideas
### 1. Failure is multi-dimensional
Failures can arise from different sources, including planning mistakes, perception issues, control errors, execution instability, missed state updates, poor failure detection, insufficient early warning, and adversarial prompt redirection. A useful analysis separates these causes instead of treating all failures as the same.

### 2. Recovery is a capability
A model may fail and still succeed later if it can detect the error and correct course. Recovery is therefore a distinct skill from initial task completion, especially in [[concepts/long-horizon-robot-manipulation]] and other multi-step embodied tasks.

### 3. Failure detection matters as much as failure occurrence
It is not enough to know that a policy eventually failed. We also need to know whether it recognized deviation early enough to correct it. Detection is a bridge between diagnosis and recovery.

### 4. Runtime intervention can improve recovery
ProbeAct shows that a pretrained VLA policy can be wrapped with probe-based state estimation, failure detection, and action filtering to recover from errors without changing model weights. ActProbe shows that action-space signals alone can provide early failure warnings, making a lightweight detector available even when observation-based monitoring is too costly. B2FF shows that a policy can also be guided back by selecting a pre-imagined milestone and treating it as a fixed visual target. ReCoVLA adds a fourth pattern: use a VLM to compile structured rewards for training a residual recovery policy. Together, these approaches make recovery an operational layer as well as an evaluative one.

### 5. Foresight can support recovery
B2FF suggests that a model's own future predictions can be repurposed as recovery anchors. This links [[concepts/future-visual-conditioning]] to failure handling and gives recovery a stronger planning prior than reactive replanning alone.

### 6. Robustness requires behavior under disturbance
A system should be evaluated in conditions where embodiment uncertainty, noisy control, and real-world variability are present. This is central to [[concepts/embodied-ai]] and [[concepts/robot-benchmarking]].

### 7. Evaluation should go beyond binary success
A single success rate can miss meaningful architectural differences. Failure and recovery metrics reveal whether a policy is brittle, adaptable, or resilient.

### 8. Diagnostics support better system design
Failure-mode analysis is not only descriptive; it helps identify which components need better perception, memory, orchestration, or control. This is especially valuable for systems that combine planners, VLMs, low-level robot tools, foresight modules, reward compilation, runtime safety filters, and action-space probes.

### 9. Early risk prediction is a kind of recovery support
In safety-critical perception, the best failure handling may happen before the failure occurs. Zero-shot accident anticipation demonstrates that frame-wise risk estimation can function as an upstream signal for avoidance, escalation, or intervention.

### 10. Semantic reward selection can improve residual recovery
ReCoVLA shows that the VLM can contribute by interpreting the failure context and compiling reward masks, rather than by directly producing actions. This makes recovery training more structured and more transferable across different VLA backbones.

### 11. Action-space monitoring can expose impending failure cheaply
ActProbe shows that temporal inconsistency and chunk magnitude in emitted actions can be enough to predict failure. This expands the monitoring toolkit for embodied systems with a low-overhead signal that complements internal-feature probes and observation-side detectors.

### 12. Apparent command fidelity can hide trajectory failure
VLA redirection attacks show that a prompt can remain close to the intended instruction while still shifting the final physical outcome. This means evaluation must inspect the full trajectory and end state, not only whether the input appears benign.

## Broader implications
Failure and recovery analysis is useful because it shifts the question from “Did the robot succeed?” to “What happened when it didn’t?” That distinction matters for deployed embodied systems, where failures are inevitable and resilience is often more important than perfect first-pass performance.

The combined evidence from SO-101, VoLo, ProbeAct, ActProbe, ReCoVLA, B2FF, VLA redirection attacks, and zero-shot accident anticipation suggests a common direction:
- benchmarks should capture failure structure, not just outcome
- orchestration systems should monitor and interrupt execution when needed
- recovery should be treated as an explicit capability
- runtime correction mechanisms can complement or substitute for retraining
- structured reward compilation can turn semantic failure understanding into trainable recovery behavior
- pre-imagined future states can serve as stable recovery goals
- early risk prediction can prevent failure before recovery is needed
- action-space probes can provide lightweight early warning when richer sensing is unavailable or too expensive
- command-preserving inputs should be stress-tested for trajectory-level redirection

## Related concepts
- [[concepts/robustness]]
- [[concepts/embodied-ai]]
- [[concepts/robot-benchmarking]]
- [[concepts/execution-instability]]
- [[concepts/physical-orchestration]]
- [[concepts/long-horizon-robot-manipulation]]
- [[concepts/vision-language-action-models]]
- [[concepts/vision-language-models]]
- [[concepts/control-barrier-functions]]
- [[concepts/runtime-intervention]]
- [[concepts/object-tracking]]
- [[concepts/future-visual-conditioning]]
- [[concepts/milestone-selection]]
- [[concepts/zero-shot-learning]]
- [[concepts/temporal-risk-estimation]]
- [[concepts/video-foundation-models]]
- [[concepts/weak-supervision]]
- [[concepts/reward compilation]]
- [[concepts/action-space-monitoring]]
- [[concepts/task-conditioned-sequence-modeling]]
- [[concepts/adversarial-prompts]]
- [[concepts/trajectory-level-attacks]]
- [[concepts/command-preserving-attacks]]
- [[summaries/so-101-recovery-analysis]]
- [[summaries/volo-orchestrator]]
- [[summaries/probeact-failure-recovery]]
- [[summaries/actprobe-failure-detection]]
- [[summaries/recovla-reward-compilation]]
- [[summaries/pre-imagined-milestone-recovery]]
- [[summaries/videomae-v2-accident-anticipation]]
- [[summaries/vla-redirection-attacks]]

## Summary
Failure and recovery analysis is a robustness-focused evaluation framework that examines error modes, failure timing, failure detection, recovery behavior, and resilience under realistic conditions. In the SO-101 study, it clarifies how VLA policies behave on a low-cost physical robot, where execution instability is common and binary success rates are insufficient. In VoLo, it extends to physical orchestration by showing that long-horizon manipulation requires continuous monitoring, interruptible control, and recovery-aware evaluation. ProbeAct adds a practical mechanism for recovery itself, demonstrating that training-free runtime intervention can improve VLA robustness through hidden-state probing, failure detection, and safe action correction. ActProbe complements this by showing that the policy’s emitted action chunks already contain predictive signal for impending failure, enabling lightweight early warning without white-box access. ReCoVLA expands the space of recovery methods by using VLM-guided reward compilation to train residual recovery policies, showing that semantic failure understanding can be translated into structured rewards for both simulated and zero-shot physical deployment. B2FF further expands the concept by showing that pre-imagined future milestones can be used as stable visual goals for recovery, improving performance without retraining the action policy. The VideoMAE-v2 accident anticipation paper broadens the idea beyond robotics by showing that early, frame-level risk estimation is itself a form of failure-aware prediction: the system learns to warn about an imminent accident before the collision happens, which supports prevention as the earliest stage of recovery. Finally, [[summaries/vla-redirection-attacks]] shows that failure analysis must also cover adversarial cases in which a prompt appears to preserve the intended command but silently redirects the closed-loop trajectory to an incorrect physical endpoint. That result strengthens the case for evaluating not just output success, but full trajectory integrity under both disturbance and deception.

See also: [[summaries/spatialworld-reasoning-benchmark]]

See also: [[summaries/regil-single-demo-imitation]]

See also: [[summaries/human-in-the-loop-behavior-cloning]]

See also: [[summaries/oasis-humanoid-loco-manipulation]]

See also: [[summaries/end-using-reinforcement-learning]]

See also: [[summaries/echo-memory-action-worlds]]

See also: [[summaries/video-llm-interventions]]

See also: [[summaries/closed-loop-reading-heuristics]]

See also: [[summaries/omnigamearena-ue5-benchmark]]

See also: [[summaries/t2-grpo-caregiver-agents]]

See also: [[summaries/avi-bench-omni-mllms]]