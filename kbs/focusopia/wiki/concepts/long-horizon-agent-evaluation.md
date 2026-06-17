---
sources: [summaries/ea-wm-manipulation-grounding.md, summaries/preference-flow-navigation.md, summaries/serf-feature-map.md, summaries/vla-redirection-attacks.md, summaries/vessel-trajectory-llm-forecasting.md, summaries/complexconstraints-rubrics.md, summaries/t2-grpo-caregiver-agents.md, summaries/omnigamearena-ue5-benchmark.md, summaries/spacevln-spatial-memory-reasoning.md, summaries/closed-loop-reading-heuristics.md, summaries/wild-streaming-video.md, summaries/memoryvla-temporal-memory.md, summaries/omega-eva.md, summaries/temporal-block-diffusion-vla.md, summaries/probeact-failure-recovery.md, summaries/spatialworld-reasoning-benchmark.md, summaries/volo-orchestrator.md, summaries/drivereward-vision-language-reward.md, summaries/vla-cpp-runtime.md, summaries/so-101-recovery-analysis.md, summaries/cosmos-3-world-models.md, summaries/beyond-vla-world-models.md, summaries/clover-value-ranking.md, summaries/adaptive-counterfactual-vla.md, summaries/ai-agents-autonomy-and-verification-source-243ac352778.md, summaries/ai-agents-autonomy-and-verification-source-22c411d3f62.md, summaries/ai-agents-autonomy-and-verification-source-1fe241c37b7.md, summaries/ai-agents-autonomy-and-verification-source-1d9300e8dde.md, summaries/ai-agents-autonomy-and-verification-source-17cd37ec05a.md, summaries/ai-agents-autonomy-and-verification-source-1140bc66da4.md, summaries/ai-agents-autonomy-and-verification-source-0bfdb4329cf.md, summaries/ai-agents-autonomy-and-verification-source-0b9b0ef355d.md, summaries/ai-agents-autonomy-and-verification-source-0a6547f07b1.md, summaries/ai-agents-autonomy-and-verification-source-06a194dbead.md]
brief: Long-horizon evaluation checks whether agents stay effective across the full trajectory.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2222
focusopia_cluster_tags:
  - focusopia/cluster/structural-memory-2222
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verification-1618
  - focusopia/cluster/verification-1951
  - focusopia/cluster/verification-1981
  - focusopia/cluster/structural-memory-2222
---

# Long-Horizon Agent Evaluation

## Concept
Long-horizon agent evaluation is the practice of assessing an AI system not only on whether it eventually finishes a task, but on whether it remains globally effective across the full trajectory. In long-running settings, agents can appear locally successful while accumulating hidden damage, drifting into brittle strategies, or failing before the terminal objective. This concept is especially important for [[concepts/ai-agents-autonomy-and-verification]], where autonomy and verification must account for persistence, decision quality, and the quality of the training and feedback signals that shape those behaviors.

The concept now extends beyond abstract planning and reward-setting to interactive multimodal, embodied, streaming, game-agent, and long-horizon forecasting settings. Recent work such as [[summaries/spatialworld-reasoning-benchmark|SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks]] shows that even strong multimodal agents struggle when they must actively explore partially observable environments, gather egocentric evidence, and complete long-horizon tasks through a text-based action interface. In that sense, long-horizon evaluation is not just about final success; it is about whether the agent can sustain useful reasoning, exploration, and control under real interaction constraints.

A related streaming-video perspective comes from [[summaries/wild-streaming-video|Harnessing Streaming Video in the Wild]]. That work argues that an ideal streaming system must support proactive interaction, long-horizon memory, and real-time processing, not just offline understanding. It adds a concrete deployment framing to long-horizon evaluation: the agent should decide when to respond, retain context across extended sessions, and keep latency low enough to remain useful while the stream is still unfolding. This broadens the evaluation target from episodic task completion to continuous, always-on competence.

The same lens applies to embodied planners and driving systems such as [[summaries/adaptive-counterfactual-vla|Adaptive Counterfactual VLA]] and [[summaries/clover-value-ranking|CLOVER]], where the important question is not only whether the final action or final trajectory looks good, but whether the full planning process preserves safety, consistency, and high-value options over time.

Recent robotics work such as [[summaries/so-101-recovery-analysis]] and [[summaries/volo-orchestrator|VoLo Orchestrator]] extends this idea into physical deployment. SO-101 shows why recovery-aware metrics matter on low-cost hardware, while VoLo shows that in real-world manipulation, timing, monitoring, interruption, and recovery must be evaluated as part of a closed loop rather than as an afterthought.

OmniGameArena adds a game-agent-specific extension to this picture. [[summaries/omnigamearena-ue5-benchmark|OmniGameArena UE5 Benchmark]] introduces twelve newly built Unreal Engine 5 games spanning solo, PvP, and cooperative play, together with a unified action interface so heterogeneous agent classes can be compared on the same footing. Its Improvement Dynamics Curve (IDC) goes beyond cold-start leaderboard scores by measuring how an agent’s performance changes across reflection rounds and how learned skills transfer to held-out variants. That makes long-horizon evaluation not only a matter of surviving longer trajectories, but also of learning, revising, and generalizing across repeated interactions.

Long-horizon evaluation also applies to forecasting systems that must reason over extended histories and long futures. [[summaries/vessel-trajectory-llm-forecasting|Vessel Trajectory LLM Forecasting]] shows that month-scale maritime prediction is not well captured by standard coordinate extrapolation alone. Instead, the paper reframes the task as joint trajectory-and-destination forecasting with reasoning-capable LLMs trained by reinforcement learning with verifiable reward (RLVR). The benchmark uses 60-day AIS histories and 30-day prediction horizons, converts trajectories into semantic text, and rewards physically valid routes, early-weighted supervision, and destination correctness via hierarchical matching and curriculum learning. This is a strong example of long-horizon evaluation beyond final error: the model must preserve route feasibility, destination correctness, and semantic consistency across the full forecast horizon, and not merely fit short-term motion.

## Core idea
A useful evaluation framework for long-horizon behavior separates several dimensions:

- **Completion**: does the agent reach the intended terminal horizon or finish the episode?
- **Optimality**: conditional on completion, does the agent perform close to the best available reference policy?
- **Trajectory quality**: are the intermediate steps stable, verifiable, and free from irreversible early mistakes?
- **Attribution clarity**: can we tell which feedback or training signals actually improved planning decisions?
- **Adaptive use of compute**: does the agent allocate reasoning or deliberation only when needed, rather than paying the cost uniformly?
- **Failure recovery**: when an error occurs, can the policy recover execution rather than collapsing into complete failure?
- **Closed-loop orchestration**: can the system monitor itself mid-rollout and interrupt or redirect tools when the world changes?
- **Interactive exploration**: can the agent actively gather missing evidence before committing, rather than relying on a single passive observation?
- **Partial-observability robustness**: can the policy remain effective when it must reason from incomplete egocentric views?
- **Streaming continuity**: can the agent sustain useful behavior across an open-ended stream rather than only within a fixed episode?
- **Proactive interaction**: can it decide when to speak, act, or stay silent on a fine-grained timeline?
- **Long-term memory**: can it preserve context across hours of interaction without losing coherence?
- **Real-time responsiveness**: can it stay within latency budgets while the world keeps moving?
- **Reflection dynamics**: can the agent improve over repeated rounds rather than only at first attempt?
- **Skill transfer**: do improvements generalize to held-out task variants rather than overfitting to repeated prompts or states?
- **Multi-agent robustness**: can the policy handle solo, competitive, and cooperative settings without collapsing in one regime?
- **Long-horizon forecasting consistency**: can a model preserve feasibility, destination correctness, and semantic coherence over extended futures, not just local extrapolation?
- **Verifiable reward alignment**: can training signals be checked against physically valid or semantically grounded outcomes instead of opaque proxies?

This split matters because an agent may complete a task but still be far from optimal, or may optimize locally in ways that prevent it from finishing at all. The source literature on long-horizon learning presents completion and optimality as distinct failure modes for policy-gradient methods, while newer work on self-reflective driving policies shows that a planner can also improve by revising its own action proposal before execution, rather than merely scoring terminal outcomes.

SpatialWorld sharpens this point for multimodal agents. It evaluates interactive spatial understanding under partial observability, requires agents to actively explore with vision-only evidence, and uses a unified text action interface. That means long-horizon evaluation must also capture whether the agent can maintain a coherent exploration policy, not just whether it can answer a spatial question or produce a plausible final state.

Wild Streaming Video sharpens the point for continuous multimodal systems. It frames streaming competence as a combination of proactive decision-making, long-horizon memory, and low-latency processing. In that setting, long-horizon evaluation should ask whether the model can stay effective while the input keeps arriving, not just whether it can summarize a finished clip or answer after the fact.

SO-101 adds another layer: even when policies are successful on average, their robustness may differ sharply in the type of failure they produce. Execution instability can dominate on low-cost hardware, and recovery capability can vary substantially across architectures. That means the right question is not just "did the agent succeed?" but also "how did it fail, and could it recover?"

VoLo adds a robotics-specific orchestration lesson: in the physical world, timing matters because the environment does not pause for reasoning. A strong evaluator must therefore score not only plan quality, but also whether the agent can monitor, interrupt, and steer heterogeneous tools mid-execution. In this framing, an orchestrator like [[summaries/volo-orchestrator|VoLo Orchestrator]] is itself a long-horizon control policy whose quality depends on the entire decision loop.

CLOVER adds an especially relevant driving-specific example: a planner can be evaluated by the quality of its **whole proposal distribution**, not just the single selected trajectory. In that setting, terminal score alone hides whether the model generated enough good alternatives, whether its scorer ranked them correctly, and whether refinement improved the candidate set or merely overfit to one narrow mode.

OmniGameArena extends this logic to UE5 game agents. Instead of treating game evaluation as a single first-attempt score, it measures both cold-start performance and **improvement dynamics** across reflection rounds. Its unified protocol is important because long-horizon evaluation should compare commercial VLMs, open-weight VLMs, and specialized game policies under the same interface assumptions. IDC also makes clear that evaluation should include whether a learned skill remains useful on held-out task variants, not just whether performance improves on the training-like instances used during reflection.

Vessel forecasting adds a maritime version of the same principle: a good long-horizon predictor must preserve semantic route structure, destination correctness, and physical validity across the whole forecast window. The RLVR framing in [[summaries/vessel-trajectory-llm-forecasting|Vessel Trajectory LLM Forecasting]] suggests that evaluation should not only score position error, but also check whether long-range outputs remain route-feasible, destination-consistent, and aligned with operational constraints. That makes it a useful bridge between autonomy, verification, and long-horizon decision quality.

## Why the distinction matters
In long-horizon problems, actions with immediate reward can create delayed harm. That means standard metrics can be misleading if they collapse all outcomes into a single score. A robust evaluation should ask:

1. **Did the agent survive to the end of the horizon?**
2. **Did it make good decisions along the way?**
3. **Did improvements in one dimension worsen the other?**
4. **Can the observed behavior be causally attributed to specific feedback or interventions?**
5. **Did the agent learn when to think, and when to act directly?**
6. **Did the model improve the whole proposal set, or only the final selected output?**
7. **When failure occurred, was there a recoverable path back to success?**
8. **Could the agent interrupt itself or re-steer tools before the environment drifted too far?**
9. **Could it explore actively enough to resolve uncertainty before acting?**
10. **Could it stay effective under partial observability and egocentric sensing?**
11. **Could it remain responsive and coherent across a continuous stream of inputs?**
12. **Could it decide when to interact proactively, rather than reacting too late or too often?**
13. **Could it preserve memory over long time spans without losing task state?**
14. **Could it improve across reflection rounds rather than only at initialization?**
15. **Did that improvement transfer to held-out variants instead of overfitting to repeated conditions?**
16. **Could it perform across solo, cooperative, and adversarial settings?**
17. **Did long-range forecasts preserve feasibility and destination correctness, not just local numerical fit?**
18. **Were verifiable rewards and curriculum signals actually improving the right long-horizon behaviors?**

The source paper on long-horizon policy gradients shows that these dimensions can be orthogonal: improving access to the horizon can reduce completion, while forcing completion through action restrictions can still leave an optimality gap. The CUDA kernel generation paper adds a second lesson: iterative self-evolution can amplify early perturbations, so naive end-to-end evaluation may conflate true feedback effects with trajectory-dependent drift. [[summaries/adaptive-counterfactual-vla|Adaptive Counterfactual VLA]] adds a third lesson: a planner may score well only when its internal reasoning is allowed to correct an unsafe plan before action generation, and evaluation should measure that self-correction explicitly.

CLOVER adds a fourth lesson from autonomous driving: a good terminal result can come from a **poorly structured candidate distribution**, while a strong candidate distribution can still be weakened by ranking errors. So evaluation should not only score the chosen trajectory; it should also inspect oracle coverage, diversity, and scorer quality across the full proposal set.

SO-101 adds a fifth lesson from real-world robotics: on low-cost hardware, robustness is not captured by success alone. A benchmark must distinguish semantic failure, execution failure, and recovery behavior to reveal whether a policy is truly deployable.

VoLo adds a sixth lesson: because physical action unfolds continuously, the evaluation should include the **timing of decisions and tool calls**. A delayed correction in simulation may be harmless, but in the real world it can be too late. That makes monitoring latency, interruption quality, and mid-rollout recovery part of the evaluation target itself.

SpatialWorld adds a seventh lesson: interactive spatial reasoning should be judged under **active partial observability**, where the agent must earn the information it needs. A policy that can answer a static spatial question may still fail when it must decide what to look at next, where to move, or which evidence to gather before committing.

Wild Streaming Video adds an eighth lesson: streaming agents must make timely response decisions while maintaining memory across very long contexts. A system that performs well on offline windows may still fail if it cannot stay proactive, low-latency, and context-consistent as the stream continues.

OmniGameArena adds a ninth lesson: repeated reflection can expose whether an agent truly improves or only benefits from a lucky first-shot prompt. The benchmark’s Improvement Dynamics Curve separates cold-start leaderboard scores from the shape of improvement itself, and its held-out variants reveal whether the learned skill is robust enough to survive distribution shift. That makes improvement dynamics and transfer the long-horizon analogs of final-score evaluation in game agents.

Vessel forecasting adds a tenth lesson: month-scale prediction must be judged by whether the model can preserve the *structure* of the journey, not merely produce plausible coordinates. A forecast can look numerically reasonable while still drifting onto an infeasible route or assigning the wrong destination. RLVR makes those failure modes explicit by tying reward to verifiable maritime constraints.

## Evidence from the source literature
The earlier source in this topic studies long-horizon cumulative-damage environments and finds two distinct failure modes for PPO-style policy gradients:

- granting horizon access alone can lower completion,
- restricting the action space can restore completion but still leave a substantial optimality gap,
- the reported gap is traced to early greedy commitment near the damage origin.

It tests this framework in two calibrated environments:

- a **49-step bricklayer career**
- a **20-season NBA power-forward career**

The paper reports that its predictions hold qualitatively across these domains, supporting the idea that long-horizon evaluation should be structured around separate completion and optimality checks.

## Evidence from feedback-to-plan attribution
The newer paper, *Towards Feedback-to-Plan Decisions for Self-Evolving LLM Agents in CUDA Kernel Generation*, extends long-horizon evaluation from outcome metrics to **causal analysis of planning**. It studies self-evolving agents that improve across generations by conditioning on feedback, but shows that the planning process itself is hard to interpret because iterative updates amplify early changes.

To address this, the authors introduce **CUDAnalyst**, a generation-level attribution layer that uses:

- **trajectory freezing** to hold a rollout structure fixed,
- **selective feedback injection** to isolate feedback components,
- coalitional-style attribution to measure feedback effects and interactions.

This matters for long-horizon evaluation because it shifts the question from "did the agent get better?" to "which signals made the agent better, under what trajectory conditions, and how stable was that effect across generations?" In other words, long-horizon assessment should include not only terminal performance but also the **causal quality of the planning process**.

## Evidence from self-reflective VLA planning
[[summaries/adaptive-counterfactual-vla|Adaptive Counterfactual VLA]] broadens the evaluation lens for long-horizon embodied agents. Instead of treating a predicted intent as final, CF-VLA inserts a self-reflective loop:

- generate **meta-actions** that summarize intent over time,
- perform **counterfactual reasoning** on those meta-actions,
- revise unsafe or suboptimal actions,
- then generate the final trajectory.

This suggests that long-horizon evaluation should not only score the final action sequence, but should also inspect whether the agent:

- reasons over temporally structured intermediate plans,
- detects when its own initial plan is unsafe,
- revises that plan before execution,
- and adapts the amount of reasoning to scenario difficulty.

CF-VLA reports that adaptive thinking is valuable: it thinks more often in difficult scenes and less often in easy ones. For evaluation, this adds a new axis beyond completion and optimality: **reflective efficiency**, or how selectively the agent spends compute on self-correction.

The CF-VLA rollout–filter–label pipeline also reinforces a broader principle for long-horizon evaluation: data should be judged by whether it produces high-value corrections in the hard cases, not simply by volume. This is analogous to evaluating self-evolving agents by attribution quality rather than raw improvement alone.

## Evidence from proposal-selection planning
CLOVER, *Closed-Loop Value Estimation & Ranking for End-to-End Autonomous Driving Planning*, contributes a complementary long-horizon lesson: trajectory evaluation should account for the **entire candidate set and ranking process**, not only the final chosen plan. CLOVER is a lightweight generator–scorer planner for NAVSIM-style benchmarks that is trained to improve proposal coverage and closed-loop ranking quality.

Its design is especially relevant to long-horizon evaluation because it explicitly addresses the training–evaluation mismatch common in planning:

- imitation learning usually follows a single logged trajectory,
- evaluation is done by rule-based planning metrics,
- but many alternative trajectories are also valid or even better.

CLOVER handles this by:

- building **evaluator-filtered pseudo-expert trajectories** to broaden proposal support,
- training a **trajectory-level scorer** on true evaluator sub-scores,
- and using **conservative self-distillation** with top-k and vector-Pareto teacher targets.

This is a concrete example of full-trajectory evaluation beyond terminal success. In CLOVER, the final score is not the only thing that matters; the model must also:

- generate diverse enough proposals,
- preserve high-quality modes in the candidate set,
- rank those modes correctly,
- and refine the proposal distribution without collapsing diversity.

CLOVER’s results support this view. Stage 1 expands proposal coverage and raises oracle upper bound, while Stage 2 improves selected quality and suppresses low-score tails. The paper also reports that the scorer-selected targets are statistically enriched under the true evaluator, which is exactly the kind of trajectory-level property that a long-horizon evaluation framework should measure.

In addition, CLOVER shows that a system can appear strong on a terminal metric while still hiding a ranking bottleneck. Its proposal-quality analysis, oracle metrics, and diversity metrics demonstrate that full-trajectory evaluation should inspect both **what the agent could have done** and **what it actually selected**.

## Evidence from interactive spatial reasoning
[[summaries/spatialworld-reasoning-benchmark|SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks]] makes the long-horizon framing especially concrete for multimodal agents. The benchmark integrates eight heterogeneous simulation backends under a shared protocol and evaluates 760 human-annotated tasks across domains such as household routines, travel, and social collaboration.

Its design highlights several evaluation requirements that are directly relevant to long-horizon agent assessment:

- **vision-only partial observability** forces agents to reason from incomplete state,
- **active evidence gathering** tests whether the agent can choose where to look next,
- **text-based action interfaces** expose the gap between perception and control,
- **human-validated initial states** and **terminal-state verifiers** improve reliability,
- **reference trajectories** let evaluators compare paths, not just endpoints.

The reported results are striking: across 15 advanced agents, the best model achieves only **17.4% TSR** and the best open-source model reaches **14.1%**, indicating that robust interactive spatial reasoning remains extremely challenging. SpatialWorld also reports a mismatch between task success and execution efficiency, along with substantial domain-specific variation.

For long-horizon evaluation, this means that passive benchmarks are insufficient. The agent must be judged on whether it can:

- explore efficiently,
- accumulate the right egocentric evidence,
- maintain consistency over many actions,
- and complete the task under realistic uncertainty.

## Evidence from streaming video in the wild
[[summaries/wild-streaming-video|Harnessing Streaming Video in the Wild]] extends the evaluation problem to continuous video streams. The paper argues that a practical streaming VLM should combine three capabilities:

- **proactive interaction** via per-second response decisions,
- **long-term memory** with up to 12-hour context retention,
- **real-time processing** with sub-second latency.

It addresses this gap with three components:

- **Streaming-Train-248K**, a streaming dataset and training objective,
- **Streaming Harness**, a plug-and-play deployment system,
- **Streaming-Eval**, a benchmark for in-the-wild streaming scenarios.

This directly strengthens the long-horizon evaluation concept in two ways. First, it makes the trajectory literally continuous: the model must remain effective as new inputs arrive, rather than after a fixed clip ends. Second, it shows that evaluation must include system-level properties such as response timing, memory retention, and deployment readiness. In other words, staying effective across the whole task trajectory now includes staying effective across the whole stream.

## Evidence from physical robotics, orchestration, and recovery analysis
[[summaries/so-101-recovery-analysis]] and [[summaries/volo-orchestrator|VoLo Orchestrator]] add direct evidence that long-horizon evaluation must include recovery-aware metrics in physical deployment, but they do so from complementary angles.

SO-101 benchmarks VLA and imitation learning policies on a low-cost robotic platform using representative manipulation tasks and unified evaluation protocols. Its main findings show that:

- stronger pretrained VLA policies generally outperform imitation learning baselines,
- performance remains highly task-dependent under low-cost deployment,
- execution instability is a dominant failure source,
- recovery ability varies substantially across architectures,
- and binary success rates are not enough to characterize robustness.

The benchmark therefore introduces:

- a structured failure taxonomy,
- semantic-level failure decomposition,
- execution-level failure decomposition,
- recovery-aware evaluation metrics.

VoLo focuses on a different but related problem: **physical orchestration for open-vocabulary long-horizon manipulation**. It proposes **VoLoAgent**, a VLM that plans, monitors, and recovers by treating a VLA/WAM as an interruptible tool alongside vision models and action primitives. The key claim is that in the physical world, timing is part of the task: decisions, actions, and tool calls must be made while the environment continues to evolve. VoLo therefore motivates evaluation criteria such as:

- whether the agent can monitor state changes during rollout,
- whether it can interrupt or redirect a tool in time,
- whether recovery happens before the world drifts too far,
- and whether the orchestration loop improves over single-policy baselines.

RoboVoLo, the benchmark introduced by VoLo, evaluates open-vocabulary long-horizon manipulation across common sense, memory/state tracking, complex references, and world knowledge, with both task-level success and failure-mode diagnostics. This reinforces the idea that long-horizon evaluation in robotics should measure **closed-loop control quality**, not just final task outcome.

## Evidence from game-agent improvement dynamics
[[summaries/omnigamearena-ue5-benchmark|OmniGameArena UE5 Benchmark]] adds a game-environment perspective that fits naturally into long-horizon evaluation. The benchmark builds twelve UE5 games with unified action interfaces and covers solo, PvP, and coop settings. Instead of judging agents only by one-shot leaderboard scores, it introduces the **Improvement Dynamics Curve** to track how performance changes across repeated reflection rounds.

This adds three important lessons:

- **first-attempt score is not enough**: a robust agent should be evaluated on whether it can improve with feedback,
- **improvement should be tested for transfer**: gains on training-like tasks must persist on held-out variants,
- **heterogeneous agents need unified protocols**: commercial VLMs, open-weight VLMs, and specialized policies should be judged under the same interface and game structure.

For long-horizon evaluation, OmniGameArena shows that the trajectory of learning can matter as much as the trajectory of action. The key question becomes not just whether the agent wins, but whether it can discover better strategies over multiple rounds and carry those strategies into new but related settings.

## Evidence from long-horizon forecasting
[[summaries/vessel-trajectory-llm-forecasting|Vessel Trajectory LLM Forecasting]] adds a forecasting-specific extension to the long-horizon concept. The paper studies month-scale vessel trajectory and destination prediction using reasoning-capable LLMs, with AIS histories converted into semantic text and RLVR used to align the model with maritime constraints.

Its key evaluation implications are:

- long-horizon prediction should preserve **route feasibility**, not just coordinate accuracy,
- destination correctness should be evaluated with **hierarchical matching** rather than a single flat label,
- reward should be **verifiable** and tied to physically meaningful outcomes,
- early trajectory segments deserve extra attention because they shape the rest of the forecast,
- and model capacity alone is not enough: the paper finds that **4B models** can outperform larger 8B and 14B variants when reward compatibility and task fit are better matched.

This is an important reminder that long-horizon evaluation applies to forecasting systems too. When the horizon is long enough, errors in semantics, feasibility, and destination logic become more important than short-horizon coordinate fit. The paper also shows that LSTM remains a strong baseline under limited fine-tuning data, while transformer-style spatio-temporal models often need larger datasets and richer structured inputs. So long-horizon evaluation should also consider the **data regime** and whether model class assumptions match the task.

## What the new evidence adds
The CUDA-kernel-generation study, CF-VLA, CLOVER, SO-101, VoLo, SpatialWorld, Wild Streaming Video, OmniGameArena, and vessel trajectory forecasting together suggest several important extensions to long-horizon evaluation:

- **Explicit planning helps only when feedback is aligned**: not all feedback improves long-horizon behavior.
- **Multi-feedback interactions matter**: effective planning can emerge from structured combinations of signals rather than from any single source.
- **Self-reflection can improve behavior before execution**: the model itself may need to critique and revise its plan, not just receive external validation.
- **Adaptive reasoning is part of long-horizon quality**: a good agent does not always think; it allocates deliberation where it is most beneficial.
- **Proposal quality is a first-class long-horizon metric**: in planning systems, generating a strong candidate set is as important as picking the final action.
- **Ranking quality can be a hidden bottleneck**: a model may have good candidates but still underperform because it chooses the wrong one.
- **Failure recovery is essential in physical systems**: success rates alone hide whether a policy can repair mistakes or simply avoid them by luck.
- **Robustness must be decomposed across failure modes**: semantic error, execution instability, and recovery behavior are distinct properties.
- **Timing is a core evaluation variable in the real world**: if the agent reacts too late, a correct plan can still fail physically.
- **Closed-loop orchestration is a capability, not just an implementation detail**: the ability to monitor and interrupt tools mid-rollout is itself part of long-horizon competence.
- **Interactive spatial exploration is a core capability**: agents must decide what evidence to gather under partial observability, not merely interpret static scenes.
- **Streaming continuity is itself a trajectory constraint**: the agent must remain coherent and useful while input, context, and action opportunities continue to evolve.
- **Proactive response timing matters**: a good streaming agent knows when to answer and when to wait.
- **Long-context retention is necessary for sustained effectiveness**: without durable memory, behavior degrades across extended sessions.
- **Repeated reflection dynamics are evaluable behavior**: if performance improves across rounds, that improvement itself should be measured.
- **Transfer after reflection matters**: a good agent should generalize improved skills to held-out variants, not just memorize the reflected tasks.
- **Interaction regime matters**: long-horizon competence should be tested in solo, competitive, and cooperative settings.
- **Long-horizon forecasting should be judged by semantic feasibility**: a trajectory that looks numerically plausible may still be operationally wrong.
- **Verifiable reward can align learning with real constraints**: especially in domains like maritime routing, the evaluation target should be physically and operationally meaningful.

Taken together, these results imply that long-horizon evaluation should examine whether an agent's improvements are both **behaviorally effective** and **causally well-grounded**.

## New evidence from agentic model training
A complementary perspective comes from the MiniMax-M2 series in [[summaries/ai-agents-autonomy-and-verification-source-0b9b0ef355d]]. That work emphasizes **agent-driven data pipelines**, **verifiable trajectories**, and an **executable workspace** with artifact-aligned reward. It also introduces **Forge**, an agent-native RL system for long trajectories, including mechanisms such as:

- **windowed-FIFO scheduling**
- **prefix-tree merging**
- inference optimizations for long-horizon execution
- decoupling between training, inference, and agent interfaces

This evidence suggests that long-horizon evaluation should also inspect the **training stack** itself. If the system cannot preserve trajectory quality across long sequences of actions, then terminal performance alone may be misleading.

## Evaluation implications
Long-horizon agent evaluation now has ten related layers:

### 1. Behavioral evaluation
Measure whether the agent:
- reaches the end state,
- avoids catastrophic early commitments,
- preserves performance over time,
- and remains robust under delayed consequences.

### 2. Verification-aware evaluation
Measure whether the agent's trajectory is:
- grounded in an executable environment,
- supported by verifiable intermediate artifacts,
- and compatible with reward signals that reflect task correctness rather than shallow proxies.

### 3. Attribution-aware evaluation
Measure whether improvements can be traced to meaningful feedback or training interventions rather than to accidental drift in a self-evolving loop. This is where [[concepts/verification]] becomes central: for long-horizon agents, trajectory verification may be as important as terminal scoring.

### 4. Reflection-aware evaluation
Measure whether the agent can recognize when its own plan is unsafe or suboptimal, revise it before execution, and do so selectively only when the scene warrants extra reasoning. This is especially relevant for embodied policies such as [[summaries/adaptive-counterfactual-vla|Adaptive Counterfactual VLA]].

### 5. Proposal-and-ranking-aware evaluation
For planning systems like [[summaries/clover-value-ranking|CLOVER]], measure whether the model improves the **whole proposal distribution**, the **oracle upper bound**, and the **ranking quality** of candidates, not just the final top-1 output.

### 6. Recovery-aware evaluation
For real-world robotics systems such as [[summaries/so-101-recovery-analysis]], measure whether the policy can recover from execution failure, whether failure modes are semantic or mechanical, and whether robustness changes across task, embodiment, and architecture.

### 7. Orchestration-aware evaluation
For physical orchestrators such as [[summaries/volo-orchestrator|VoLo Orchestrator]], measure whether the system can monitor, interrupt, and re-route heterogeneous tools under real-time constraints while preserving long-horizon task progress.

### 8. Interactive-exploration-aware evaluation
For multimodal agents such as those in [[summaries/spatialworld-reasoning-benchmark|SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks]], measure whether the agent can actively gather evidence under partial observability, maintain spatial consistency across steps, and complete tasks through exploration rather than static recognition.

### 9. Streaming-awareness evaluation
For systems like [[summaries/wild-streaming-video|Harnessing Streaming Video in the Wild]], measure whether the agent can stay proactive, retain memory over very long contexts, and deliver sub-second responses while the stream is still unfolding.

### 10. Improvement-dynamics evaluation
For game-agent benchmarks like [[summaries/omnigamearena-ue5-benchmark|OmniGameArena UE5 Benchmark]], measure whether performance improves across reflection rounds and whether the learned behavior transfers to held-out variants.

### 11. Forecasting-horizon evaluation
For long-range prediction systems like [[summaries/vessel-trajectory-llm-forecasting|Vessel Trajectory LLM Forecasting]], measure whether forecasts preserve semantic structure, destination correctness, and physical feasibility across the full horizon.

### 12. Multi-regime evaluation
Check whether the same policy remains effective across solo, cooperative, and adversarial settings rather than only one mode of interaction.

### 13. Unified-protocol evaluation
Prefer evaluation interfaces that allow heterogeneous agent classes to be compared fairly under the same action space and environment assumptions.

## Connection to autonomy
As agents become more autonomous, long-horizon evaluation must also account for self-directed behavior such as debugging, tool use, workflow adaptation, and self-modification. The MiniMax-M2.7 checkpoint in [[summaries/ai-agents-autonomy-and-verification-source-0b9b0ef355d]] is notable because it takes an early step toward self-evolution by autonomously debugging training runs and modifying its own scaffold. That makes evaluation harder: success depends not just on task completion, but on whether the agent can safely improve itself without destabilizing the system.

The CUDA-kernel-generation paper adds another autonomy-specific caution: when an agent is improving itself through feedback, evaluation must separate real learning from trajectory amplification effects. A system may look better across generations even if the causal source of that improvement is unclear.

CF-VLA adds a third autonomy-specific caution: an agent may appear competent if evaluated only on final motion, yet still miss critical opportunities for self-correction. In long-horizon autonomy, the quality of internal critique can be as important as the final plan.

CLOVER adds a fourth autonomy-specific caution for planning systems: even if the final trajectory is good, the internal proposal set and scorer may still be brittle, narrow, or overly dependent on a lucky ranking decision. Full-trajectory evaluation should therefore inspect both the generation process and the selection process.

SO-101 adds a fifth autonomy-specific caution from robotics deployment: even strong models can fail because of execution instability on cheap hardware, so autonomy must be judged under realistic embodiment constraints and recovery demands.

VoLo adds a sixth autonomy-specific caution: a physical agent can only be evaluated fairly if we account for the real-time coupling between perception, reasoning, and action. In other words, autonomy is not just about what the agent decides, but about **when** it decides and whether it can still intervene effectively after the world has moved on.

SpatialWorld adds a seventh autonomy-specific caution: interactive multimodal agents must be judged by whether they can conduct evidence-seeking behavior under partial observability. Autonomy in such settings includes not only choosing an action, but deciding what information to obtain before acting.

Wild Streaming Video adds an eighth autonomy-specific caution: streaming agents must remain proactive, low-latency, and context-consistent over long durations. An autonomous system that is correct only after the fact is not sufficient when the medium itself is live.

OmniGameArena adds a ninth autonomy-specific caution: when agents are allowed to reflect and refine their skills over multiple rounds, the evaluation should verify both the shape of improvement and its transfer to new variants. Otherwise, autonomy can look better than it is because the benchmark only measures the first attempt.

Vessel forecasting adds a tenth autonomy-specific caution: a reasoning-capable model can look strong on local trajectory fit while still failing the operational goal if its long-range route is infeasible or its destination is wrong. Verification-aligned rewards help expose this gap.

## Practical principles
A robust long-horizon evaluation framework should:

- Evaluate **task completion** separately from **solution quality**.
- Use a **reference policy** or dynamic-programming benchmark when possible.
- Inspect **early irreversible commitments** that lock in later damage.
- Test across multiple horizons, since behavior may change with horizon length.
- Prefer **verifiable trajectories** over opaque reward proxies.
- Check whether training, inference, and agent control are decoupled enough to support reliable long-run behavior.
- Attribute improvements to specific feedback components when agents are self-evolving.
- Measure whether the agent can **reflect and revise** before execution, not just after failure.
- Evaluate whether adaptive reasoning is selective and beneficial rather than constant and costly.
- For proposal-based planners, evaluate **oracle coverage, candidate diversity, and ranking quality** alongside final chosen performance.
- In physical robotics, evaluate **failure modes and recovery behavior** in addition to success rate.
- For open-vocabulary manipulation, evaluate **monitoring, interruption, and mid-rollout steering** as part of the task.
- For interactive multimodal benchmarks, evaluate **active exploration** and **partial-observability robustness** instead of relying on static scene understanding.
- For streaming systems, evaluate **proactive interaction**, **long-context memory**, and **latency** as first-class trajectory constraints.
- For reflection-based game agents, evaluate **improvement dynamics** and **transfer to held-out variants** instead of only first-attempt score.
- For forecasting systems, evaluate **semantic feasibility**, **destination correctness**, and **verifiable reward alignment** instead of coordinate error alone.
- Avoid relying on a single aggregate metric when the environment contains cumulative risk.

## Related concepts
- [[concepts/ai-agents-autonomy-and-verification]]
- [[concepts/policy-gradient-methods]]
- [[concepts/autonomy]]
- [[concepts/verification]]
- [[concepts/agent-native-rl]]
- [[concepts/verifiable-trajectories]]
- [[concepts/self-evolution]]
- [[concepts/feedback-conditioned-planning]]
- [[concepts/trajectory-attribution]]
- [[concepts/counterfactual-reasoning]]
- [[concepts/adaptive-reasoning]]
- [[concepts/action-language-alignment]]
- [[concepts/proposal-coverage]]
- [[concepts/trajectory-ranking]]
- [[concepts/closed-loop-supervision]]
- [[concepts/failure-analysis]]
- [[concepts/recovery]]
- [[concepts/embodied-ai]]
- [[concepts/robot-benchmarking]]
- [[concepts/execution-instability]]
- [[concepts/physical-orchestration]]
- [[concepts/open-vocabulary-manipulation]]
- [[concepts/interruptible-tools]]
- [[concepts/interactive-spatial-reasoning]]
- [[concepts/partial-observability]]
- [[concepts/active-exploration]]
- [[concepts/streaming-video]]
- [[concepts/proactive-interaction]]
- [[concepts/long-term-memory]]
- [[concepts/real-time-processing]]
- [[concepts/streaming-evaluation]]
- [[concepts/game-agent-evaluation]]
- [[concepts/improvement-dynamics]]
- [[concepts/skill-transfer]]
- [[concepts/unified-evaluation-protocols]]
- [[concepts/llm-reasoning]]
- [[concepts/reinforcement-learning-with-verifiable-reward]]
- [[concepts/maritime-forecasting]]

## Source connection
This concept page is grounded in [[summaries/ai-agents-autonomy-and-verification-source-06a194dbead]], which provides the concrete completion-vs-optimality analysis and the empirical examples that motivate the framework. It is extended by [[summaries/ai-agents-autonomy-and-verification-source-0b9b0ef355d]], which shows how agent-native training systems can produce verifiable long-horizon trajectories and early self-improving behavior, and by [[summaries/ai-agents-autonomy-and-verification-source-1140bc66da4]], which adds generation-level feedback-to-plan attribution for self-evolving LLM agents.

The embodied-robotics extension is informed by [[summaries/so-101-recovery-analysis]], which adds failure taxonomy and recovery-aware evaluation on the SO-101 platform, and by [[summaries/volo-orchestrator|VoLo Orchestrator]], which shows why timing-sensitive orchestration, monitoring, and interruption are central to open-vocabulary long-horizon manipulation.

The multimodal interactive extension is informed by [[summaries/spatialworld-reasoning-benchmark|SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks]], which shows that active exploration under partial observability is a first-class long-horizon evaluation problem for multimodal agents.

The streaming extension is informed by [[summaries/wild-streaming-video|Harnessing Streaming Video in the Wild]], which shows that streaming systems need proactive interaction, long-term memory, and real-time processing to remain effective across open-ended input trajectories.

The game-agent extension is informed by [[summaries/omnigamearena-ue5-benchmark|OmniGameArena UE5 Benchmark]], which shows that improvement dynamics and transfer should be evaluated alongside cold-start scores in unified UE5 game environments.

The forecasting extension is informed by [[summaries/vessel-trajectory-llm-forecasting|Vessel Trajectory LLM Forecasting]], which shows that long-horizon prediction should be judged by route feasibility, destination correctness, and verifiable reward alignment over month-scale horizons.

See also: [[summaries/ai-agents-autonomy-and-verification-source-0a6547f07b1]]

See also: [[summaries/ai-agents-autonomy-and-verification-source-0bfdb4329cf]]

See also: [[summaries/ai-agents-autonomy-and-verification-source-17cd37ec05a]]

See also: [[summaries/ai-agents-autonomy-and-verification-source-1d9300e8dde]]

See also: [[summaries/ai-agents-autonomy-and-verification-source-1fe241c37b7]]

See also: [[summaries/ai-agents-autonomy-and-verification-source-22c411d3f62]]

See also: [[summaries/ai-agents-autonomy-and-verification-source-243ac352778]]

See also: [[summaries/adaptive-counterfactual-vla|Adaptive Counterfactual VLA]]

See also: [[summaries/clover-value-ranking|CLOVER]]

## Related Documents
- [[summaries/vessel-trajectory-llm-forecasting]]
- [[summaries/omnigamearena-ue5-benchmark]]
- [[summaries/wild-streaming-video]]
- [[summaries/spatialworld-reasoning-benchmark]]
- [[summaries/volo-orchestrator]]
- [[summaries/clover-value-ranking]]
- [[summaries/so-101-recovery-analysis]]
- [[summaries/volo-orchestrator|VoLo Orchestrator]]
- [[summaries/spatialworld-reasoning-benchmark|SpatialWorld: Benchmarking Interactive Spatial Reasoning of Multimodal Agents in Real-World Tasks]]
- [[summaries/wild-streaming-video|Harnessing Streaming Video in the Wild]]
- [[summaries/omnigamearena-ue5-benchmark|OmniGameArena UE5 Benchmark]]
- [[summaries/vessel-trajectory-llm-forecasting|Vessel Trajectory LLM Forecasting]]

See also: [[summaries/beyond-vla-world-models]]

See also: [[summaries/cosmos-3-world-models]]

See also: [[summaries/vla-cpp-runtime]]

See also: [[summaries/drivereward-vision-language-reward]]

See also: [[summaries/probeact-failure-recovery]]

See also: [[summaries/temporal-block-diffusion-vla]]

See also: [[summaries/omega-eva]]

See also: [[summaries/memoryvla-temporal-memory]]

See also: [[summaries/closed-loop-reading-heuristics]]

See also: [[summaries/spacevln-spatial-memory-reasoning]]

See also: [[summaries/t2-grpo-caregiver-agents]]

See also: [[summaries/complexconstraints-rubrics]]

See also: [[summaries/vla-redirection-attacks]]

See also: [[summaries/serf-feature-map]]

See also: [[summaries/preference-flow-navigation]]

See also: [[summaries/ea-wm-manipulation-grounding]]