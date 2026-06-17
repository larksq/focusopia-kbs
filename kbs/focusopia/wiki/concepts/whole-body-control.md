---
sources: [summaries/genhoi-contact-imitation.md, summaries/g-mapp-reactive-motion.md, summaries/serf-feature-map.md, summaries/embodisteer-joint-guidance.md, summaries/egoprimo-motion-control.md, summaries/torl-vla-tactile-rl.md, summaries/perceptive-motion-priors.md, summaries/dexpie-policy-improvement.md, summaries/curriculum-superbike-racing-rl.md, summaries/gear-vla-geometry-actions.md, summaries/latent-based-robotic-manipulation.md, summaries/motionwam-world-action-models.md, summaries/oasis-humanoid-loco-manipulation.md, summaries/simple-loco-manipulation.md, summaries/motionvla-geometric-motion.md, summaries/video2sim2real-dexterous-skills.md, summaries/probeact-failure-recovery.md, summaries/volo-orchestrator.md, summaries/beyond-vla-world-models.md, summaries/ai-agents-autonomy-and-verification-source-22c411d3f62.md]
brief: Coordinated full-body robot control that balances motion, force, contact, and stability.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/verification-2216
  - focusopia/cluster/look-ahead-2242
---

# Whole-Body Control

Whole-body control is a robotics control approach that coordinates many parts of a robot at once—such as arms, legs, torso, joints, actuators, contacts, and balance systems—to complete a task safely and stably. Instead of optimizing only one end-effector or a single joint trajectory, it treats the robot as a coupled physical system whose motions, forces, and balance must work together.

In humanoid robotics, whole-body control is increasingly the foundation for moving from isolated skills to integrated behaviors such as walking while reaching, manipulating while balancing, and adapting motion to terrain, payloads, and scene constraints. It also provides the execution layer for newer [[concepts/vision-language-action-models]], [[concepts/world-action-models]], and motion-prior systems that need to turn high-level intent into physically feasible motion.

## Core idea

In whole-body control, the controller considers:

- **Posture and balance**
- **Force distribution**
- **Contact dynamics**
- **Center of mass shifts**
- **Joint and actuator limits**
- **Task execution under load**
- **Full-body coordination across locomotion and manipulation**
- **Terrain and environment constraints that change how a reference motion must be realized**
- **Contact-aware adaptation of motions recovered from simulation, video, or demonstrations**

This is especially important for robots that must manipulate heavy, awkward, or changing objects, or that must maintain stability while moving multiple body segments simultaneously.

A related modern angle is to keep the policy itself embodiment-agnostic while adding embodiment-aware guidance at execution time. [[summaries/embodisteer-joint-guidance]] shows this clearly: EmbodiSteer preserves Cartesian visuomotor learning, then lifts inference-time diffusion sampling into joint space with forward kinematics and Jacobian-based updates so the target robot can avoid whole-body collisions without retraining. That is a useful pattern for whole-body control because it inserts body-aware coordination after learning rather than requiring a different policy for every robot.

Another emerging pattern is to use generated media as a planning prior. [[summaries/genhoi-contact-imitation]] introduces GenHOI, which reconstructs a robot-object scene in simulation, generates a task-oriented interaction video from a rendered first frame and language command, and then extracts contact events and hand-object contact regions from that video. Those cues are converted into object-centric geometric constraints that refine a reference trajectory before execution. This shows a different but related whole-body control strategy: use visual generation to propose interaction structure, then ground it through contact-aware optimization and closed-loop tracking.

## Why it matters

Whole-body control makes it possible for a robot to:

- lift heavy objects without tipping or overloading joints
- coordinate multiple limbs or body segments smoothly
- adapt to shifting loads and contact conditions
- execute locomotion and manipulation as one integrated behavior
- translate learned behaviors from simulation into physical reality
- reuse broad motion priors while adapting them to the robot's immediate surroundings
- steer embodiment-agnostic policies toward safe, robot-specific execution
- turn video- or demonstration-derived motion into physically valid trajectories

It is closely connected to [[concepts/simulation-to-real-transfer]], because a controller that models the whole robot and its load interactions is more likely to work outside simulation.

It is also central to zero-shot cross-embodiment deployment: instead of retraining a policy for each robot body, methods like EmbodiSteer guide the same learned behavior through the target robot's joint space and collision constraints. GenHOI extends this logic to humanoid-object interaction by using contact-aware priors extracted from generated videos to adapt a single reference trajectory to unseen robot-object relative poses. That makes whole-body control a practical interface between broad policy generalization and safe physical execution.

Whole-body control also underpins [[concepts/robot-benchmarks]] for humanoids, where success depends on evaluating complete-body behavior rather than isolated arm or leg skills.

## Whole-body control for humanoid loco-manipulation

Modern humanoid systems increasingly need to combine walking, balancing, reaching, grasping, and object interaction in a single policy. This setting is often called [[concepts/humanoid-loco-manipulation]]. In such tasks, splitting the robot into separate upper-body and lower-body controllers can create mismatched action spaces and limit what the robot can physically do.

The SIMPLE benchmark in [[summaries/simple-loco-manipulation]] shows why whole-body control matters for modern humanoids. SIMPLE focuses on humanoid loco-manipulation tasks that combine movement and manipulation in contact-rich, physically constrained settings.

SIMPLE is notable because it couples:

- **MuJoCo** for accurate contact-rich dynamics
- **IsaacSim** for photorealistic rendering
- **60 diverse whole-body tasks**
- **50 indoor scenes**
- **1,000+ object assets**
- **motion-planning-based trajectory generation**
- **low-latency VR teleoperation** for scalable data collection

That setup reflects the core requirement of whole-body control: the robot must manage the full interaction between body motion, object handling, balance, and environmental contact.

GenHOI reinforces this point from a different angle. Rather than learning direct task-specific policies, it treats humanoid-object interaction as a contact-aware imitation problem, where a generated video supplies interaction structure and the controller turns that structure into executable motion. This is especially relevant for tasks such as box grasping, asymmetric bimanual chair carrying, table lifting from below, and cylindrical-object enveloping, where the robot must coordinate posture, reach, force, and balance around object contact.

The paper also reports that policy performance in simulation strongly correlates with real-world performance, and that policies trained on SIMPLE data can transfer zero-shot to physical humanoid robots under similar settings. That makes whole-body control not just a planning problem, but a practical foundation for reproducible humanoid learning and deployment.

## Whole-body control as a motion prior problem

A newer direction in whole-body control is to start from human motion priors and adapt them to robot-centric terrain rather than assuming the reference motion is already physically valid. [[summaries/perceptive-motion-priors]] introduces **Perceptive Behavior Foundation Model (Perceptive BFM)**, which keeps raw kinematic motion references as the behavioral interface but uses local terrain observations to adjust contacts, posture, and timing.

This reframes the problem from "track the reference exactly" to "preserve the behavior while making it feasible on the actual robot and terrain." The paper's **terrain-conformal reference synthesis (TCRS)** creates physically consistent supervision by:

- constructing contact-aware footholds
- optimizing swing motion with foot geometry in mind
- reconstructing the support-aware root trajectory
- repairing collisions
- applying multi-point inverse kinematics

The resulting training pipeline uses a blind adapted-reference teacher and distills its behavior into a raw-reference student through target-frame action alignment. The deployed policy is an **identity-gated Transformer tracker** with residual terrain features, designed to preserve motion-tracking priors and only introduce local corrections when necessary.

This makes Perceptive BFM especially relevant to [[concepts/humanoid-loco-manipulation]] and to future [[concepts/world-action-models]] or [[concepts/vision-language-action-models]] that must act in real environments with uneven terrain, clearance constraints, and contact timing requirements.

## EgoPriMo and egocentric humanoid motion control

[[summaries/egoprimo-motion-control]] extends this motion-prior perspective by learning an **egocentric motion prior** for humanoid robots. Rather than depending only on explicit task trajectories, EgoPriMo learns from egocentric human demonstrations and uses text as a high-level control signal for generating, reconstructing, and forecasting full-body motion.

Its key contribution for whole-body control is the idea that the robot can be driven by a unified prior over **SMPL-based full-body motion** while still conditioning on egocentric visual context and language. The model's **Triple-stream DiT** jointly models:

- body dynamics
- egocentric visual context
- text instructions

This is important because it shows a path from descriptive intent to physically coordinated motion without reducing the problem to a single end-effector target. The same checkpoint supports multiple tasks through task-conditioning masks, including reconstruction, generation, and forecasting, which is a strong match for whole-body control scenarios where the robot must handle missing modalities and changing context.

EgoPriMo also demonstrates that the generated motions can be executed on a **Unitree humanoid controller**, which makes the work directly relevant to practical whole-body execution rather than just offline motion synthesis. In this sense, EgoPriMo complements terrain-aware tracking systems like Perceptive BFM: one emphasizes adapting motion priors to terrain, while the other emphasizes learning an interactive egocentric prior that can be controlled by language and visual context.

## Whole-body control in learning-based robotics

Whole-body control increasingly appears inside learning-based systems, including:

- **imitation learning** from teleoperation or planned trajectories
- **large vision-language-action models** ([[concepts/vision-language-action-models]])
- **world action models** ([[concepts/world-action-models]])
- simulation-trained policies that must survive real-world contact and load variation
- motion-prior systems that adapt human demonstrations into robot-feasible actions
- embodiment-agnostic policies that need joint-space, collision-aware steering at inference time
- video-guided interaction synthesis that extracts contact structure before execution

In these systems, whole-body control provides the physical substrate that turns high-level instructions into stable, executable motion.

## MotionWAM and unified motion latents

The paper [[summaries/motionwam-world-action-models]] is a strong example of how whole-body control is evolving in humanoid policy learning. MotionWAM argues that the common hierarchical pattern—where a high-level manipulation policy controls the upper body while a low-level controller tracks coarse base commands—creates inconsistent action spaces and reduces the legs to simple balance-preserving locomotion.

Instead, MotionWAM uses a **unified motion latent** and predicts **whole-body motion tokens** that jointly cover:

- locomotion
- torso motion
- height regulation
- foot interaction
- hand manipulation

This design aligns closely with whole-body control because it treats the humanoid as a single coordinated system rather than a set of separately controlled subsystems. MotionWAM also conditions the policy on intermediate denoising features from a video world model, which helps make the approach fast enough for real-time humanoid loco-manipulation from a single egocentric camera.

The reported result is especially relevant to whole-body control: on nine real-world Unitree G1 tasks, MotionWAM runs in real time, outperforms VLA baselines fine-tuned on the same demonstrations by more than 30% in overall success rate, and enables task-driven foot interaction that decoupled upper-lower policies cannot reach. That suggests that whole-body control is becoming a central target for [[concepts/world-action-models]] as well as for classic optimization-based controllers.

## Example from the source document

In [[summaries/ai-agents-autonomy-and-verification-source-22c411d3f62]], IEEE Spectrum describes Agility Robotics’ Digit learning to deadlift a 65-pound object. The key point is not the lift itself, but that the training process includes the object in simulation so the robot can account for:

- load distribution
- grip forces
- changes to the robot's center of mass
- resilience requirements for actuators and joints

The result is a dynamically balanced lift in the real world. That example shows whole-body control as a practical bridge between learning and physical execution.

## Typical challenges

Whole-body control is difficult because robot dynamics are highly coupled. A small change in one part of the body can affect balance or motion elsewhere. Common challenges include:

- balancing competing objectives
- handling uncertain contacts and payloads
- maintaining stability under perturbation
- ensuring motions remain feasible for hardware
- scaling from controlled tasks to diverse humanoid loco-manipulation settings
- collecting enough realistic data for learning-based policies
- adapting human motion priors to robot-centric terrain without losing the underlying behavior
- handling missing modalities or ambiguous instructions while still producing executable motion
- preserving learned behavior while adding joint-space guidance and collision avoidance at inference time
- extracting reliable contact structure from generated or observed videos

## Summary

Whole-body control is the discipline of making a robot act as an integrated mechanical system rather than a collection of independent parts. It is essential for demanding manipulation and locomotion tasks, especially humanoid loco-manipulation, and it becomes especially powerful when paired with simulation-based training, scalable benchmark design, robust real-world verification, terrain-aware adaptation of motion priors, egocentric motion generation systems like EgoPriMo, video-guided contact imitation like GenHOI, and inference-time joint-space steering methods like EmbodiSteer.

See also: [[summaries/beyond-vla-world-models]]

See also: [[summaries/volo-orchestrator]]

See also: [[summaries/probeact-failure-recovery]]

See also: [[summaries/video2sim2real-dexterous-skills]]

See also: [[summaries/motionvla-geometric-motion]]

See also: [[summaries/simple-loco-manipulation]]

See also: [[summaries/oasis-humanoid-loco-manipulation]]

See also: [[summaries/motionwam-world-action-models]]

See also: [[summaries/latent-based-robotic-manipulation]]

See also: [[summaries/gear-vla-geometry-actions]]

See also: [[summaries/curriculum-superbike-racing-rl]]

See also: [[summaries/dexpie-policy-improvement]]

See also: [[summaries/perceptive-motion-priors]]

See also: [[summaries/torl-vla-tactile-rl]]

See also: [[summaries/egoprimo-motion-control]]

See also: [[summaries/embodisteer-joint-guidance]]

See also: [[summaries/genhoi-contact-imitation]]

See also: [[summaries/serf-feature-map]]

See also: [[summaries/g-mapp-reactive-motion]]
