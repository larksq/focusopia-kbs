---
sources: [summaries/mu0-trace-world-model.md, summaries/labvla-lab-grounding.md, summaries/embodisteer-joint-guidance.md, summaries/skill-grounding-refactoring.md, summaries/egoprimo-motion-control.md, summaries/perceptive-motion-priors.md, summaries/gear-vla-geometry-actions.md, summaries/imac-motion-contact-images.md, summaries/intentnav-spatial-object-nav.md, summaries/video2sim2real-dexterous-skills.md, summaries/embodied-trajectory-coupled-vlas.md, summaries/beyond-vla-world-models.md]
brief: Translating behavior across bodies while preserving intent and feasibility.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-09-1921
focusopia_cluster_tags:
  - focusopia/cluster/cross-embodiment-retargeting-1921
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/cross-embodiment-retargeting-1921
---

# Cross-Embodiment Retargeting

## Overview
Cross-embodiment retargeting is the process of translating behavior captured from one body or agent into actions that can be executed by another robot embodiment. It is a core idea in embodied AI because many useful motion traces come from humans, other robots, simulation agents, or internet video whose kinematics, dynamics, sensing, and action spaces differ from the target robot.

In [[summaries/beyond-vla-world-models]], this appears as one of the four missing interfaces needed beyond scaling [[concepts/vla-models|VLA]] systems: the paper argues that robotics needs an **embodiment interface** that can retarget human motion and other behaviors into robot actions.

A newer direction appears in [[summaries/mu0-trace-world-model]], where $\mu_0$ reframes retargeting around **3D interaction traces** rather than raw pixels or embodiment-specific action labels. Instead of copying dense visual motion or directly predicting robot commands, it forecasts smooth 3D trajectories for salient interaction points such as objects, tools, hands, and contact regions. This yields a compact, embodiment-agnostic motion interface that can be paired with separate action experts for downstream robots. In this framing, retargeting becomes the translation from a reusable trace representation into the target embodiment’s control space.

The importance of this interface is reinforced by [[summaries/video2sim2real-dexterous-skills]], which shows that dexterous skill acquisition from a single human video is feasible only when raw motion is not copied directly. Instead, the system reconstructs a simulator-ready scene, identifies object-centric keyframes, and converts the demonstrated behavior into robot-specific configurations and motion plans that respect the target robot’s body and interaction constraints.

Cross-embodiment retargeting is also relevant beyond manipulation. In [[summaries/intentnav-spatial-object-nav]], IntentNav demonstrates that object navigation policies can be trained from human demonstrations by first extracting **human intent** rather than directly imitating raw trajectories. Its frontier-based labeling, BEV memory, and candidate-level VLM policy show that retargeting can apply to **search decisions and exploration strategy** as well as to motion. The key transfer is not only from human body to robot body, but from human exploration behavior to robot-executable navigation choices.

A newer direction appears in [[summaries/imac-motion-contact-images]], where iMaC (Image as Action Control) reframes retargeting itself as a visual-action problem. Rather than encoding actions as joint vectors or end-effector poses, iMaC treats raw visual images as native action representations for embodied world models. Its image-action encoder compresses target-driven images into action embeddings, and its dynamic world predictor learns future transitions conditioned on those image actions. This suggests a powerful retargeting pathway: instead of mapping a behavior into a robot-specific numeric action space, the system can preserve motion intent, contact geometry, and physical dynamics inside a visual action token that is more transferable across embodiments.

GEAR-VLA adds an important perspective by showing that retargeting is not only about converting demonstrations into robot control, but also about learning a **geometry-aware action representation** that can be shared across robot bodies. In [[summaries/gear-vla-geometry-actions]], the model uses coarse-to-fine action learning, latent action tokens, semantic-aligned 3D integration, and embodiment canonicalization to improve generalization to unseen objects and unseen embodiments. Its separation of embodiment-aware states from embodiment-invariant actions is especially relevant here: the body-specific details are pushed to the low-level interface, while the higher-level action semantics remain portable. This is a strong example of cross-embodiment retargeting implemented as a learned representation problem rather than only a trajectory conversion problem.

[[summaries/perceptive-motion-priors]] extends the idea to humanoid locomotion on uneven terrain. Perceptive BFM preserves raw kinematic motion references as the behavioral interface, then uses local terrain observations to adapt contacts, posture, and timing. Its terrain-conformal reference synthesis (TCRS) turns human motion clips into terrain-consistent references by constructing footholds, optimizing swing trajectories, reconstructing the root, repairing collisions, and running multi-point inverse kinematics. The resulting blind teacher-to-student transfer shows that retargeting can work as a perception-grounded correction layer: the system keeps the original motion prior but learns local adaptations only where the robot’s terrain, clearance, and contact timing differ from the human demonstration.

[[summaries/skill-grounding-refactoring]] broadens this picture by showing that cross-embodiment retargeting can also be framed as **code refactoring**. RECENT represents skills as executable code and adapts them to new embodiments by changing only the execution bindings that depend on the robot or environment, rather than regenerating the whole skill from scratch. This is especially important when large language models are unavailable and only [[small language models]] are practical. In this framing, the transferable core of the skill is its semantic control structure, while embodiment- and environment-specific details are localized in refactorable bindings. That perspective aligns closely with retargeting: the goal is not merely to copy behavior, but to preserve intent while systematically re-binding it to a new body and context.

EmbodiSteer introduces a closely related but distinct retargeting mechanism for visuomotor policies. In [[summaries/embodisteer-joint-guidance]], the method keeps policy learning in Cartesian space but steers inference-time diffusion sampling into the target robot’s joint space using forward kinematics and Jacobian-based updates. A whole-body collision-aware guidance step is applied after each denoising iteration, allowing the robot to preserve the learned end-effector behavior while avoiding self-collisions and other body-specific constraints. This is an important example of **training-free cross-embodiment deployment**: the policy itself remains embodiment-agnostic, but execution becomes embodiment-aware through joint-space guidance. The result is a practical bridge between transferable Cartesian policies and safe deployment on specific robots.

## Why it matters
Robots can learn from far more than direct robot teleoperation if behaviors can be translated across embodiments. Human demonstrations, internet video, simulation rollouts, and policies trained on one robot may contain rich task information, but they are not immediately usable by a different robot unless the system can map them into the new body’s control and constraint space.

Cross-embodiment retargeting helps address this gap by enabling:
- reuse of human demonstrations for robot training
- transfer between robots with different morphologies
- broader use of unstructured behavioral data
- better scaling of robot learning beyond narrow robot-specific datasets
- conversion of video demonstrations into simulator-ready and robot-executable skill representations
- transfer of high-level human intent into robot navigation and search policies
- preservation of motion intent and contact structure through visual action representations
- terrain-aware adaptation of motion priors for humanoid locomotion
- generalization through geometry-aware and embodiment-canonical action representations
- localized refactoring of skill code so only execution bindings change across embodiments [[summaries/skill-grounding-refactoring]]
- training-free deployment of Cartesian policies through joint-space guidance and collision-aware steering [[summaries/embodisteer-joint-guidance]]
- cross-embodiment transfer through compact 3D interaction traces that can feed downstream action experts [[summaries/mu0-trace-world-model]]

## Core challenge
Retargeting is difficult because different embodiments do not share the same:
- joint structure
- range of motion
- contact geometry
- balance constraints
- terrain interaction patterns
- action representation
- sensing and control bandwidth
- interaction dynamics with objects and the environment

A motion that is natural for a human may be impossible, unsafe, or inefficient for a robot unless it is transformed carefully. So the problem is not simple imitation; it is **semantic and physical translation across bodies**.

The Video2Sim2Real framework highlights this distinction especially clearly. It does not treat extracted robot motion as a reliable reference throughout execution. Instead, it uses object-centric supervision to recover the task-relevant structure of the demonstration, then refines the robot motion so that it achieves the desired environmental effect under the robot’s own constraints.

IntentNav shows a similar principle at the navigation level. Rather than trying to replay a human’s raw path, it infers the demonstrator’s likely search intent by looking ahead in the demonstration and labeling the frontier that best explains future behavior. The robot then acts over grounded candidate frontiers using BEV memory and egocentric visual cues. This makes retargeting less about matching a trajectory and more about preserving the **decision structure** of the task.

$\mu_0$ sharpens this same challenge into a representation problem. Its TraceExtract pipeline automatically turns diverse videos into training supervision by selecting keypoints, globally aligning traces, and pairing motion segments with hierarchical language captions. The resulting model predicts future 3D traces with B-spline control points, avoiding both dense pixel reconstruction and embodiment-specific action labels. In this view, retargeting is easier when the source behavior is first compressed into a stable trace representation that can be reused across robot bodies.

iMaC extends this logic to embodied world models. It argues that low-dimensional action vectors are too restrictive for complex physical interaction and cross-embodiment generalization. By turning images into action tokens, iMaC offers a way to encode motion intent, interaction geometry, and subtle dynamics in a representation that can serve as a more universal control interface. In this framing, retargeting may happen through a learned visual-action space rather than through explicit kinematic remapping.

GEAR-VLA pushes the same idea toward generalizable manipulation: it argues that many VLA failures come from the lack of a unified geometry-aware manipulation representation, which leaves systems vulnerable to low-level trajectory supervision, misaligned 3D features, and embodiment differences. Its embodiment canonicalization is a practical answer to retargeting: embodied states can remain robot-aware, but the action representation itself is made invariant enough to transfer across robots.

Perceptive BFM adds a complementary terrain-aware view: the retargeting problem is not only about body mismatch, but about environmental mismatch. A human motion may specify the intended behavior, but it does not specify the footholds, body height, clearance, or contact timing required by the robot’s local terrain. The model addresses this by using perception to adapt the motion prior rather than replacing it, which suggests that retargeting must often be **terrain-conformal** as well as embodiment-conformal.

RECENT adds a code-centric version of the same challenge. Instead of thinking about retargeting as trajectory conversion, it treats a skill as structured code whose semantics should remain stable while only the environment-specific bindings are rewritten. This mirrors the robotics view that the useful part of a demonstration is not the surface form of the action, but the reusable control logic underneath. In both cases, the adaptation burden is reduced by isolating what should stay invariant from what must be rebound to the target embodiment.

EmbodiSteer highlights a different but complementary solution to the embodiment mismatch problem: rather than changing the learned policy, it changes the execution geometry at inference time. By lifting Cartesian policies into joint space and applying collision-aware guidance after each denoising step, it preserves the learned task while making the resulting motion compatible with the robot’s body. This shows that retargeting can happen not only in the data, representation, or training stages, but also in the sampling and deployment stages.

## Relation to robot learning
In the framing of [[summaries/beyond-vla-world-models]], cross-embodiment retargeting is part of a larger stack of interfaces needed for generalist robot intelligence:
- **[[concepts/data-interfaces|Data interfaces]]**: turn raw behavior into supervised signals
- **Cross-embodiment retargeting**: map behavior to the target robot body
- **[[concepts/world-models|World-model interfaces]]**: support physics-aware reasoning
- **[[concepts/reward-modelling|Reward interfaces]]**: infer progress and success from observation and language

Together, these components would let robots learn not only from robot demonstrations, but from human motion, simulation, and other physical-world data.

Video2Sim2Real adds an important implementation perspective to this stack. It shows that effective cross-embodiment retargeting often needs multiple stages:
1. reconstructing a simulator-ready digital twin from video,
2. extracting robot and object motion priors,
3. anchoring the policy in object-centric keyframes,
4. recalibrating robot configurations from noisy real-world point clouds,
5. using residual RL for local finger-level adaptation,
6. planning collision-aware motion for novel object layouts.

IntentNav suggests an analogous multi-stage structure for navigation:
1. infer human intent from demonstration lookahead,
2. represent the scene as explored space, unexplored frontiers, and trajectory history,
3. ground candidates in both BEV memory and egocentric semantics,
4. select among candidates with a VLM policy,
5. train with an intent-aligned objective,
6. transfer the resulting interface zero-shot across wheeled, quadruped, and humanoid robots.

$\mu_0$ suggests a complementary architecture for cross-embodiment transfer:
1. extract 3D interaction traces from diverse videos,
2. align salient motion segments globally,
3. attach hierarchical captions to the traces,
4. pretrain a frozen trace model with a vision-language backbone and modular trace expert,
5. predict future traces as smooth B-spline trajectories,
6. pair the reusable trace interface with downstream action experts for specific robots.

iMaC suggests another architecture for embodied world models:
1. encode a target visual image as an action token,
2. learn a compact action embedding that preserves motion and contact intent,
3. condition a world predictor on the action token,
4. forecast future states under the chosen visual action,
5. use the learned representation for closed-loop control across different embodiments.

GEAR-VLA adds a manipulation-centric version of this pipeline:
1. learn embodied action semantics through multi-source pretraining,
2. connect those semantics to continuous control via latent action tokens,
3. align 3D spatial features with the VLA representation,
4. freeze the original VLM-aligned visual pathway to preserve semantic grounding,
5. canonicalize embodiments so differences remain localized to the low-level interface,
6. evaluate transfer on unseen objects and unseen robots.

Perceptive BFM adds a locomotion-centric version of the same logic:
1. keep raw human motion as the behavioral reference,
2. synthesize terrain-conformal supervision from the clip,
3. train a terrain-aware teacher on adapted references,
4. distill the behavior into a raw-reference student,
5. inject terrain features through residual pathways,
6. preserve the motion-tracking prior while learning local corrections only when needed.

RECENT adds a skill-grounding version of the same pipeline:
1. encode the skill as executable code,
2. preserve the semantic control structure,
3. identify environment- and embodiment-specific bindings,
4. refactor only the local bindings rather than regenerating the whole program,
5. deploy the adapted skill with a small language model,
6. reuse the same semantic intent across new embodiments and environments.

EmbodiSteer adds a deployment-centric version of the same pipeline:
1. learn a Cartesian visuomotor policy that is not tied to a specific robot body,
2. lift inference into the target robot’s joint space,
3. update the sampled trajectory via forward kinematics and Jacobian-based corrections,
4. apply collision-aware guidance after each denoising step,
5. preserve the learned end-effector behavior,
6. reduce collision risk and improve success without retraining.

This makes retargeting not just a geometric mapping problem, but a full embodied learning pipeline for both manipulation and navigation, with an additional terrain-adaptation layer for locomotion, a refactoring layer for executable skills, a trace-based abstraction layer for reusable 3D interaction signals, and an inference-time guidance layer for safe zero-shot deployment.

## Key implications
- Retargeting expands the supply of usable training data.
- It makes human and multi-agent behavior more valuable for robot learning.
- It supports the paper’s broader claim that robotics needs infrastructure for converting unstructured physical data into grounded supervision.
- It suggests that robust retargeting must handle both embodiment mismatch and perception noise, especially for dexterous manipulation, object navigation, and uneven-terrain locomotion.
- It can preserve higher-level intent even when low-level trajectories are not directly reusable.
- It may be implemented more flexibly through image-based action tokens, geometry-aware action representations, and embodied world models rather than only through explicit numeric action remapping.
- It benefits from separating embodiment-specific state from embodiment-invariant action semantics, as in [[summaries/gear-vla-geometry-actions]].
- It may also require terrain-conformal adaptation of footholds, posture, and timing, as shown in [[summaries/perceptive-motion-priors]].
- It can be extended to executable skills by preserving program semantics and refactoring only embodiment-specific bindings, as in [[summaries/skill-grounding-refactoring]].
- It can be deployed without retraining by steering sampling directly in the target robot’s joint space, as in [[summaries/embodisteer-joint-guidance]].
- It may become simpler when behaviors are first compressed into reusable 3D traces, as in [[summaries/mu0-trace-world-model]].

## Related concepts
- [[summaries/beyond-vla-world-models]]
- [[summaries/video2sim2real-dexterous-skills]]
- [[summaries/intentnav-spatial-object-nav]]
- [[summaries/imac-motion-contact-images]]
- [[summaries/gear-vla-geometry-actions]]
- [[summaries/perceptive-motion-priors]]
- [[summaries/skill-grounding-refactoring]]
- [[summaries/embodisteer-joint-guidance]]
- [[summaries/mu0-trace-world-model]]
- [[concepts/vla-models|VLA models]]
- [[concepts/world-models|world models]]
- [[concepts/physical-general-intelligence|physical general intelligence]]
- [[concepts/robot-foundation-models|robot foundation models]]
- [[concepts/dexterous-manipulation]]
- [[concepts/sim-to-real-transfer]]
- [[concepts/embodiment-gap]]
- [[concepts/object-navigation]]
- [[concepts/human-demonstrations]]
- [[concepts/bev-memory]]
- [[concepts/vlm-policy]]
- [[concepts/zero-shot-transfer]]
- [[concepts/embodied-world-models]]
- [[concepts/action-representation]]
- [[concepts/visual-control]]
- [[concepts/cross-embodiment-generalization]]
- [[concepts/geometry-aware-action-representations]]
- [[concepts/embodiment-canonicalization]]
- [[concepts/3d-grounded-robot-policy-learning]]
- [[concepts/terrain-aware-control]]
- [[concepts/motion-priors]]
- [[concepts/locomotion-control]]
- [[concepts/code-as-policies]]
- [[concepts/skill-grounding]]
- [[concepts/small-language-models]]
- [[concepts/joint-space-guidance]]
- [[concepts/collision-aware-control]]

See also: [[summaries/embodied-trajectory-coupled-vlas]]

See also: [[summaries/egoprimo-motion-control]]

See also: [[summaries/labvla-lab-grounding]]