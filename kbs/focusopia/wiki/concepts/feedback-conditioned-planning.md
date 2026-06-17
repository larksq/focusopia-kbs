---
sources: [summaries/ea-wm-manipulation-grounding.md, summaries/iterative-visual-self-correction.md, summaries/foresight-navigation-clue-reasoning.md, summaries/2604-12229-hintmr-eliciting-stronger-mathematical-reasoning-in-small-language-models.md, summaries/counterfactual-trajectory-flows.md, summaries/closed-loop-reading-heuristics.md, summaries/deep-koopman-control.md, summaries/diffusion-behavior-discovery.md, summaries/recovla-reward-compilation.md, summaries/memoryvla-temporal-memory.md, summaries/pre-imagined-milestone-recovery.md, summaries/omega-eva.md, summaries/human-in-the-loop-behavior-cloning.md, summaries/diversified-experience-scaling.md, summaries/probeact-failure-recovery.md, summaries/spatialworld-reasoning-benchmark.md, summaries/volo-orchestrator.md, summaries/drivereward-vision-language-reward.md, summaries/vla-cpp-runtime.md, summaries/so-101-recovery-analysis.md, summaries/cosmos-3-world-models.md, summaries/beyond-vla-world-models.md, summaries/clover-value-ranking.md, summaries/adaptive-counterfactual-vla.md, summaries/ai-agents-autonomy-and-verification-source-1fe241c37b7.md, summaries/ai-agents-autonomy-and-verification-source-1d9300e8dde.md, summaries/ai-agents-autonomy-and-verification-source-1140bc66da4.md]
brief: Planning that revises actions using critique, memory, imagination, and verification.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2247
focusopia_cluster_tags:
  - focusopia/cluster/verification-2247
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verification-1618
  - focusopia/cluster/verification-1951
  - focusopia/cluster/verification-1981
  - focusopia/cluster/verification-2216
  - focusopia/cluster/verification-2247
---

# Feedback-Conditioned Planning

Feedback-conditioned planning is an approach in [[concepts/ai-agents]] where an agent shapes its next plan using signals from prior attempts, evaluations, execution traces, self-critique, imagined outcomes, learned preferences, memory retrieval, or ongoing world-state observations. Rather than planning once and executing blindly, the system revises its strategy based on what worked, what failed, what is likely to happen next, and what should change.

This concept is especially important in iterative and self-evolving systems, where plans are updated across multiple generations and feedback can accumulate into stronger behavior—or distort behavior if the signals are misaligned.

In embodied and multimodal systems, feedback-conditioned planning can also use *imagined futures* and *retrieved memories* as control targets. A recent example is [[summaries/pre-imagined-milestone-recovery]], which proposes pre-imagined milestone selection for VLA recovery: the model generates a bank of familiar future visual states before execution, then selects one of those milestones during failure recovery and treats it as a fixed visual goal. Another is [[summaries/memoryvla-temporal-memory]], which extends VLA planning with both a perceptual-cognitive memory bank and a world model that imagines future states, turning temporal control into a joint memory-and-imagination problem. A further example is [[summaries/counterfactual-trajectory-flows]], which shows how offline trajectory refinement can be driven by local preference pairs retrieved from nearby higher-feedback trajectories in latent space. The new navigation paper [[summaries/foresight-navigation-clue-reasoning]] extends the same theme to open-world mapless navigation by iteratively proposing plans and critiquing them against instruction relevance and visual context. The new spatial grounding paper [[summaries/iterative-visual-self-correction]] adds another important instance: a VLM predicts a bounding box, observes that prediction rendered on the image, and iteratively refines it through visual feedback, showing that self-correction itself can be trained as a closed-loop planning problem. The new manipulation paper [[summaries/ea-wm-manipulation-grounding]] brings the same principle into long-horizon robot manipulation by combining frozen visual-feature world models with task-specification-grounded event verification.

## Core idea

In feedback-conditioned planning, feedback is not just a post-hoc evaluation layer. It directly influences the next planning step. The plan becomes a function of:

- the current task state
- prior feedback signals
- the trajectory the agent has already taken
- the agent's own intermediate reasoning or critique
- learned value or ranking signals that reshape future proposal generation
- imagined consequences of the agent's own proposed action
- retrieved historical context from memory
- pre-imagined future targets that can be selected during recovery
- nearby higher-feedback examples retrieved from offline data and used as weak supervision
- instruction-relevant visual clues discovered during iterative navigation reasoning
- rendered visual feedback on the agent's own prediction, as in [[summaries/iterative-visual-self-correction]]
- task-relevant event states decoded from imagined futures, as in [[summaries/ea-wm-manipulation-grounding]]

This creates a closed loop between acting, observing, remembering, imagining, retrieving, verifying, and replanning, which is a central theme in [[concepts/autonomy]] and [[concepts/feedback-loops]].

A useful distinction is between:

- **external feedback-conditioned planning**: replanning after an external verifier, simulator, reward model, evaluator, or human critique
- **internal feedback-conditioned planning**: the model evaluates and revises its own proposed action before execution
- **memory-conditioned planning**: the model retrieves relevant past interactions or episodic context before deciding what to do next
- **future-conditioned recovery planning**: the model chooses among imagined future milestones and uses the chosen one as a recovery target, as in [[summaries/pre-imagined-milestone-recovery]]
- **offline feedback-conditioned refinement**: the model learns refinement directions from logged trajectories by comparing a candidate against nearby better trajectories, as in [[summaries/counterfactual-trajectory-flows]]
- **clue-conditioned planning**: the model iteratively discovers which environmental cues matter for the instruction, then refines motion proposals based on those cues, as in [[summaries/foresight-navigation-clue-reasoning]]
- **visual self-correction**: the model inspects a rendering of its own prediction and updates that prediction through closed-loop visual feedback, as in [[summaries/iterative-visual-self-correction]]
- **event-conditioned manipulation planning**: the model verifies imagined futures against task-relevant events such as contact, placement, or object state changes, as in [[summaries/ea-wm-manipulation-grounding]]

The second, third, fourth, fifth, sixth, seventh, and eighth patterns become especially important in embodied systems such as [[concepts/vision-language-action-models]], where the model's own action proposal can become an object of reflection, its own memory can become an object of retrieval, and its own imagined future can become a recovery or verification interface.

## Why it matters

Feedback-conditioning can improve agent performance, but it also introduces attribution challenges. In iterative systems, early feedback can have outsized effects because later plans depend on earlier trajectory choices. This means simple before/after comparisons often fail to reveal which signal actually caused an improvement.

The linked source document, [[summaries/ai-agents-autonomy-and-verification-source-1140bc66da4]], shows this clearly in CUDA kernel generation: planning helps only when feedback is aligned, and the interaction among multiple feedback sources matters more than any single signal in isolation.

The new document [[summaries/adaptive-counterfactual-vla]] extends this idea into autonomous driving. There, the planner does not merely react to external feedback after failure. Instead, it performs **counterfactual self-critique** on its own predicted meta-actions before generating the final trajectory. This shifts feedback-conditioned planning from a repair mechanism into an online self-reflection mechanism.

The newer CLOVER paper, [[summaries/clover-value-ranking]], shows a complementary form of feedback-conditioned planning in autonomous driving: rather than optimizing only against imitation targets, the planner uses evaluator-provided planning metrics to train a trajectory scorer and then conservatively refines the proposal generator with teacher-selected high-value targets. In other words, feedback is used not only to judge a final plan but to reshape the proposal distribution itself.

The VoLo paper, [[summaries/volo-orchestrator]], adds an embodied robotics perspective: the system treats a VLA/WAM as an interruptible tool and lets a VLM orchestrate planning, monitoring, and recovery while time continues to pass. This makes feedback-conditioning a matter of **physical orchestration**—deciding when to intervene, when to monitor, and when to recover mid-rollout, not just how to rewrite a symbolic plan.

The diversified-experience scaling paper, [[summaries/diversified-experience-scaling]], broadens the same theme for robot VLA training. Its SyVLA model argues that real-world deployment fails when high-level reasoning and low-level control are too entangled, and proposes **Intention Decoupling** plus a **similar-sample guided RL pipeline** to stabilize policy updates and reduce distribution shift. This adds a training-time perspective: feedback-conditioned planning is not only about replanning at inference time, but also about shaping the learning process so future plans become more robust.

The new Omega EVA paper, [[summaries/omega-eva]], extends the concept in a different direction. Its ω-EVA system introduces an **Envision--Verify--Act** loop with a latent interactive world model: the policy proposes an action, the proposal is fed back through action-conditioned latent dynamics, and a tri-branch refiner jointly reasons over the current state, the proposal-conditioned future, and the proposed action. This is an especially clear instance of internal feedback-conditioned planning because the model verifies the imagined consequence of its own proposal before committing, while staying entirely in latent feature space at inference time.

Finally, [[summaries/pre-imagined-milestone-recovery]] adds a recovery-oriented variant: a VLA policy precomputes a bank of future visual milestones, then at failure time selects a recoverability-aware milestone and uses it as a fixed visual goal. This suggests that feedback-conditioned planning can include *recovery by future selection*, where the feedback signal is not just "what went wrong" but "which familiar future should we return to?".

The newer source [[summaries/memoryvla-temporal-memory]] adds a more explicitly temporal formulation: MemoryVLA++ gives a VLA both a **Perceptual-Cognitive Memory Bank** for retrieving relevant historical context and a **world model** for imagining future states in a denoising latent space. That makes feedback-conditioned planning broader than failure recovery or critique alone: the next plan can be conditioned on both *what the agent remembers* and *what it expects to happen next*.

The newer source [[summaries/counterfactual-trajectory-flows]] extends the same logic to offline reinforcement learning. Its counterfactual transport flows method refines a low-feedback trajectory by retrieving nearby higher-feedback trajectories in latent trajectory space, turning those local comparisons into weak supervision for conservative improvement. This is important because it shows that feedback-conditioned planning does not require online interaction: a plan can also be improved offline by transporting it toward better logged behavior while staying close to the original trajectory.

The new navigation source [[summaries/foresight-navigation-clue-reasoning]] adds a different but highly relevant embodied setting. Foresight targets open-world, mapless navigation from sparse language instructions by alternating between proposed image-space motion plans and critiques grounded in the language goal and visual context. Its key insight is that pretrained VLMs can discover novel instruction-relevant cues—such as ramps, signs, or detours—but need adaptation so they focus on which clues matter and how those clues should influence planning. That makes clue discovery and plan revision part of the same control loop, rather than separate perception and planning stages.

The new spatial grounding paper [[summaries/iterative-visual-self-correction]] provides an especially direct instance of feedback-conditioned planning in multimodal reasoning. It shows that naïvely asking a VLM to iterate over rendered visualizations of its own predictions can fail badly, but a closed-loop training recipe can recover and surpass the single-shot baseline. The paper’s Iterative Visual Thinking method first trains on synthetic correction traces generated from the model’s own realistic errors, then stabilizes multi-step refinement with GRPO and an IoU reward. This is important because it demonstrates that self-correction is not a free consequence of chaining more thoughts; the model must be trained to use its own visual output as feedback.

The new manipulation source [[summaries/ea-wm-manipulation-grounding]] shows the same logic in long-horizon robot manipulation. EA-WM argues that pretrained-feature world models are useful substrates for robot imagination, but visual or latent prediction alone is not enough to decide whether an imagined future actually satisfies task-relevant events. Its verifier decodes candidate futures into structured event states and scores them using task progress, semantic consistency, physical feasibility, and uncertainty. In practice, that means feedback-conditioned planning can be grounded not only in rewards or critiques, but in predicate-level manipulation events such as object motion, drawer contact changes, and placement satisfaction.

## Counterfactual feedback-conditioned planning

A particularly strong form of feedback-conditioned planning is **counterfactual planning**, where the agent asks what would happen if it followed its current plan and then revises that plan accordingly.

In [[summaries/adaptive-counterfactual-vla]], the CF-VLA model uses this pattern as follows:

1. predict **time-segmented meta-actions** that summarize intended driving behavior
2. generate counterfactual reasoning conditioned on the scene and those meta-actions
3. diagnose whether the predicted plan is unsafe or suboptimal
4. update the meta-actions before decoding the final trajectory

This produces a self-reflective loop of the form:

**meta-actions → counterfactual reasoning → updated meta-actions → trajectory**

This is a clear instance of feedback-conditioned planning because the plan is not only revised by feedback, but by feedback about the agent's own prospective behavior.

Omega EVA expresses a related but more latent-space-oriented loop:

**proposal action → latent consequence verification → refined final action**

Its key contribution is that consequence reasoning happens in latent feature space, so the system can inspect the likely outcome of its own proposal without generating future video. That makes feedback-conditioning efficient enough to be used as an active module in the action pipeline rather than as a separate simulator.

VoLo expresses a related but more operational loop for robotics:

**instruction + scene → plan → execution → monitoring → interruption/recovery → revised control**

Here, the feedback signal is not only textual critique or evaluator scores. It is also real-time perception and execution status, which must be integrated while the physical world keeps moving. That makes timing itself part of the feedback loop.

CLOVER represents a different but related closed loop:

**candidate proposals → evaluator scores → learned ranking/value estimation → refined proposal distribution**

Here, the feedback is not a natural-language critique or a counterfactual narrative. Instead, it is a rule-based planner evaluator that supplies structured sub-scores such as collision avoidance, drivable-area compliance, progress, and comfort. The key point is the same: the agent uses feedback to reshape future planning behavior rather than merely scoring the current output.

SyVLA adds another important variant:

**diverse experiences → decoupled intention features + similar-sample guided RL → more robust VLA policy**

Rather than only conditioning a single plan on feedback at runtime, SyVLA conditions learning on diversified experience so the policy itself becomes more stable under real-world shift. That makes diversified experience a training substrate for better future feedback-conditioned planning.

Pre-imagined milestone recovery adds a complementary recovery loop:

**clean initial observation → pre-imagined milestone bank → failure observation → recoverability-aware milestone selection → fixed visual goal → recovered execution**

This shows that feedback-conditioned planning can work by selecting among already imagined futures, not just by updating a plan token-by-token.

MemoryVLA++ adds a temporal-memory loop that is even broader:

**current observation → perceptual-cognitive tokens → memory retrieval → historical context consolidation → future-state imagination → temporally aware action sequence**

That loop shows that feedback-conditioned planning can be based on retrieval from a memory bank, not only on evaluator feedback or imagined rollout verification.

Counterfactual transport flows adds a final offline variant:

**candidate trajectory → retrieve nearby higher-feedback trajectories → local preference pairs → conservative refinement → transported trajectory**

Here, the feedback loop is built from offline data rather than live interaction. The key property is that the refinement is *source-conditioned*: the candidate trajectory is transported only as far as nearby evidence supports, which keeps the improvement conservative and interpretable.

Foresight's intermediate object is different again: a tentative image-space motion proposal. The model critiques this proposal against the current scene and instruction, then uses the critique to produce the next plan. That makes the proposal itself a clue-finding instrument for discovering relevant visual signals.

Iterative Visual Thinking uses yet another intermediate object: the rendered prediction itself. By showing the model its own box overlaid on the image, the system turns the output into an inspectable control object and teaches the model to use that object as evidence for the next refinement step.

EA-WM contributes a manipulation-specific counterfactual loop as well:

**candidate futures in pretrained feature space → decoded event states → verifier scores → action gating and plan selection**

This makes counterfactual planning depend on whether a future satisfies task-specific events, not just whether it looks plausible in latent or pixel space.

## Key properties

- **Adaptive replanning**: the agent revises its plan using observed feedback.
- **Trajectory dependence**: earlier decisions affect later planning options.
- **Multi-signal interaction**: different feedback components can combine nonlinearly.
- **Potential transferability**: stronger model plans may partially transfer to weaker models.
- **Evaluation complexity**: standard ablations may not isolate true causal effects.
- **Self-reflective correction**: the agent can critique its own proposed action before execution.
- **Counterfactual sensitivity**: the agent evaluates hypothetical consequences of its own plan.
- **Selective thinking**: the agent may only invoke deeper reasoning in difficult scenarios.
- **Proposal-shaping feedback**: evaluator signals can enlarge or sharpen the candidate set itself, not just rerank it.
- **Conservative refinement**: updates can be constrained so feedback improves quality without collapsing diversity.
- **Interruptible tool orchestration**: a higher-level controller can pause, redirect, or recover a lower-level policy mid-execution.
- **Timing-aware intervention**: the planner must decide not just what to do, but when to intervene in a live environment.
- **Intent decoupling**: control-relevant features can be separated from reasoning-heavy context.
- **Distribution-shift stabilization**: training can be designed to reduce policy instability under diverse experience.
- **Latent consequence verification**: imagined futures can be checked without expensive video generation.
- **Action-feedback world models**: world models can function as active modules that evaluate the agent's own proposal.
- **Pre-imagined recovery targets**: a bank of future states can be selected during recovery to steer execution back to a familiar trajectory.
- **Memory retrieval for planning**: historical context can be queried and consolidated to support the next decision.
- **Redundancy-aware consolidation**: memory systems can suppress repeated details while preserving useful semantics.
- **Temporal awareness**: planning can be conditioned on both past interactions and imagined future states.
- **Offline conservative refinement**: logged trajectories can be improved by transporting them toward nearby higher-feedback behavior without leaving the support of data.
- **Clue discovery before and during motion**: tentative movement can reveal which environmental cues are relevant to the instruction.
- **Visual-context critique**: the model can inspect ramps, signs, and detours as planning-relevant evidence.
- **Open-set navigation adaptation**: the system can handle novel cues instead of relying only on fixed navigation factor categories.
- **Rendered-self-feedback**: the agent can use a visualization of its own prediction as an input for correction.
- **Closed-loop grounding improvement**: spatial accuracy can improve when the model is trained to iteratively observe its own output.
- **Event-aware manipulation verification**: imagined futures can be checked against task-specific predicates such as contact, movement, and placement.
- **Physical feasibility scoring**: the planner can reject futures that are semantically plausible but physically unlikely or unstable.
- **Task-progress verification**: the model can estimate whether a candidate future actually advances the manipulation objective.

## Meta-actions, memory tokens, event states, and intermediate control objects

The CF-VLA paper introduces **meta-actions** as a language-native intermediate representation that makes feedback-conditioning easier to train and interpret. Meta-actions describe driving intent along three dimensions:

- **longitudinal**: accelerate, decelerate, keep speed, wait, reverse
- **lateral**: straight, left turn, right turn
- **lane-level**: keep lane, left lane change, right lane change

Because these meta-actions are time-segmented, the model can reason about action transitions over the planning horizon rather than only producing a single coarse command. This is important for feedback-conditioned planning because the feedback is attached to a structured, editable plan instead of opaque latent control tokens.

VoLo uses a different kind of intermediate control structure: a VLM orchestrator delegates to a VLA/WAM, vision modules, and action primitives. Even though the exact representation differs, the principle is similar: the planner benefits from explicit intermediate control objects that can be monitored, interrupted, and revised.

CLOVER uses a different intermediate structure: a set of candidate ego trajectories plus a trajectory-level scorer that predicts planning-metric sub-scores. While not language-native, it is similarly structured and editable. This makes the proposal set itself an object of refinement, which is one reason the method can improve both final selection and proposal diversity.

SyVLA's **Intention Decoupling** similarly introduces an intermediate separation between control-relevant features and reasoning context. That decoupling makes the policy less brittle when the input distribution shifts, and it aligns with the broader idea that planning improves when the model can edit a more explicit intermediate representation.

Omega EVA contributes a related representation lesson: the policy proposal is fed into a latent world model and then refined by a tri-branch module. The intermediate object is not a symbolic meta-action but a proposal-conditioned latent future, showing that feedback targets can be learned latent structures rather than explicit textual or geometric tokens.

Pre-imagined milestone recovery introduces yet another kind of intermediate object: a *milestone bank* of future visual states. These milestones are not final actions or symbolic intents; they are visual anchors that can be selected later to recover a policy back to a familiar future state.

MemoryVLA++ adds two more intermediate objects: **perceptual-cognitive tokens** and a **Perceptual-Cognitive Memory Bank**. The tokens act as a working-memory buffer for the current observation, while the memory bank serves as a longer-term store of low-level details and high-level semantics from past interactions. This shows that feedback-conditioned planning can be mediated by memory retrieval, not just by explicit critique or trajectory scoring.

EA-WM adds a manipulation-specific intermediate object: a **structured event state** decoded from imagined futures. Instead of comparing a future only in feature space, EA-WM verifies whether the future satisfies task events such as object moved, contact changed, or placement achieved. This event state becomes the object that the verifier reasons over, making task success more interpretable.

Counterfactual transport flows adds a trajectory-level intermediate object: a candidate trajectory in latent space. By comparing that candidate with nearby higher-feedback trajectories, the method derives a local transport direction that acts like a conservative refinement vector. This makes the offline plan itself the object of feedback rather than a discrete action token or evaluator label.

Foresight's intermediate object is different again: a tentative image-space motion proposal. The model critiques it against the current scene and instruction, then uses the critique to produce the next plan. That makes the proposal itself a clue-finding instrument for discovering relevant visual signals.

Iterative Visual Thinking uses yet another intermediate object: the rendered prediction itself. By showing the model its own box overlaid on the image, the system turns the output into an inspectable control object and teaches the model to use that object as evidence for the next refinement step.

## Feedback-conditioned planning in proposal-selection systems

CLOVER is an especially useful example for understanding feedback-conditioned planning in proposal-selection architectures. These systems must solve two coupled problems:

1. **Generate enough useful candidates** so that high-quality plans exist in the proposal set.
2. **Rank those candidates correctly** so the best trajectory is selected.

CLOVER addresses both through a feedback loop:

- Stage 1 uses evaluator-filtered pseudo-expert trajectories to expand proposal coverage beyond single-trajectory imitation.
- Stage 2 fits the scorer to true evaluator sub-scores on generated proposals.
- The generator is then refined using teacher-selected top-k and vector-Pareto targets with stability regularization.

This matters because a poor feedback signal can overfit the scorer or collapse the proposal distribution. CLOVER explicitly avoids unrestricted maximization of a learned scalar reward and instead uses conservative closed-loop self-distillation. That is a strong instance of feedback-conditioned planning with safety constraints on the feedback loop itself.

Omega EVA offers a complementary design: rather than maintaining an explicit proposal pool and scorer, it passes the proposal back into the world model and refines the action through latent verification. This suggests another design axis for feedback-conditioned planning systems: feedback can be used either to rank proposals or to simulate and revise them before execution.

VoLo applies a similar lesson to robotics: rather than trusting a single monolithic policy to manage long-horizon manipulation, it coordinates heterogeneous tools under a supervisory loop that can monitor state, interrupt execution, and recover from failure. In this sense, the feedback loop is not just about ranking candidate plans—it is about maintaining control in an open-ended physical process.

SyVLA contributes a training-time analogue. Its similar-sample guided RL pipeline is designed to stabilize policy updates by using diversified experiences that are close enough to the current state distribution to be informative, while still broad enough to improve robustness. That makes the candidate space of future actions healthier before any single plan is chosen.

Pre-imagined milestone recovery fits naturally here as a recovery-focused proposal-selection system: it generates future visual candidates before execution, then chooses a recoverable milestone at failure time and constrains the policy to move toward that selected future. This is a proposal-selection loop over imagined visual futures rather than over explicit action trajectories.

MemoryVLA++ suggests a broader memory-oriented proposal-selection view: the policy retrieves historical context from memory before deciding what to do, then uses imagined future latents to produce temporally consistent action sequences. That makes the proposal space depend not just on current scene geometry or evaluator feedback, but also on what the agent has stored from earlier experience.

EA-WM adds a manipulation-specific proposal-selection view: the policy samples candidate futures in pretrained feature space, decodes them to event states, and uses a verifier to gate or score those futures based on task progress, semantic consistency, physical feasibility, and uncertainty. That turns planning into a structured selection problem over event-grounded imagined futures.

Counterfactual transport flows provides a data-efficient proposal-selection analogue for offline RL: instead of generating proposals from scratch, the method finds nearby candidates with higher feedback and uses them to define a conservative transport direction. This is especially useful when direct exploration is unavailable or unsafe.

Foresight adds a navigation-specific proposal-selection dynamic: the model proposes tentative motion plans, critiques them, and then chooses the next proposal based on which visual clues appear to matter. In sparse-instruction navigation, the proposal set is itself a tool for clue discovery.

Iterative Visual Thinking shows that proposal-selection can also happen in perception tasks: the candidate box is refined by repeatedly selecting a better spatial guess after each rendered feedback pass.

## Latent world-model feedback loops

Omega EVA adds an important variant of feedback-conditioned planning: instead of generating future videos, the policy consults a **latent interactive world model**. This keeps the feedback loop fast and compact while still allowing the system to inspect the likely consequence of its own action proposal.

Its three-stage process is:

1. **Envision** — learn action-conditioned latent dynamics.
2. **Verify** — feed the proposed action back through the world model.
3. **Act** — use a tri-branch refiner to produce the final action chunk.

The tri-branch refiner jointly reasons over:

- the current state
- the proposal-conditioned future
- the proposed action

This structure is especially relevant for [[concepts/robot-vla]] and [[concepts/physical-general-intelligence]] because it shows how action feedback can be integrated without a heavyweight rollout simulator. In effect, the model becomes a small closed-loop controller that can inspect its own imagination before acting.

Pre-imagined milestone recovery suggests a different latent- or visual-future design: instead of verifying a proposed action against a learned future, the system precomputes a set of future visual landmarks and later chooses one as the recovery target. That means the model can recover by selecting a familiar future state even when the exact action history has gone off course.

MemoryVLA++ adds a temporally richer world-model loop: a pretrained VLM encodes the current observation into perceptual and cognitive tokens, those tokens query a memory bank for historical context, and a world model imagines future states in a denoising latent space. The imagined latents are then integrated under memory guidance to form full temporal-aware tokens that condition a diffusion action expert. This shows that latent feedback loops need not be purely reactive; they can be grounded in both episodic memory and future imagination.

EA-WM contributes a closely related but more event-centric world-model loop. It rolls out candidate futures in pretrained visual-feature space, decodes them into structured event states, and scores those futures with task-progress, semantic-consistency, physical-feasibility, and uncertainty terms. The verifier then guides sampling-based planning and action gating. In the contact-sensitive LIBERO wine-rack setting, it can even select among PPO-generated proposals. This makes the world model more interpretable and more tightly aligned with task success than feature-space prediction alone.

Counterfactual transport flows uses a different latent-space mechanism: it defines a trajectory space in which nearby trajectories can be retrieved and compared, then learns conservative transport directions from those local comparisons. This is a form of latent feedback because the refinement signal is derived from structural proximity and higher-feedback neighbors rather than from an explicit evaluator running at decision time.

Foresight's latent contribution is simpler but important: pretrained VLMs can surface open-set clues from visual context, then use those cues to refine the next motion proposal. The latent representation is therefore not only a place to plan, but also a place to discover what matters.

Iterative Visual Thinking adds a spatial grounding analogue to latent feedback loops: the rendered prediction becomes the visual state through which the model corrects itself, rather than a separate simulator or hidden reward signal.

## Related analysis patterns

The source document introduces a useful analysis idea: instead of only comparing full runs, freeze the trajectory and inject selected feedback components to estimate their causal contribution. This makes feedback-conditioned planning more measurable and supports more rigorous [[concepts/verification]] of agent behavior.

The CF-VLA work adds a complementary analysis pattern: compare **free-generated plans** against plans produced when **ground-truth meta-actions are pre-filled**. If performance improves substantially, it indicates that the planning bottleneck lies in the intermediate plan, not only in the final action decoder.

CLOVER contributes another analysis pattern: evaluate whether scorer-selected targets are statistically enriched under the true evaluator. This shifts the question from "is the scorer globally perfect?" to "does the feedback-selected set contain better-than-average targets?" That is a practical and testable criterion for whether feedback-conditioned refinement is likely to help.

VoLo suggests a robotics-oriented evaluation pattern: measure not only task completion, but also monitoring quality, interruption timing, and recovery success under long-horizon manipulation. In physical systems, a plan is only as good as the controller's ability to notice when the world has changed and adapt mid-execution.

SyVLA suggests yet another evaluation lens: measure whether diversified experience improves out-of-distribution generalization while preserving core vision-language capability. That broadens feedback-conditioned planning from an execution-time concern into a learning-and-transfer concern.

Omega EVA suggests a latent-dynamics evaluation lens: inspect whether the model's proposal-conditioned future contains meaningful structure in latent space and whether the full Envision--Verify--Act pipeline improves the proposal policy across diverse manipulation settings.

Pre-imagined milestone recovery suggests a recovery-specific evaluation lens: measure how often selecting a pre-imagined milestone can restore a failed rollout back to a familiar trajectory under controlled failure injection, rather than relying on direct replanning.

MemoryVLA++ suggests a temporal-memory evaluation lens: test whether a memory bank actually improves long-horizon manipulation, whether redundancy-aware consolidation retains useful semantic history, and whether imagined future tokens improve performance on memory-dependent and imagination-dependent tasks.

EA-WM suggests an event-verification evaluation lens: test whether event-aware scoring improves manipulation success, whether uncertainty-aware verification reduces unsafe execution, and whether the verifier better aligns latent imagination with physically grounded task progress.

Counterfactual transport flows suggests an offline evaluation lens: measure whether refinement preserves data support while improving task-specific feedback, and whether the transported trajectories remain interpretable as conservative edits rather than unconstrained extrapolations.

Foresight suggests a navigation-specific evaluation lens: measure whether iterative critique helps discover instruction-relevant cues, whether those cues improve open-world success, and whether the system reduces unnecessary interventions by refining plans before execution.

Iterative Visual Thinking suggests a spatial grounding evaluation lens: measure whether performance improves when the model is explicitly trained to inspect rendered predictions and use them for correction, versus naïvely prompting iteration without correction supervision.

## Practical interpretation

A system uses feedback-conditioned planning when it does any of the following:

- revises its plan based on execution outcomes
- prioritizes some feedback channels over others
- updates future actions using learned critique or reward signals
- depends on structured reflections across generations
- generates a plan, then re-evaluates that plan before committing to action
- conditions control on self-generated intermediate intent representations
- uses evaluator scores to reshape the candidate set that future planning draws from
- conservatively distills high-value proposals rather than directly maximizing an imperfect score
- orchestrates interruptible tools in a live physical loop
- monitors state during rollout and recovers when the environment diverges from expectation
- separates intention from control-relevant features to stabilize learning
- uses diversified experience to make future plans more robust under distribution shift
- verifies proposed actions through latent world-model feedback before execution
- selects among pre-imagined future milestones to recover from failure
- retrieves relevant historical context from memory before choosing the next action
- consolidates redundant past details into a compact memory bank
- conditions actions on imagined future latents that are guided by memory
- refines logged trajectories by transporting them toward nearby higher-feedback examples
- discovers instruction-relevant clues by critiquing tentative navigation plans against visual context
- iteratively updates motion proposals until the model has enough evidence about which cues matter
- inspects rendered predictions and uses visual evidence to improve spatial grounding
- decodes imagined futures into event states and verifies them against task predicates, as in [[summaries/ea-wm-manipulation-grounding]]

In embodied settings, this often appears as a model that first writes down what it intends to do, then asks whether that intent is actually appropriate given the scene.

In ranking-based systems like CLOVER, it appears as a generator--scorer loop in which evaluator feedback both trains the scorer and pushes the generator toward broader, higher-value, and still diverse proposal regions.

In orchestration-based systems like VoLo, it appears as a supervisory VLM that plans, watches, and intervenes over a tool-using robot controller, treating execution timing as part of the planning problem itself.

In diversified-training systems like SyVLA, it appears as a policy-learning pipeline that intentionally decouples reasoning from control and uses similar-sample reinforcement updates to stabilize future behavior under real-world shifts.

In latent world-model systems like Omega EVA, it appears as an Envision--Verify--Act loop where the agent inspects the imagined consequence of its own proposed action before producing the final control chunk.

In recovery-oriented VLA systems like [[summaries/pre-imagined-milestone-recovery]], it appears as a bank of imagined future states that can be selected at failure time and enforced as a fixed visual goal.

In temporal-memory VLA systems like [[summaries/memoryvla-temporal-memory]], it appears as a working-memory-and-episodic-memory stack plus future imagination, producing action sequences that are temporally aware rather than purely reactive.

In offline RL systems like [[summaries/counterfactual-trajectory-flows]], it appears as conservative trajectory transport: the agent improves a candidate by comparing it to nearby better logged behavior and applying a controlled refinement rather than unconstrained extrapolation.

In sparse-instruction navigation systems like [[summaries/foresight-navigation-clue-reasoning]], it appears as iterative clue reasoning: the model proposes a route, critiques it with the language goal and visual scene, and uses the resulting insight to refine the next motion plan.

In spatial grounding systems like [[summaries/iterative-visual-self-correction]], it appears as iterative visual self-correction: the model predicts a box, renders it, observes the rendering, and uses the rendered result to refine the next prediction.

In long-horizon manipulation systems like [[summaries/ea-wm-manipulation-grounding]], it appears as event-aware verification: the model rolls out candidate futures, decodes them into task events, and uses those event states to decide which candidate is physically and semantically worth executing.

## Relation to adaptive reasoning

Feedback-conditioned planning overlaps with [[concepts/adaptive-reasoning]], but the focus is different:

- **adaptive reasoning** asks *when* the agent should think
- **feedback-conditioned planning** asks *how prior feedback changes the next plan*

The CF-VLA work combines both. The model does not reason on every scene; instead, it learns to think more in difficult or safety-critical cases. This makes feedback-conditioned planning more efficient because the agent reserves extra compute for scenarios where self-correction is most valuable.

CLOVER also has an adaptive element, though at the proposal-selection level rather than the reasoning level: the system only spends training-time compute on evaluator scoring, pseudo-expert construction, and conservative self-distillation, while deployment remains lightweight.

VoLo extends this idea into physical orchestration: the agent must decide when to intervene in a live rollout, when to continue execution, and when to recover. That makes adaptivity not just a matter of allocating reasoning effort, but of controlling timing in the physical world.

SyVLA adds the complementary idea that better planning may come from better experience coverage and a cleaner separation between reasoning and action. In that sense, feedback-conditioning includes both **online replanning** and **offline shaping of the policy's experience distribution**.

Omega EVA shows that adaptive planning can also happen at the level of latent imagination: the policy can propose, verify, and then act, making the verification step part of the normal decision pipeline rather than a separate debugging tool.

Pre-imagined milestone recovery extends adaptive planning into failure recovery: the agent can precompute future options and later choose the one that is most recoverable after deviation, making adaptation a matter of selecting the right imagined future.

MemoryVLA++ extends adaptive planning into temporal memory: the model can retrieve past interactions, imagine future states, and then condition the current action on both, making adaptation depend on the continuity of experience across time.

Counterfactual transport flows extends adaptive planning into offline conservative improvement: rather than reacting to new feedback online, the system adapts a candidate trajectory by transporting it toward nearby better data while remaining faithful to the logged distribution.

Foresight adds a navigation-specific adaptive-reasoning flavor: the agent may need to move, observe, and only then discover which cues are relevant, so reasoning is interleaved with exploration rather than front-loaded.

Iterative Visual Thinking adds a perception-side form of adaptive reasoning: the model must look at its own rendered prediction and decide whether the visual feedback supports another correction.

EA-WM adds an event-aware planning flavor: the agent adapts not only to what is visually likely, but to whether the imagined future satisfies predicate-level manipulation progress.

## Why the CF-VLA, CLOVER, VoLo, SyVLA, Omega EVA, MemoryVLA++, pre-imagined recovery, counterfactual transport, Foresight, Iterative Visual Thinking, and EA-WM examples are important

Together, CF-VLA, CLOVER, VoLo, SyVLA, Omega EVA, MemoryVLA++, pre-imagined milestone recovery, counterfactual transport flows, Foresight, Iterative Visual Thinking, and EA-WM show that feedback-conditioned planning can take multiple forms:

- **counterfactual self-critique** over structured meta-actions
- **evaluator-guided proposal refinement** over candidate trajectories
- **ranking-based self-improvement** using feedback that is richer than a single scalar reward
- **conservative closed-loop updates** that preserve diversity while improving quality
- **interruptible orchestration** where a higher-level controller can monitor and recover a lower-level policy mid-rollout
- **time-aware intervention** in a physical environment that does not pause for reasoning
- **diversified experience scaling** that stabilizes VLA learning under real-world deployment shifts
- **intent decoupling** that separates control from reasoning to reduce entanglement
- **latent consequence verification** that lets the agent inspect imagined outcomes without video generation
- **Envision--Verify--Act** control loops that turn world models into active action-feedback modules
- **pre-imagined milestone selection** that restores execution by steering back to a familiar future state
- **memory retrieval and consolidation** that allow past interactions to shape the next plan
- **future imagination guided by memory** that supports temporally consistent control over long horizons
- **offline conservative transport** that improves a logged trajectory using nearby higher-feedback examples without leaving the support of data
- **iterative clue reasoning in navigation** that discovers instruction-relevant visual cues through plan critique and refinement
- **rendered visual self-correction** that turns a model's own prediction into a source of corrective evidence
- **closed-loop spatial grounding training** that teaches a VLM to improve rather than collapse when it sees its own outputs
- **event-aware manipulation verification** that grounds imagined futures in task predicates rather than pixel resemblance

These examples show that feedback-conditioned planning is not just a recovery mechanism after failure. It can be a proactive planning style that improves safety, accuracy, robustness, temporal coherence, interpretability, and compute efficiency at the same time.

## Related concepts

- [[concepts/ai-agents]]
- [[concepts/autonomy]]
- [[concepts/verification]]
- [[concepts/planning]]
- [[concepts/feedback-loops]]
- [[concepts/adaptive-reasoning]]
- [[concepts/counterfactual-reasoning]]
- [[concepts/vision-language-action-models]]
- [[concepts/proposal-coverage]]
- [[concepts/trajectory-ranking]]
- [[concepts/closed-loop-supervision]]
- [[concepts/offline-ranking]]
- [[concepts/physical-orchestration]]
- [[concepts/robotic-agent-control]]
- [[concepts/long-horizon-robot-manipulation]]
- [[concepts/domain-generalization]]
- [[concepts/robot-learning]]
- [[concepts/multimodal-models]]
- [[concepts/physical-general-intelligence]]
- [[concepts/world-models]]
- [[concepts/latent-dynamics]]
- [[concepts/action-refinement]]
- [[concepts/robot-vla]]
- [[concepts/memory]]
- [[concepts/episodic-memory]]
- [[concepts/working-memory]]
- [[concepts/temporal-modeling]]
- [[concepts/future-imagination]]
- [[concepts/offline-reinforcement-learning]]
- [[concepts/conservative-offline-rl]]
- [[concepts/trajectory-refinement]]
- [[concepts/latent-trajectory-space]]
- [[concepts/preference-learning]]
- [[concepts/open-world-navigation]]
- [[concepts/mapless-navigation]]
- [[concepts/instruction-following]]
- [[concepts/embodied-ai]]
- [[concepts/visual-grounding]]
- [[concepts/clue-reasoning]]
- [[concepts/task-grounding]]
- [[concepts/event-grounding]]
- [[concepts/physical-feasibility]]
- [[concepts/task-progress]]
- [[summaries/ai-agents-autonomy-and-verification-source-1140bc66da4]]
- [[summaries/adaptive-counterfactual-vla]]
- [[summaries/clover-value-ranking]]
- [[summaries/volo-orchestrator]]
- [[summaries/diversified-experience-scaling]]
- [[summaries/omega-eva]]
- [[summaries/pre-imagined-milestone-recovery]]
- [[summaries/memoryvla-temporal-memory]]
- [[summaries/counterfactual-trajectory-flows]]
- [[summaries/foresight-navigation-clue-reasoning]]
- [[summaries/iterative-visual-self-correction]]
- [[summaries/ea-wm-manipulation-grounding]]

See also: [[summaries/ai-agents-autonomy-and-verification-source-1d9300e8dde]]

See also: [[summaries/ai-agents-autonomy-and-verification-source-1fe241c37b7]]

See also: [[summaries/beyond-vla-world-models]]

See also: [[summaries/cosmos-3-world-models]]

See also: [[summaries/so-101-recovery-analysis]]

See also: [[summaries/vla-cpp-runtime]]

See also: [[summaries/drivereward-vision-language-reward]]

See also: [[summaries/spatialworld-reasoning-benchmark]]

See also: [[summaries/probeact-failure-recovery]]

See also: [[summaries/human-in-the-loop-behavior-cloning]]

See also: [[summaries/pre-imagined-milestone-recovery]]

See also: [[summaries/memoryvla-temporal-memory]]

See also: [[summaries/recovla-reward-compilation]]

See also: [[summaries/diffusion-behavior-discovery]]

See also: [[summaries/deep-koopman-control]]

See also: [[summaries/closed-loop-reading-heuristics]]

See also: [[summaries/counterfactual-trajectory-flows]]

See also: [[summaries/2604-12229-hintmr-eliciting-stronger-mathematical-reasoning-in-small-language-models]]

See also: [[summaries/foresight-navigation-clue-reasoning]]

See also: [[summaries/iterative-visual-self-correction]]

See also: [[summaries/ea-wm-manipulation-grounding]]