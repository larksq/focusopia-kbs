---
sources: [summaries/ea-wm-manipulation-grounding.md, summaries/g-mapp-reactive-motion.md, summaries/functional-synthesis-embodied-agents.md, summaries/vla-recurrent-memory.md, summaries/labvla-lab-grounding.md, summaries/vla-redirection-attacks.md, summaries/foresight-navigation-clue-reasoning.md, summaries/real-time-autoregressive-policies.md, summaries/perceptive-motion-priors.md, summaries/spacevln-spatial-memory-reasoning.md, summaries/actprobe-failure-detection.md, summaries/dexpie-policy-improvement.md, summaries/ct-vam-vision-action-model.md, summaries/motionwam-world-action-models.md, summaries/wild-streaming-video.md, summaries/attention-guided-safety-filter.md, summaries/recovla-reward-compilation.md, summaries/aha-wam-context-routing.md, summaries/oasis-humanoid-loco-manipulation.md, summaries/simple-loco-manipulation.md, summaries/ir-sim-skill-native-simulator.md, summaries/clasp-skill-composition.md, summaries/memoryvla-temporal-memory.md, summaries/pre-imagined-milestone-recovery.md, summaries/omega-eva.md, summaries/human-in-the-loop-behavior-cloning.md, summaries/regil-single-demo-imitation.md, summaries/c3ache-chunk-cache.md, summaries/light-wam-state-fusion.md, summaries/motionvla-geometric-motion.md, summaries/temporal-block-diffusion-vla.md, summaries/diversified-experience-scaling.md, summaries/video2sim2real-dexterous-skills.md, summaries/probeact-failure-recovery.md, summaries/spatialworld-reasoning-benchmark.md, summaries/volo-orchestrator.md]
brief: Physical orchestration is live, interruptible control of embodied agents in changing worlds.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-1962
focusopia_cluster_tags:
  - focusopia/cluster/physical-orchestration-1962
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/physical-orchestration-1962
---

# Physical Orchestration

**Physical orchestration** is the control pattern where a robot or embodied agent continuously coordinates planning, action, perception, monitoring, recovery, and safety while the physical world keeps moving. Unlike virtual agents that can pause to think, embodied systems must make timing-sensitive decisions during ongoing action, often by steering multiple tools and policies rather than relying on a single end-to-end controller.

This concept also extends to **streaming multimodal intelligence**: systems like [[summaries/wild-streaming-video]] show that the same orchestration problem appears when a VLM must handle unbounded live video, decide when to speak proactively, retain long-horizon memory, and process inputs in real time. In that sense, physical orchestration and streaming video orchestration are two sides of the same live-control problem.

Recent work also shows that physical orchestration can be embedded directly into the policy itself. [[summaries/motionwam-world-action-models]] introduces MotionWAM, a real-time [[concepts/world-action-models|world action model]] for humanoid loco-manipulation that conditions on intermediate denoising features and predicts unified whole-body motion tokens. That is an important extension of the concept: orchestration is not only about supervising a running policy from the outside, but also about building policies whose internal representation is already structured for live intervention, temporal coordination, and whole-body control.

The concept also includes a safety and security dimension. [[summaries/vla-redirection-attacks]] shows that even when a prompt appears to preserve the original instruction, a Vision-Language-Action policy can still be driven toward an attacker-chosen final outcome through **command-preserving trajectory redirection**. That result makes orchestration a robustness problem as well as a control problem: the live system must not only plan and recover, but also resist subtle prompt manipulations that redirect the entire trajectory over time.

## Core idea

In physical orchestration, a higher-level agent manages a robot as a **closed loop**:

1. interpret the instruction,
2. choose or revise a plan,
3. execute action in the world,
4. monitor outcomes,
5. detect errors, surprises, or manipulations,
6. recover by interrupting, redirecting, constraining, or re-authoring behavior.

This makes orchestration a coordination problem across heterogeneous capabilities, not just a planning problem.

The concept also includes **policy-internal orchestration**. MotionWAM shows that a world model can expose intermediate denoising features that are useful for control, while a unified motion latent can keep locomotion, torso control, height regulation, foot interaction, and hand manipulation in one action space. In this view, orchestration is partly a representational design problem: the policy should be organized so live control is possible without expensive or inconsistent subsystem handoffs.

Physical orchestration also has to defend against **trajectory-level attacks**. [[summaries/vla-redirection-attacks]] formalizes a prompt-only threat model in which the attacker chooses one prompt before the episode, all policy and environment components remain fixed, and the prompt must stay close to the benign instruction while omitting target words and correction language. The important point is that the prompt can look harmless at the surface while still changing the downstream rollout. For embodied systems, this means monitoring only the immediate action is not enough; the orchestrator must reason about whether the entire evolving trajectory still matches the intended task.

## Why it matters

Physical environments are time-bound and dynamic. While a model is reasoning, objects can move, grasps can fail, scenes can drift, and prompts can be subtly manipulated. A useful orchestrator therefore needs to:

- react during rollout, not only before execution,
- combine perception and action tools,
- maintain state and memory over long horizons,
- handle failures gracefully,
- adapt to open-vocabulary instructions,
- bridge the [[concepts/embodiment-gap]] between human demonstrations and robot bodies,
- detect when a prompt or instruction is steering behavior away from the intended command,
- preserve task intent even when the surface form of language appears benign.

This idea is especially relevant for [[concepts/long-horizon-robot-manipulation]] and [[concepts/vision-language-action-systems]]. It also connects to [[concepts/video-based-robot-learning]] because the orchestrator may need to turn human demonstrations into robot-executable behavior.

The streaming-video perspective reinforces this framing: [[summaries/wild-streaming-video]] argues that an ideal live system must support **proactive interaction**, **long-term memory**, and **real-time processing**. Those same requirements apply to robots operating in the physical world, where live decisions must be made under latency and persistence constraints.

MotionWAM adds another reason this matters: real-world humanoid loco-manipulation cannot wait on slow iterative decoding. If a robot must move, balance, adjust posture, and manipulate at the same time, orchestration must be fast enough to operate in real time. MotionWAM’s use of intermediate denoising features is a concrete example of how to reduce latency while preserving the benefits of a world-model prior.

[[summaries/vla-redirection-attacks]] adds a complementary reason: even a physically coherent rollout can be unsafe if the instruction itself has been adversarially redirected. This means orchestration should be evaluated not only for recovery from environmental surprises, but also for resistance to language-based attacks that exploit the recurrent use of the prompt inside a closed-loop policy.

## What modern physical orchestration looks like

Recent robot systems show that orchestration is increasingly about managing **runtime interventions** around a pretrained policy rather than replacing the policy entirely.

One pattern is to treat a VLA or world-action model as an **interruptible tool**. The orchestrator watches execution, interprets failure signals, and decides when to continue, steer, or recover. The summarized paper [[summaries/volo-orchestrator]] presents **VoLoAgent** this way: a VLM-based orchestrator supervises a VLA/WAM, using perception and action primitives to maintain a live control loop.

A related pattern is to keep the base policy fixed but add a **training-free recovery layer**. The summarized paper [[summaries/probeact-failure-recovery]] introduces **ProbeAct**, which adds runtime components including:

- a lightweight hidden-state probe that predicts task-relevant object positions from intermediate VLA features,
- Hungarian-matched identity tracking for multi-object scenes,
- an object-agnostic kinematic state machine that detects grasp, transport, and placement failures from gripper signals and end-effector motion,
- a hierarchical Control Barrier Function filter that softly constrains actions near repeated-failure locations.

This is a strong example of physical orchestration because it shows that robust embodied behavior can come from **monitoring and correcting a running policy**, not only from better planning or more training data.

A newer safety-oriented pattern appears in [[summaries/attention-guided-safety-filter]]. **Attention-Guided Safety Filter** shows that VLA policies already contain internal perceptual signals that can be reused for real-time safety. Instead of querying a separate VLM to identify obstacles only once at episode start, the method extracts a small set of attention heads that reliably localize the target the policy intends to approach. The orchestrator then treats the remainder of the scene as obstacles and feeds these estimates into a Control Barrier Function filter. With a lightweight tracker, this supports collision avoidance even when obstacles move. This matters because physical orchestration is not only about recovering from failure after it happens; it is also about continuously extracting the right live state from the policy itself so that safety constraints stay current.

A third pattern, highlighted by [[summaries/video2sim2real-dexterous-skills]], is **full-stack skill acquisition from a single human video**. In that framework, orchestration spans the entire pipeline: reconstruct a simulator-ready scene, extract robot and object motion priors, identify object-centric keyframes, optimize robot configurations as anchors, then adapt the resulting behavior in the real world with imitation learning, residual RL, and collision-aware motion planning. This expands physical orchestration beyond execution-time recovery: the orchestrator also manages how supervision is recovered from video and how that supervision is converted into physically executable skill.

A newer pattern appears in [[summaries/temporal-block-diffusion-vla]], where orchestration is built directly into the action model. **TBD-VLA** partitions action trajectories into temporal blocks, uses masked discrete diffusion within each block, and preserves autoregressive generation across blocks. This hybrid design matters for physical orchestration because it makes the policy itself more temporally aware, faster to decode, and easier to interrupt or chunk during execution. Its explicit temporal modeling also enables **temporal in-painting** and **Real-Time Chunking**, which fit naturally into systems that must schedule, revise, or asynchronously complete action segments while the physical task is still unfolding.

A complementary example is [[summaries/regil-single-demo-imitation]], which treats a **single demonstration as external memory**. ReGIL repeatedly queries that memory during training to guide exploration, generate a regularization buffer, and construct rewards through local temporal alignment. This is physically orchestrative in spirit because the orchestrator does not merely replay the demonstration; it uses it as a reusable resource for step-wise feedback, policy improvement, and recovery from sparse supervision. In this view, orchestration includes not only runtime correction, but also how one example is reactivated across training to shape the robot's behavior over time.

[[summaries/g-mapp-reactive-motion]] contributes another important orchestration pattern: **GPU-accelerated reactive motion generation**. G-MAPP identifies the bottleneck in unstructured motion as the runtime cost of high-fidelity world modeling plus the weak temporal coupling between perception and planning. By moving world modeling and vector-field-based planning onto the GPU, it enables faster parallel state exploration, tighter perception-action integration, and real-time reactive motion in cluttered environments. In the paper's real-world experiments on a 7-DoF Franka Emika robot, the GPU planner achieved up to a 5x speedup over the CPU version while avoiding collisions in both simple and challenging scenarios. This extends physical orchestration from recovery and supervision into **throughput-aware control**: the orchestrator must be fast enough to keep the planning loop synchronized with the moving world.

MotionWAM adds a distinct whole-body orchestration pattern. Instead of splitting upper-body manipulation from lower-body locomotion, it replaces that hierarchy with a **unified motion latent** and predicts whole-body motion tokens covering locomotion, torso motion, height regulation, foot interaction, and hand manipulation in one action space. That is a concrete architectural response to the orchestration problem: the agent no longer has to coordinate incompatible action spaces across controllers; the model itself is trained to produce a single coherent motion plan. The paper’s three-stage learning framework further shows that orchestration can be expressed as progressive adaptation of a video world model to egocentric dynamics and then to the target humanoid embodiment.

The streaming-system framing from [[summaries/wild-streaming-video]] adds a broader deployment pattern: a live orchestrator may need to support **per-second response decisions**, **12-hour context retention**, and **sub-second latency**. Those properties are directly relevant to robots and other embodied agents that must stay responsive across long sessions while continuously integrating new observations.

[[summaries/vla-redirection-attacks]] adds an important adversarial deployment pattern: the orchestrator must treat language as part of the control loop, because a prompt that seems to preserve the task can still systematically redirect the rollout. This suggests live embodied systems need explicit prompt validation, trajectory monitoring, and recovery logic that can detect when the observed evolution of the task no longer matches the intended command.

## Key characteristics

- **Closed-loop control**: decisions are updated based on observed outcomes.
- **Interruptibility**: execution can be paused, redirected, or corrected mid-task.
- **Tool coordination**: perception, reasoning, simulation, and actuation are separate but connected.
- **Failure recovery**: the system can diagnose and respond to errors.
- **Long-horizon state tracking**: the orchestrator must remember what has changed over time.
- **Open-vocabulary behavior**: the system must work from flexible natural-language instructions.
- **Runtime intervention**: the orchestrator may correct a policy online without retraining it.
- **Safety-aware adjustment**: control constraints can steer behavior away from repeated failures while preserving baseline policy behavior.
- **Attention-mediated state extraction**: internal attention patterns can be reused to identify targets and support real-time safety filtering.
- **Simulation-mediated supervision recovery**: orchestration can convert imperfect human video into robot-relevant anchors and execution constraints.
- **Sim-to-real adaptation**: the orchestrator may manage not just action selection but the transition from simulated skill to real-world manipulation.
- **Temporal chunking**: action generation may be divided into blocks that can be generated, monitored, or completed asynchronously.
- **Policy-level temporal awareness**: discrete action models can incorporate temporal structure directly, improving the fit between generation and execution.
- **Memory reuse from single demonstrations**: a single example can function as retrievable memory that shapes rewards, exploration, and regularization.
- **Dense alignment feedback**: local temporal alignment can turn sparse supervision into step-wise learning signals.
- **Proactive live response**: the orchestrator may decide when to speak, act, or wait without being explicitly prompted at every step.
- **Long-context streaming memory**: live operation can require many hours of retained context, not just short episode memory.
- **Low-latency deployment**: real-world orchestration depends on fast inference and fast decision loops.
- **Unified whole-body action spaces**: locomotion and manipulation can be represented together rather than separated into incompatible controllers.
- **Intermediate world-model conditioning**: a policy can use partial denoising features to act before the full generative process completes.
- **Progressive embodiment adaptation**: a policy can be adapted in stages from video priors to egocentric dynamics to a target robot body.
- **GPU-accelerated planning**: planning throughput can be raised enough to preserve responsiveness in cluttered scenes.
- **Parallel state exploration**: vector-field or sampling-based search can be distributed across GPU hardware for faster decision-making.
- **Prompt-level threat awareness**: the orchestrator must recognize that command-like text can be adversarial even when it appears benign.
- **Trajectory-level robustness**: safety depends on whether the full rollout still matches the intended task, not just whether the prompt looks acceptable.

## Design patterns

Physical orchestration often combines several layers:

- a **task-level planner** that interprets goals,
- a **monitoring layer** that observes the scene and robot state,
- a **simulation or reconstruction layer** that converts observations into robot-usable structure,
- a **policy layer** that produces actions,
- a **recovery layer** that handles surprises,
- a **safety layer** that constrains risky actions,
- a **prompt integrity layer** that checks whether the instruction itself remains aligned with the intended command,
- a **trajectory monitor** that detects redirection even when the prompt looks benign.

ProbeAct highlights an especially useful decomposition: the orchestrator does not need perfect semantic understanding of the full scene if it can recover from failure using hidden-state probes, kinematics, and soft safety constraints. That makes orchestration less dependent on monolithic intelligence and more reliant on composable control logic.

[[summaries/attention-guided-safety-filter]] adds a complementary decomposition: the orchestrator can mine the policy’s own attention heads for the target object, then let everything else become the obstacle set for a CBF. This suggests that orchestration can be built from the model’s internal representations, not only from external detectors. The practical benefit is that the safety loop stays fast enough for control and remains valid when scene elements move.

Video2Sim2Real adds another useful decomposition: when a human video is the only supervision, the orchestrator can recover supervision through object-centric keyframes, simulator-based anchors, and local adaptation. In that setting, orchestration is not just about keeping a policy on track; it is also about recovering actionable control structure from weak, visually observed demonstrations.

ReGIL adds a memory-centric decomposition: the single demo is not only a source of imitation targets, but also a **retrieval substrate** used throughout training. The orchestrator repeatedly consults that memory to align current behavior with demonstrated segments, which suggests a broader pattern for embodied systems: supervision can be stored once, then reactivated dynamically as a reusable training-time control signal.

TBD-VLA suggests a complementary decomposition for the policy itself: action generation can be organized as **temporal blocks** so that orchestration happens at two levels at once. Across blocks, the system behaves autoregressively and preserves long-range structure; within blocks, diffusion enables parallel refinement and asynchronous execution. That makes it easier for an external orchestrator to supervise, chunk, or in-paint missing action segments without abandoning the temporal logic of the trajectory.

MotionWAM adds a different but related decomposition: rather than separating upper- and lower-body controllers, it uses a **single unified motion latent** that covers all major parts of humanoid behavior. The orchestrator’s job is then to condition and adapt that unified latent in real time, rather than reconcile incompatible subsystems. This is a strong example of architecture as orchestration.

G-MAPP introduces a performance-oriented decomposition: perception and planning are not simply logical stages, but runtime workloads that can be fused and accelerated on the GPU. This makes the orchestration problem partly about compute layout. If the world model and planner can run in parallel with the scene update, then the control loop can stay synchronized with a dynamic environment instead of lagging behind it.

The streaming-video work adds a further decomposition for live multimodal systems: a backbone for understanding, a harness for latency/memory/proactivity, and an evaluation suite for in-the-wild behavior. That architecture is a useful template for robotics as well, where the model, runtime system, and benchmark should be designed together.

[[summaries/vla-redirection-attacks]] suggests one more decomposition: a robust embodied stack should separate task intent validation, prompt-level monitoring, and trajectory-level outcome checking. Because the attack is defined at the level of the full rollout, the orchestrator must be able to inspect whether a seemingly valid command is producing a physically redirected result.

## Why it matters

Physical environments are time-bound and dynamic. A robot can fail because of lighting shifts, viewpoint changes, small initial-state differences, contact uncertainty, moving obstacles, repeated grasp and placement errors, compute bottlenecks, or subtle language manipulation. Physical orchestration matters because it enables robots to:

- detect failures during execution,
- adapt to perturbations without retraining,
- preserve baseline policy behavior while correcting edge cases,
- support more reliable long-horizon manipulation,
- turn weak human video into usable robot supervision,
- improve sim-to-real transfer through layered adaptation,
- execute action chunks asynchronously when the task or environment requires it,
- use a single demonstration as a reusable source of alignment and reward,
- extract live safety state from a policy’s internal attention rather than depending on slow external perception,
- support proactive responses in long-running streaming settings,
- coordinate whole-body humanoid behaviors without splitting locomotion and manipulation into disconnected controllers,
- reduce latency by acting on intermediate world-model features instead of waiting for full generation,
- accelerate planning enough to keep the control loop synchronized with the world,
- detect prompt-level redirection attacks before they translate into harmful physical outcomes,
- monitor whether the full trajectory still matches the intended instruction even when the surface command appears benign.

This is especially relevant for [[concepts/robotic-agentic-control]], [[concepts/closed-loop-robotics]], and [[concepts/robot-learning-robustness]]. It also connects to [[concepts/control-barrier-functions]] as a formal mechanism for safety-aware online correction, and to [[concepts/sim-to-real-transfer]] as a bridge from simulated skill acquisition to physical execution.

The streaming-video result extends this relevance by showing that live systems also need the ability to decide **when to respond**, not only **what to respond**. In embodied settings, that translates into deciding when to act, when to wait, when to ask for clarification, and when to interrupt a running behavior.

The attention-guided safety result extends this relevance by showing that orchestration can protect a running policy without heavy auxiliary perception models. The same internal signals that drive action can also support safety, which tightens the loop between perception, execution, and protection.

The MotionWAM result extends this relevance again by showing that orchestration can be achieved through the structure of the policy itself. A unified motion latent and intermediate world-model conditioning suggest that the most effective orchestrator may sometimes be the model that already knows how to keep its own actions coherent in real time.

G-MAPP extends this relevance by showing that orchestration can also be limited by raw throughput. If planning cannot keep up with the perception stream, the system will always be late. GPU-accelerated world modeling and planning therefore become part of orchestration itself, especially in cluttered scenes where reactive motion must be both fast and collision-free.

The redirection attack result extends this relevance in a different direction: a robust orchestrator must assume that language is part of the control surface. If a prompt can preserve the appearance of the intended task while changing the eventual physical outcome, then safety systems need trajectory-level validation and not just prompt-level filtering.

## Related ideas

- [[concepts/robotic-agentic-control]] — broader agent control strategies for robots.
- [[concepts/long-horizon-robot-manipulation]] — tasks that require extended sequencing and recovery.
- [[concepts/vision-language-action-systems]] — systems that connect language understanding with embodied action.
- [[concepts/closed-loop-robotics]] — robotic control with continual feedback and adjustment.
- [[concepts/control-barrier-functions]] — safety constraints for online action correction.
- [[concepts/robot-learning-robustness]] — improving reliability under perturbations and distribution shift.
- [[concepts/sim-to-real-transfer]] — transferring policies and skills from simulation to reality.
- [[concepts/dexterous-manipulation]] — fine-grained manipulation requiring contact-rich control.
- [[concepts/foundation-models-for-robotics]] — using pretrained models to support perception, planning, and control.
- [[concepts/diffusion-models]] — generative models that can refine actions or outputs through iterative denoising.
- [[concepts/autoregressive-generation]] — sequential generation that preserves ordering across time.
- [[concepts/single-demonstration-learning]] — learning from one example by reusing it as memory, supervision, or reward structure.
- [[concepts/retrieval-guided-learning]] — learning methods that query stored exemplars during training or inference.
- [[concepts/reward-shaping]] — crafting denser learning signals from sparse task feedback.
- [[concepts/temporal-alignment]] — matching trajectories or segments across time for supervision.
- [[concepts/attention-heads]] — internal model components that can surface target localization signals.
- [[concepts/real-time-perception]] — perception pipelines fast enough for control-loop use.
- [[concepts/streaming-video]] — live video systems with long-horizon memory, proactive response, and low latency.
- [[concepts/proactive-interaction]] — systems that decide when to respond without explicit prompting.
- [[concepts/long-context-memory]] — persistent state retention over extended time horizons.
- [[concepts/world-action-models]] — policies that use world-model dynamics priors to shape action.
- [[concepts/whole-body-control]] — unified control of posture, locomotion, and manipulation.
- [[concepts/humanoid-loco-manipulation]] — humanoid tasks that combine movement and manipulation in one loop.
- [[concepts/prompt-injection]] — language-based manipulation of model behavior through deceptive instructions.
- [[concepts/trajectory-level-attacks]] — attacks that are evaluated by their effect on the full rollout.
- [[concepts/adversarial-prompts]] — prompts designed to subvert intended behavior.
- [[concepts/instruction-grounding]] — mapping language instructions to grounded physical behavior.
- [[concepts/gpu-acceleration]] — using parallel hardware to meet real-time control demands.
- [[concepts/reactive-motion-generation]] — fast motion generation for changing environments.
- [[concepts/vector-field-planning]] — motion planning via vector-field representations.
- [[concepts/perception-action-loop]] — the tightly coupled cycle between sensing and acting.

## Summary

Physical orchestration is the idea that embodied AI should be managed like a live, interruptible, multi-tool process. The orchestrator must reason while the world changes, coordinate perception and action, and recover from failures in real time rather than relying on one-shot planning. Recent systems such as VoLoAgent and ProbeAct show that this can include mid-execution supervision, hidden-state probing, failure detection, and safety-constrained action correction. [[summaries/attention-guided-safety-filter]] sharpens the safety side of the story by showing that the right target-vs-obstacle state can often be recovered directly from a VLA’s internal attention, enabling fast, training-free collision avoidance that stays current in moving scenes. Video2Sim2Real extends the same orchestration mindset to skill acquisition, showing how an orchestrator can reconstruct supervision from a single human video, anchor robot behavior in simulation, and adapt the resulting skill for reliable real-world dexterous manipulation. TBD-VLA adds a policy-level perspective: temporal block diffusion makes the action model itself more temporally aware, faster to decode, and better suited to asynchronous chunk execution and online intervention. ReGIL extends the concept further by showing that a single demonstration can be treated as reusable external memory for retrieval-guided imitation learning, turning one example into a persistent source of alignment, reward, and exploration guidance. MotionWAM broadens the concept to real-time humanoid loco-manipulation: it uses a unified motion latent and intermediate world-model features so that locomotion, manipulation, and balance can be coordinated in one whole-body action space. G-MAPP adds a throughput-oriented layer: by accelerating world modeling and vector-field planning on the GPU, it shows that reactive motion itself can be an orchestration problem, where compute layout determines whether the perception-action loop can keep up with a cluttered, dynamic environment. Finally, [[summaries/wild-streaming-video]] generalizes the same live-control logic to streaming multimodal systems, where proactive interaction, long-term memory, and sub-second latency become first-class system requirements.

[[summaries/vla-redirection-attacks]] adds a crucial security layer to this picture: physical orchestration must also defend against command-preserving trajectory redirection, where a prompt that appears to preserve the task can still steer a VLA policy toward an attacker-chosen physical outcome. That result implies that robust orchestration needs prompt validation, trajectory monitoring, and outcome checks that continue throughout the closed loop, not just at the beginning of execution.

See also: [[summaries/spatialworld-reasoning-benchmark]], [[summaries/video2sim2real-dexterous-skills]]

See also: [[summaries/diversified-experience-scaling]]

See also: [[summaries/motionvla-geometric-motion]]

See also: [[summaries/light-wam-state-fusion]]

See also: [[summaries/c3ache-chunk-cache]]

See also: [[summaries/regil-single-demo-imitation]]

See also: [[summaries/human-in-the-loop-behavior-cloning]]

See also: [[summaries/omega-eva]]

See also: [[summaries/pre-imagined-milestone-recovery]]

See also: [[summaries/memoryvla-temporal-memory]]

See also: [[summaries/clasp-skill-composition]]

See also: [[summaries/ir-sim-skill-native-simulator]]

See also: [[summaries/simple-loco-manipulation]]

See also: [[summaries/oasis-humanoid-loco-manipulation]]

See also: [[summaries/aha-wam-context-routing]]

See also: [[summaries/recovla-reward-compilation]]

See also: [[summaries/attention-guided-safety-filter]]

See also: [[summaries/wild-streaming-video]]

See also: [[summaries/motionwam-world-action-models]]

See also: [[summaries/ct-vam-vision-action-model]]

See also: [[summaries/dexpie-policy-improvement]]

See also: [[summaries/actprobe-failure-detection]]

See also: [[summaries/spacevln-spatial-memory-reasoning]]

See also: [[summaries/perceptive-motion-priors]]

See also: [[summaries/real-time-autoregressive-policies]]

See also: [[summaries/foresight-navigation-clue-reasoning]]

See also: [[summaries/vla-redirection-attacks]]

See also: [[summaries/labvla-lab-grounding]]

See also: [[summaries/vla-recurrent-memory]]

See also: [[summaries/functional-synthesis-embodied-agents]]

See also: [[summaries/g-mapp-reactive-motion]]

See also: [[summaries/ea-wm-manipulation-grounding]]