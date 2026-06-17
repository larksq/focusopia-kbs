---
sources: [summaries/iterative-visual-self-correction.md, summaries/complexconstraints-rubrics.md, summaries/omnigamearena-ue5-benchmark.md, summaries/ltlf-constraint-injection.md, summaries/closed-loop-reading-heuristics.md, summaries/video-llm-interventions.md, summaries/echo-memory-action-worlds.md, summaries/diffusion-behavior-discovery.md, summaries/recovla-reward-compilation.md, summaries/simple-loco-manipulation.md, summaries/prediction-over-reconstruction-latents.md, summaries/memoryvla-temporal-memory.md, summaries/videomae-v2-accident-anticipation.md, summaries/pre-imagined-milestone-recovery.md, summaries/diversified-experience-scaling.md, summaries/probeact-failure-recovery.md, summaries/spatialworld-reasoning-benchmark.md, summaries/volo-orchestrator.md, summaries/vla-cpp-runtime.md, summaries/so-101-recovery-analysis.md]
brief: Evaluation that measures how systems detect, correct, and recover from failures.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-09-1928
focusopia_cluster_tags:
  - focusopia/cluster/recovery-aware-evaluation-1928
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/recovery-aware-evaluation-1928
---

# Recovery-Aware Evaluation

Recovery-aware evaluation is a testing approach that measures not only whether a system completes a task, but also how it behaves after failures occur, how quickly it recovers, and how robust it remains under disruption. It is especially important in [[concepts/robustness]], [[concepts/failure-analysis]], [[concepts/embodied-ai]], and [[concepts/interactive-evaluation]] settings where binary success rates hide important behavioral differences.

## Core idea

Traditional evaluation often collapses performance into pass/fail outcomes. Recovery-aware evaluation adds a second dimension: what happens when execution goes wrong. A strong system should not only succeed when conditions are favorable, but also self-correct, continue toward the goal, or degrade gracefully instead of collapsing entirely.

This becomes even more critical in [[concepts/physical-orchestration]], where the system must decide while the world keeps moving. In that setting, recovery is not a rare exception; it is part of the control loop.

For [[concepts/vision-language-action-models]], recovery-aware evaluation captures whether a policy can recognize that it has drifted off a useful trajectory and return to a workable state without retraining. Recent work such as [[summaries/probeact-failure-recovery]] makes this concrete by detecting grasp and placement failures at runtime, tracking relevant objects from hidden-state features, and applying corrective control without modifying the base policy. [[summaries/pre-imagined-milestone-recovery]] adds another important example: recovery can be evaluated as the ability to map a failed state back to a *pre-imagined familiar future* by selecting a milestone from a bank of future visual states generated before execution.

The same idea now extends beyond robot control into **video and multimodal task guidance**. [[summaries/video-llm-interventions]] shows that video LLMs should not only understand instructional media, but also intervene proactively the moment a mistake becomes apparent. Its benchmark, Ego-MC-Bench, evaluates reactive step-by-step guidance in realistic cooking scenarios, and its synthetic dataset, Ego-CoMist, demonstrates that models can be trained to recognize and correct errors midstream. This broadens recovery-aware evaluation from robotics policy recovery to **instruction-following assistants that must correct users in real time**.

## Why it matters

In real-world robotics, multimodal agents, and other embodied systems, failures are common and often arise from:

- execution instability
- embodiment uncertainty
- imperfect perception or action timing
- task-specific brittleness
- changing object state or scene context
- incorrect references in long-horizon tasks
- partial observability during active exploration
- perturbations such as lighting changes, camera viewpoint shifts, or small initial-state variations
- delayed or missing interventions in streaming instructional settings

A system that succeeds sometimes but cannot recover from small errors may be less useful than one with slightly lower raw success but stronger recovery behavior. Recovery-aware evaluation helps distinguish these cases.

It is also important for judging whether runtime correction mechanisms are actually useful. For example, ProbeAct-style intervention loops combine hidden-state probing, failure detection, and [[concepts/control-barrier-functions|Control Barrier Function]] filtering to correct actions while preserving baseline behavior. B2FF-style recovery methods extend this idea in a different direction: rather than only correcting the current action, they condition recovery on a selected future milestone that was precomputed from the clean initial observation. Evaluating such systems only by final success would miss the central contribution: improved resilience after failure and improved ability to re-enter a familiar state space.

The same applies to video LLMs used as task assistants. In Ego-MC-Bench, the key question is not just whether the model can describe a cooking video, but whether it can notice a user mistake early enough to intervene. Ego-CoMist then suggests that recovery quality can be improved by training on examples of *mistakes plus timely corrections*, which makes temporal intervention a first-class evaluation target.

## What it measures

Recovery-aware evaluation typically looks at:

- **Failure occurrence** — where and how the policy breaks down
- **Failure type** — semantic vs. execution-level errors
- **Recovery ability** — whether the system can correct mistakes and continue
- **Robustness under perturbation** — how performance changes after disruption
- **Post-failure trajectory** — whether the policy spirals, stalls, or recovers
- **Monitoring quality** — whether the system notices failure early enough to intervene
- **Recovery latency** — how quickly it returns to a useful trajectory
- **Intervention effectiveness** — whether runtime filters, selectors, or controllers actually improve the post-failure path
- **Milestone recoverability** — whether the system can choose a future target that is still reachable from the failure state
- **Goal-future consistency** — whether the selected recovery target remains aligned with the original task intent
- **Streaming intervention timing** — whether a video LLM or assistant can correct an error as soon as it becomes visible
- **Counterfactual correction quality** — whether synthetic or augmented training data improves intervention behavior

These measures are especially useful for [[concepts/long-horizon-robot-manipulation]] and other tasks where a single mistake can cascade across a long sequence of actions.

For VLA systems, recovery-aware metrics can also capture whether hidden-state probes or state estimators recover the scene correctly after a failed grasp, whether repeated-failure regions are avoided, and whether corrective control preserves the policy’s useful behavior instead of overconstraining it. In milestone-based recovery, the evaluation may also ask whether the policy can reliably return to one of several pre-imagined future states, rather than simply completing the task eventually.

For video LLMs, recovery-aware metrics can ask whether the model can detect a cooking mistake before it becomes irreversible, whether its intervention arrives at the right moment, and whether fine-tuning on mistake-oriented data improves the quality of those corrections. This makes temporal precision part of the evaluation, not just a byproduct of model quality.

## In physical orchestration

The paper [[summaries/volo-orchestrator]] extends this idea into open-vocabulary long-horizon manipulation through the concept of [[concepts/physical-orchestration]]. VoLo argues that timing matters in the physical world because robots cannot pause execution while a model reasons. Its orchestrator, VoLoAgent, treats a VLA/WAM as an interruptible tool and uses a VLM to plan, monitor, and recover mid-rollout.

This adds an important dimension to recovery-aware evaluation:

- not just whether a robot fails
- but whether the orchestrator can detect the failure in time
- whether it can interrupt and redirect execution
- whether it can recover while the task is still unfolding

VoLo’s benchmark, RoboVoLo, is designed around this broader view by including task-level success together with failure-mode diagnostics across common sense, memory/state tracking, complex references, and world knowledge.

## In SpatialWorld

[[summaries/spatialworld-reasoning-benchmark]] shows how recovery-aware evaluation also applies to **interactive spatial reasoning** in multimodal agents. SpatialWorld evaluates agents in real-world task simulators under vision-only partial observability, where agents must actively gather evidence and act through a unified text-based interface.

The benchmark is important for recovery-aware evaluation because it does not only ask whether the agent can solve a spatial task, but whether it can:

- explore effectively after incomplete or misleading initial observations
- recover from poor early decisions
- maintain progress over long-horizon interactions
- adapt when the environment state is only partially known

SpatialWorld also reports a clear mismatch between **task success** and **execution efficiency**, showing why recovery-aware metrics matter: two agents may both fail often, but one may recover more often, plan better after setbacks, or waste fewer steps while trying to repair a broken trajectory.

Its results across 15 advanced agents show that even strong multimodal models still struggle with active exploration and long-horizon planning, with GPT-5 reaching only 17.4% average task success rate and the best open-source model, Qwen-3.5, reaching 14.1%. That gap reinforces the need for evaluation frameworks that capture not just final success but the quality of recovery behavior along the way.

## In the SO-101 benchmark

The document [[summaries/so-101-recovery-analysis]] applies recovery-aware evaluation to VLA and imitation learning policies on the low-cost SO-101 robot. It extends conventional success-rate reporting with:

- a structured failure taxonomy
- semantic- and execution-level failure decomposition
- recovery-aware metrics

The key finding is that execution instability is the dominant failure source, and recovery capability varies substantially across architectures. This makes recovery-aware evaluation essential for comparing real-world embodied policies fairly.

## In ProbeAct

[[summaries/probeact-failure-recovery]] provides a useful example of recovery-aware evaluation in action. ProbeAct is a training-free runtime intervention for VLA policies that:

- probes hidden states to estimate object positions
- tracks multiple objects with Hungarian matching
- detects grasp, transport, and placement failures using kinematic and gripper signals
- applies hierarchical CBF correction to steer away from repeated failure locations

Its reported improvement on LIBERO-plus, from 69.6% to 74.1% for OpenVLA-OFT, suggests that recovery-aware evaluation should reward not only raw policy quality but also the strength of the recovery layer wrapped around the policy. In other words, the right metric is often not just "did the policy succeed?" but "did the system fail gracefully and recover effectively when it did not?"

## In pre-imagined milestone recovery

[[summaries/pre-imagined-milestone-recovery]] expands recovery-aware evaluation beyond reactive correction by showing that recovery can be designed around **future visual milestones**. Its B2FF framework precomputes a bank of familiar future states from the clean initial observation, then selects a recovery milestone when failure occurs and uses that milestone as a fixed visual goal.

This is important for evaluation because it changes what counts as successful recovery:

- the system is not merely avoiding failure
- it is re-entering a familiar trajectory class
- the recovery path is judged by whether it reaches a selected milestone that remains reachable from the failure state
- success depends on both the quality of the milestone bank and the selector’s ability to choose a recoverable target

On failure-injected LIBERO, B2FF improves average success from 56.3% to 74.0% under controlled recovery timing. That result suggests that recovery-aware evaluation should include metrics for whether a system can *select and commit to a good recovery future*, not just whether it can patch the current action stream.

## In video LLM interventions

[[summaries/video-llm-interventions]] extends recovery-aware evaluation into instructional video understanding and task guidance. The paper introduces Ego-MC-Bench, a benchmark for evaluating whether video LLMs can provide **reactive, step-by-step corrections** in realistic cooking tasks as mistakes occur. It also introduces Ego-CoMist, a counterfactual synthetic dataset built from non-interactive cooking videos to create supervised examples of proactive intervention.

This matters for recovery-aware evaluation because it adds three new dimensions:

1. **Mistake detection in streaming settings** — the model must recognize when the user has gone wrong while the task is still underway.
2. **Timely intervention** — the correction must occur as soon as the error becomes apparent, not after the task is already lost.
3. **Training-data adequacy** — recovery quality may depend heavily on whether the model has seen examples of errors paired with corrections.

The paper reports that Ego-MC-Bench is highly challenging for state-of-the-art video LLMs, and that fine-tuning on Ego-CoMist improves performance, especially for smaller and more efficient models. In the language of recovery-aware evaluation, this shows that **intervention timing and correction quality are measurable capabilities**, not just emergent behavior.

## Related concepts

- [[concepts/failure-analysis]]
- [[concepts/robustness]]
- [[concepts/execution-instability]]
- [[concepts/embodied-ai]]
- [[concepts/robot-benchmarking]]
- [[concepts/physical-orchestration]]
- [[concepts/long-horizon-robot-manipulation]]
- [[concepts/interactive-evaluation]]
- [[concepts/active-exploration]]
- [[concepts/spatial-reasoning]]
- [[concepts/vision-language-action-models]]
- [[concepts/control-barrier-functions]]
- [[concepts/future-visual-conditioning]]
- [[concepts/milestone-selection]]
- [[concepts/video-llm-task-guidance]]
- [[concepts/reactive-intervention]]
- [[concepts/counterfactual-synthetic-data]]
- [[concepts/edge-ai]]
- [[summaries/so-101-recovery-analysis]]
- [[summaries/volo-orchestrator]]
- [[summaries/spatialworld-reasoning-benchmark]]
- [[summaries/probeact-failure-recovery]]
- [[summaries/pre-imagined-milestone-recovery]]
- [[summaries/video-llm-interventions]]

## Practical takeaway

Recovery-aware evaluation helps reveal whether an AI system is merely successful on average or genuinely resilient in the face of real-world errors. In robotics, multimodal agents, and video-based task guidance, the ability to detect mistakes, intervene at the right time, and recover during execution is often as important as initial task success.

See also: [[summaries/vla-cpp-runtime]]

See also: [[summaries/diversified-experience-scaling]]

See also: [[summaries/videomae-v2-accident-anticipation]]

See also: [[summaries/memoryvla-temporal-memory]]

See also: [[summaries/prediction-over-reconstruction-latents]]

See also: [[summaries/simple-loco-manipulation]]

See also: [[summaries/recovla-reward-compilation]]

See also: [[summaries/diffusion-behavior-discovery]]

See also: [[summaries/echo-memory-action-worlds]]

See also: [[summaries/closed-loop-reading-heuristics]]

See also: [[summaries/ltlf-constraint-injection]]

See also: [[summaries/omnigamearena-ue5-benchmark]]

See also: [[summaries/complexconstraints-rubrics]]

See also: [[summaries/iterative-visual-self-correction]]