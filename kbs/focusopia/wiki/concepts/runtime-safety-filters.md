---
sources: [summaries/vla-redirection-attacks.md, summaries/embodisteer-joint-guidance.md, summaries/t2-grpo-caregiver-agents.md, summaries/ltlf-constraint-injection.md, summaries/actprobe-failure-detection.md, summaries/dream-rich-robot-manipulation.md, summaries/deep-koopman-control.md, summaries/attention-guided-safety-filter.md, summaries/recovla-reward-compilation.md, summaries/pre-imagined-milestone-recovery.md, summaries/human-in-the-loop-behavior-cloning.md, summaries/temporal-block-diffusion-vla.md, summaries/video2sim2real-dexterous-skills.md, summaries/probeact-failure-recovery.md]
brief: Inference-time layers that minimally intervene to keep policies safer.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1963
focusopia_cluster_tags:
  - focusopia/cluster/runtime-safety-filters-1963
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/runtime-safety-filters-1963
---

# Runtime Safety Filters

## Definition

Runtime safety filters are **online intervention layers** that monitor a policy’s proposed actions and minimally modify, constrain, or gate them to avoid unsafe, unstable, or failure-prone behavior. Unlike retraining, these filters operate **during inference** and are designed to preserve the original policy’s behavior as much as possible while improving robustness.

In robotics and autonomous systems, runtime safety filters are especially valuable because rare perturbations can cause large execution errors, and retraining is often expensive, slow, or impractical. They provide a practical middle layer between raw policy execution and full policy redesign.

## Core idea

A runtime safety filter sits between a learned policy and the physical system. It can:

- detect when execution is entering a failure mode
- estimate relevant state from runtime signals
- constrain or adjust actions before they are executed
- help the system recover without changing model weights

This makes runtime filtering a useful bridge between learned policies and control-theoretic safeguards.

## Common design pattern

A typical runtime safety filter includes:

- **State inference**: infer hidden or task-relevant state from observations or internal activations
- **Failure recognition**: detect when the policy is likely drifting into a bad regime
- **Action shaping**: minimally alter actions to stay within safe or productive regions
- **Recovery logic**: steer execution away from repeated failures and back toward task completion

These components can be implemented with geometric constraints, signal-based heuristics, learned detectors, temporal-logic monitors, or hybrid wrappers around an existing policy.

## Runtime safety filters in [[concepts/vision-language-action-models]]

Runtime safety filtering has become especially important in [[concepts/vision-language-action-models|vision-language-action (VLA) models]] because these systems often act from compact latent representations and can fail in subtle, spatially grounded ways. Several recent approaches show how policy internals and auxiliary signals can be reused at inference time to improve safety without full retraining.

### In [[summaries/probeact-failure-recovery]]

The ProbeAct paper is a concrete example of this pattern in VLA systems. Its failure-recovery loop combines three runtime ingredients:

1. **Hidden-state probing** to infer object positions from intermediate VLA features
2. **Failure detection** using gripper signals and end-effector kinematics
3. **Hierarchical Control Barrier Function (CBF) filtering** to softly constrain actions near repeated-failure locations

The key contribution is that ProbeAct provides a **training-free** safety layer: it does not require finetuning, additional demonstrations, or weight updates.

### In [[summaries/attention-guided-safety-filter]]

The Attention-Guided Safety Filter paper shows that runtime safety does not always require an external perception stack. Instead of querying a separate [[concepts/vision-language-models|VLM]] only at episode start, it exploits **attention heads inside the VLA policy itself** to localize the intended target at every step.

Its safety pipeline is:

1. identify attention heads that reliably point to the target object
2. treat the remaining scene as obstacles
3. pass target/obstacle estimates into a **Control Barrier Function (CBF)** filter
4. add a lightweight real-time object tracker so the filter can handle moving obstacles

This design is notable because it keeps the system **training-free** while extending safety to dynamic scenes. On the static SafeLIBERO benchmark it performs comparably to an oracle with privileged simulator state, and on a dynamic variant it outperforms the stale oracle by **43% on average**. This suggests that the perceptual signals needed for real-time safety are already present inside [[concepts/vision-language-action-models|VLA policies]] and can be reused without extra training.

### In [[summaries/actprobe-failure-detection]]

ActProbe extends runtime safety filtering from recovery-oriented intervention to **early failure prediction** in generative robot policies. Rather than relying on white-box internals or expensive observation-side resampling, it uses two compact signals from the policy’s emitted action chunks:

1. **Temporal Consistency Error (TCE)** between consecutive action chunks
2. **Action Chunk Magnitude (ACM)** of the current chunk

These signals are mapped to per-step failure probabilities with a **task-conditioned LSTM-MLP**. The important conceptual shift is that the action stream itself can serve as an online safety sensor: even without extra perception or internal access, the policy’s proposed actions already contain predictive signal about imminent failure.

ActProbe improves the accuracy-timeliness tradeoff of failure detection, with an average **+12.7% hypervolume gain** over internal- and external-feature baselines and a **+9.0% early-detection ROC-AUC lead** on unseen tasks. It also transfers to real-robot pick tasks and helps accelerate PPO fine-tuning with **2.9x fewer environment interactions**.

This makes ActProbe a strong example of a pure **action-space runtime safety filter**: it does not directly reshape the action, but it detects failure early enough to trigger intervention, halt execution, or hand off to recovery logic before the policy reaches an unrecoverable state.

### In [[summaries/ltlf-constraint-injection]]

The LTLf Constraint Injection paper adds a different but closely related runtime perspective: it shows how temporally extended task constraints can be compiled into **deterministic finite automata (DFAs)** and injected into autoregressive reinforcement-learning policies through a differentiable regularizer.

Although this method is primarily a training-time integration technique rather than a pure inference-time filter, it is conceptually important for runtime safety because it turns high-level requirements into a form that can be monitored step by step. The policy is guided by **Linear Temporal Logic over finite traces (LTLf)** specifications, and satisfaction signals derived from DFA progression are used as a logic-based loss during learning.

The key idea for this concept is that runtime safety can be supported not only by geometric filters or failure detectors, but also by **formal temporal monitors** that encode what the policy should eventually do or avoid doing. In practice, this connects runtime safety filters with [[concepts/temporal-logic]], [[concepts/constraint-satisfaction]], and [[concepts/agent-verification]]. The approach is architecture-agnostic and improves constraint satisfaction while keeping return competitive with reward-only baselines.

### In [[summaries/recovla-reward-compilation]]

ReCoVLA extends the runtime-safety perspective in a different way. Rather than filtering individual actions at inference time, it uses a pretrained [[concepts/vision-language-action policies|VLA]] as a frozen base and adds a failure-conditioned residual recovery module. An external [[concepts/vision-language-models|VLM]] infers the failure mode and recovery stage, then compiles a structured reward mask for training the residual policy in simulation.

This is not a classic runtime safety filter, because the corrective behavior is learned before deployment. However, it shares the same core aim: **preserve the base policy while adding targeted recovery capability without redesigning the full stack**. ReCoVLA suggests a broader safety architecture in which runtime semantics can guide either:

- immediate action filtering, as in ProbeAct and the attention-guided safety filter, or
- reward selection and recovery training, as in ReCoVLA

Together, these patterns show a spectrum of intervention: from pure inference-time filtering to failure-aware residual policies prepared using runtime semantic guidance.

## Runtime safety filters for predictive control and control theory

Runtime safety filters are not limited to VLA systems. They also appear in control-oriented robotics and autonomous driving, where they can be paired with predictive models, barrier functions, temporal monitors, and receding-horizon decision-making.

### In [[summaries/deep-koopman-control]]

The Deep Koopman Control paper proposes a **learning predictive control (LPC)** framework for autonomous-vehicle motion planning that combines **deep Koopman operators**, **actor-critic reinforcement learning**, and **safety-aware constraint handling**.

Its relevance to runtime safety filters is that it pushes safety into the controller’s online decision loop rather than treating safety as a separate post-processing step. The method:

- lifts nonlinear vehicle dynamics into an interpretable linear observable space with a **deep Koopman predictor**
- learns a **closed-loop state-feedback policy** inside each prediction interval rather than an open-loop control sequence
- represents obstacles with **convex local surrogate constraints**
- embeds **potential-field functions and their gradients** directly into the actor-critic structure

This places safety reasoning inside the online control architecture itself. Instead of only filtering actions after they are proposed, the policy is trained to respect nonconvex environmental constraints while maintaining real-time speed.

The paper’s experiments on the **HongQi-EHS3** platform show favorable results against benchmark methods such as **CBF-MPC** and **LMPCC** in terms of safety, computational efficiency, and driving comfort. Conceptually, this is an adjacent pattern to runtime safety filtering: it combines predictive control, learned dynamics, and constraint-aware intervention to make online behavior safer under uncertainty.

## Why it matters

Runtime safety filters are valuable because they:

- improve robustness without expensive retraining
- can be added to existing policies as plug-ins
- help address perturbations such as lighting changes, camera shifts, moving obstacles, and small initial-state variations
- preserve much of the baseline policy’s behavior while correcting only when needed
- support both reactive recovery and predictive constraint enforcement
- can operate even when only the policy’s emitted actions are available, as in [[summaries/actprobe-failure-detection]]
- can incorporate formal temporal requirements through mechanisms inspired by [[summaries/ltlf-constraint-injection]]

In robotics and autonomous driving, this is an important middle ground between raw policy execution and full policy redesign.

## Key variants

Runtime safety systems can differ in where the intervention happens:

- **Direct action filtering**: modify control outputs online to satisfy safety or stability constraints
- **State estimation wrappers**: infer hidden task variables needed for safer decisions
- **Failure-triggered recovery**: activate special behavior only after repeated failure signals
- **Residual recovery policies**: keep the base policy frozen and learn a corrective policy for off-nominal states
- **Semantic reward compilation**: use a VLM or similar model to identify what recovery behavior should be trained
- **Attention-guided target extraction**: reuse internal attention heads from the policy itself to identify the target and expose obstacles for filtering
- **Temporal-logic monitoring**: compile high-level requirements into automata that can be checked or regularized online, as suggested by [[summaries/ltlf-constraint-injection]]
- **Predictive-control safety embedding**: integrate barrier functions, potential fields, or surrogate constraints directly into an online controller
- **Koopman-lifted control filtering**: use learned linear dynamics in observable space to enable fast, structured safety-aware planning
- **Action-space failure probing**: detect impending failure from emitted action chunks, as in [[summaries/actprobe-failure-detection]]

The last five are especially relevant for modern VLA systems and autonomous-vehicle control because they provide structured ways to preserve behavior while avoiding wholesale finetuning.

## Related concepts

- [[concepts/control-barrier-functions]]
- [[concepts/robot-learning-robustness]]
- [[concepts/vision-language-action-models]]
- [[concepts/object-tracking]]
- [[concepts/physical-general-intelligence]]
- [[concepts/vision-language-models]]
- [[concepts/failure recovery]]
- [[concepts/reward compilation]]
- [[concepts/sim-to-real transfer]]
- [[concepts/attention-heads]]
- [[concepts/moving-obstacles]]
- [[concepts/real-time-perception]]
- [[concepts/model-predictive-control]]
- [[concepts/koopman-operators]]
- [[concepts/reinforcement-learning-for-control]]
- [[concepts/real-time-robot-control]]
- [[concepts/autonomous-driving-motion-planning]]
- [[concepts/action-space-monitoring]]
- [[concepts/failure-detection]]
- [[concepts/early-warning-systems]]
- [[concepts/ltlf]]
- [[concepts/temporal-logic]]
- [[concepts/deterministic-finite-automata]]
- [[concepts/constraint-satisfaction]]
- [[concepts/agent-verification]]
- [[concepts/neurosymbolic-ai]]

See also: [[summaries/video2sim2real-dexterous-skills]]

See also: [[summaries/temporal-block-diffusion-vla]]

See also: [[summaries/human-in-the-loop-behavior-cloning]]

See also: [[summaries/pre-imagined-milestone-recovery]]

See also: [[summaries/recovla-reward-compilation]]

See also: [[summaries/attention-guided-safety-filter]]

See also: [[summaries/actprobe-failure-detection]]

See also: [[summaries/deep-koopman-control]]

See also: [[summaries/dream-rich-robot-manipulation]]

See also: [[summaries/ltlf-constraint-injection]]

See also: [[summaries/t2-grpo-caregiver-agents]]

See also: [[summaries/embodisteer-joint-guidance]]

See also: [[summaries/vla-redirection-attacks]]