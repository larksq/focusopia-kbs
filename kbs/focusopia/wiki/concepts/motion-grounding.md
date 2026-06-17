---
sources: [summaries/mu0-trace-world-model.md, summaries/genhoi-contact-imitation.md, summaries/ea-wm-manipulation-grounding.md, summaries/g-mapp-reactive-motion.md, summaries/sparc-spatial-annotations.md, summaries/videomdm-2d-supervision.md, summaries/egoprimo-motion-control.md, summaries/perceptive-motion-priors.md, summaries/structured-driving-retrieval.md, summaries/gear-vla-geometry-actions.md, summaries/motionwam-world-action-models.md, summaries/end-using-reinforcement-learning.md, summaries/diffusion-behavior-discovery.md, summaries/imac-motion-contact-images.md, summaries/crossing-intention-vlm.md, summaries/attention-guided-safety-filter.md, summaries/simple-loco-manipulation.md, summaries/prediction-over-reconstruction-latents.md, summaries/clasp-skill-composition.md, summaries/memoryvla-temporal-memory.md, summaries/pre-imagined-milestone-recovery.md, summaries/intentnav-spatial-object-nav.md, summaries/c3ache-chunk-cache.md, summaries/motionvla-geometric-motion.md]
brief: Motion grounding aligns temporal evidence with physically coherent motion for control.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2071
focusopia_cluster_tags:
  - focusopia/cluster/motion-grounding-2071
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/motion-grounding-2071
---

# Motion Grounding

## Definition
Motion grounding is the practice of conditioning robot and agent decision-making on motion-consistent evidence rather than on raw frame history alone. The goal is to ensure that temporal context used by a [[concepts/vision-language-action-models|vision-language-action model]] reflects physically coherent motion that can support stable control, cross-embodiment transfer, downstream reasoning, retrieval of motion-centric events, and reliable planning.

In robotics and driving, motion grounding is not just about keeping more history. It is about representing the motion that connects observations in a way that stays aligned with dynamics, geometry, task-relevant intent, and the constraints of the system's local world.

## Why it matters
In robot VLA systems, adding more history, depth, or 4D features does not automatically improve performance. If temporal evidence is inconsistent or poorly aligned with the underlying dynamics, it can cause:

- geometric drift
- fragmented temporal cues
- unstable action generation
- weak higher-level reasoning about what will happen next
- poor transfer across robot embodiments
- missed motion-centric events during retrieval
- unreliable planning when imagined futures are not checked against task progress

Motion grounding addresses this by making the memory, supervision, retrieval, or verification signal itself physically meaningful.

## Core idea
The key principle is: a model should not just remember past observations; it should remember the motion that connects them.

This means temporal context is represented as trajectory-like, event-grounded, or adaptation-aware information that is:

- compact
- time-continuous
- directly relevant to control
- grounded in recent observation history
- useful for anticipating intent, not only replaying appearance
- robust to mismatches between language descriptions and actual motion
- compatible with robot-centric perception and terrain constraints
- usable as a reusable behavioral prior
- verifiable against task-specific progress signals
- able to support motion-imitation pipelines that derive control priors from generated or observed interaction evidence

In practice, motion grounding often sits between raw perception and action generation, turning visual history into a form that better supports policy learning, retrieval, planning, motion supervision, and imitation from video.

## How motion grounding is used
Motion grounding can appear in different forms across robot learning, prediction, generation, retrieval, and planning systems:

1. **Motion-history interfaces** — past-only observations are converted into trajectory-like memory tokens.
2. **Trajectory-grounded retrieval** — current visual tokens query motion evidence that encodes how the scene is changing.
3. **Context fusion** — ego motion, vehicle motion, gaze, or other signals are combined with visual input to improve prediction.
4. **Grounded supervision** — the model is trained so its temporal evidence remains aligned with motion structure rather than incidental frame correlations.
5. **Geometry-aware action representations** — action semantics are connected to geometry so motion evidence can be expressed in a control-friendly latent space.
6. **Structured event retrieval** — rule-like event definitions are calibrated against data so motion queries can be answered even when text descriptions are incomplete.
7. **Terrain-aware adaptation** — motion priors are preserved as the behavioral interface while local terrain perception adjusts contacts, posture, and timing.
8. **Egocentric motion priors** — egocentric human demonstrations are learned as interactive priors that can reconstruct, generate, and forecast whole-body motion from language and vision.
9. **2D-supervised 3D motion learning** — 3D motion priors are learned from accurate 2D poses, using reprojection-based supervision instead of full 3D ground truth.
10. **Reliability-calibrated spatial annotation** — robot demonstrations are labeled with bounding boxes, object trajectories, and phase labels while also estimating annotation reliability, so motion supervision can be scaled without blindly trusting detector confidence.
11. **Event-aware world-model verification** — imagined futures are decoded into structured events and scored for task progress, feasibility, and uncertainty before being used for planning.
12. **Contact-aware video imitation** — generated interaction videos are converted into contact constraints and reference trajectories that can guide humanoid execution without task-specific training.

## Motion grounding as supervision, not only memory
A useful extension of the concept is that motion grounding can also describe how motion priors are *trained*, not just how they are *retrieved*.

The document [[summaries/videomdm-2d-supervision]] shows that a 3D human motion model can be trained from monocular video using only accurate 2D keypoints. In that setup:

- a pretrained 2D-to-3D lifter provides approximate 3D pose sequences as a noisy teacher,
- those sequences are diffused and denoised in 3D,
- the prediction is reprojected into 2D,
- and the model is supervised against the accurate keypoints.

Under mild assumptions, the paper shows that a depth-weighted 2D reprojection loss is equivalent in expectation to direct 3D supervision. It also adapts 3D motion regularizers such as velocity consistency and over-parameterized representation alignment to the 2D setting.

This is an important motion-grounding pattern because it grounds a 3D motion representation in reliable 2D evidence rather than in explicit 3D labels. In other words, the model learns a coherent 3D motion manifold from 2D supervision that is physically anchored but label-efficient.

## Motion grounding as terrain-aware adaptation
The document [[summaries/perceptive-motion-priors]] extends motion grounding to humanoid behavior on uneven or mismatched terrain. It shows that a human motion prior can express intent, but still fail to specify the footholds, body clearance, root height, and contact timing needed for the robot's actual environment.

This leads to a more specific formulation of motion grounding:

- the motion prior is kept as a reusable behavioral reference,
- perception supplies robot-centric environmental context,
- and the policy adapts the reference into a terrain-consistent action plan.

The proposed **Perceptive Behavior Foundation Model** does this through **terrain-conformal reference synthesis (TCRS)**, which converts human locomotion clips into terrain-consistent supervision using:

- contact-aware foothold construction
- foot-geometry-aware swing optimization
- support-aware root reconstruction
- collision repair
- multi-point inverse kinematics

A blind adapted-reference teacher is trained on these terrain-conformal references, then distilled into a raw-reference student using target-frame action alignment. The deployed student is an identity-gated Transformer tracker whose terrain features enter through residual pathways so the motion-tracking prior is preserved and local corrections are learned only when needed.

This makes motion grounding not only a memory problem, but also a *reference adaptation* problem: the model must ground a motion prior in the robot's immediate physical world.

## Motion grounding as reliable annotation generation
The document [[summaries/sparc-spatial-annotations]] adds a data-centric view of motion grounding. SPARC, or **Spatial Annotations from Robot Demonstrations with Reliability Calibration**, automatically labels robot demonstrations with structured spatial annotations and assigns each annotation a reliability score.

This is relevant because motion grounding depends on trustworthy motion-linked supervision. SPARC addresses a common failure mode in large-scale robotic data pipelines: detector confidence is not well calibrated for annotation correctness. Instead of relying on raw confidence, SPARC uses spatio-temporal structure in robot tasks to estimate annotation reliability and keep more useful samples at high precision.

Key implications for motion grounding:

- **structured labels matter** — bounding boxes, object trajectories, and phase labels are motion-bearing supervision signals
- **reliability matters** — motion grounding improves when the system knows which labels are trustworthy
- **spatio-temporal context matters** — the structure of demonstrations can be used to rank and filter annotation quality
- **data scale matters** — calibration lets systems retain more samples instead of discarding useful but uncertain examples

SPARC also introduces **IA-Bench**, a benchmark for interaction-aware object grounding in robot demonstrations. On 1.7k human-annotated demonstrations, SPARC outperforms detection-only baselines in localization accuracy and retains about three times more samples at high-precision operating points. Models finetuned on SPARC annotations reach strong object-grounding, pointing, and broader spatial-reasoning performance, and policies trained on these annotations improve in cluttered, visually ambiguous real-world scenes.

This makes SPARC a strong example of motion grounding as **reliable spatial supervision**: the system does not merely infer motion-aligned labels, it also estimates how much those labels should be trusted.

## Motion grounding as event-aware verification
The document [[summaries/ea-wm-manipulation-grounding]] extends motion grounding from representation and supervision into planning-time verification. EA-WM, or **Event-Aware World Models with Task-Specification Grounding for Long-Horizon Manipulation**, argues that pretrained-feature world models are useful for robot imagination, but visual prediction alone does not tell whether an imagined future satisfies task-relevant events.

EA-WM adds a task-grounded event layer on top of frozen visual-feature dynamics:

- candidate futures are rolled out in pretrained visual-feature space,
- those futures are decoded into structured event states,
- and the results are scored using task-progress, semantic-consistency, physical-feasibility, and uncertainty terms.

This verifier can guide sampling-based planning, gate candidate actions, and in the LIBERO wine-rack setting, select among PPO-generated proposals.

This adds an important planning-side interpretation of motion grounding:

- motion evidence must be tied to **predicate-level events**, not only latent trajectories,
- imagined futures must be checked against **task specifications**,
- and a good motion representation is one that can support **verification**, not just prediction.

EA-WM shows that motion grounding can make world-model futures more interpretable and more aligned with task progress across navigation, deformable-object manipulation, wall-constrained tasks, and language-described manipulation.

## Motion grounding in MotionVLA
The document [[summaries/motionvla-geometric-motion]] introduces MotionVLA, which operationalizes motion grounding through a motion-history interface. In that design:

1. A short past-only video window is converted into trajectory-field tokens.
2. Current visual tokens query this motion history.
3. Retrieved motion evidence is recoupled into the VLA stream under trajectory-grounded supervision.

This makes motion grounding an explicit mechanism rather than an implicit assumption.

## Motion grounding in GEAR-VLA
The document [[summaries/gear-vla-geometry-actions]] extends the motion-grounding idea in a broader manipulation framework by arguing that generalizable robot policy learning needs a unified geometry-aware action representation.

GEAR-VLA strengthens motion grounding in three important ways:

- **Coarse-to-fine action learning** — multi-source embodied pretraining first teaches embodied reasoning and discrete action understanding before latent action tokens connect semantics to a continuous-action expert.
- **Semantic-aligned 3D integration** — a trainable 3D spatial backbone is aligned with the VLA representation while the original VLM-aligned visual pathway stays frozen, improving geometric grounding.
- **Embodiment canonicalization** — embodiment-aware states and embodiment-invariant actions keep robot-specific variation at the low-level interface, making motion evidence more transferable across robots.

This suggests that motion grounding is not only about temporal coherence, but also about aligning motion with 3D geometry and embodiment structure. In other words, motion evidence is most useful when it is both physically coherent and representation-compatible across robots.

GEAR-VLA’s results on LIBERO, zero-shot LIBERO-Plus, RoboTwin 2.0, AgileX, LDT-01, and universal grasping indicate that geometry-aware motion representations can improve generalization to unseen objects and unseen embodiments.

## Motion grounding in egocentric intent decoding
The document [[summaries/crossing-intention-vlm]] extends the idea beyond manipulation into traffic-safety prediction. It studies pedestrian crossing intention from short egocentric clips using vision-language models and shows that motion-aware context improves prediction.

Key takeaways from that work:

- The task is framed as closed-ended visual question answering over egocentric video.
- Zero-shot VLMs perform above random but show limited higher-level traffic reasoning.
- Parameter-efficient fine-tuning substantially improves accuracy.
- Adding contextual cues such as **ego motion**, **vehicle motion**, and **eye gaze** improves performance further.
- A fine-tuned Qwen3-VL-2B guided by eye gaze and ego motion achieves a 14.5% accuracy improvement over a specialized transformer baseline.

This suggests motion grounding is useful not only for action generation, but also for intent decoding in safety-critical settings where the model must infer what other agents are likely to do next.

## Motion grounding in structured driving retrieval
The document [[summaries/structured-driving-retrieval]] shows that motion grounding also matters for **retrieval**, not just prediction or control. In driving video search, the most important targets are often dynamic events such as cut-ins and hard braking, but these are easy to miss with plain vision-language or keyword matching because the relevant motion may not be explicitly named.

The proposed STRIVE-D framework addresses this by using **weakly labeled in-domain videos** to calibrate when a rule is reliable, adapt rules that mismatch observed data, and fuse calibrated rule scores with learned retrieval signals.

This adds an important retrieval-side interpretation of motion grounding:

- motion can be encoded as a **structured event rule** rather than only a latent temporal representation,
- the rule must be **calibrated to the data distribution** to remain trustworthy,
- and the final system should combine **motion-aware rules** with semantic retrieval to improve top-level search accuracy.

In this setting, motion grounding means that retrieval is anchored in event dynamics, not just lexical overlap or appearance similarity.

## Motion grounding in EgoPriMo
The document [[summaries/egoprimo-motion-control]] adds an egocentric humanoid-control perspective to motion grounding. EgoPriMo learns an **egocentric motion prior** from human demonstrations and uses egocentric observations plus text to reconstruct, generate, and forecast SMPL-based full-body motion.

This expands motion grounding in three ways:

- **Language as high-level guidance** — the text prompt specifies intent or task context without fully specifying the motion.
- **Unified multi-task motion modeling** — one checkpoint handles reconstruction, generation, and forecasting through a Triple-stream DiT.
- **Interactive humanoid execution** — the generated motion can be transferred to a Unitree humanoid controller, showing that the grounded motion prior is actionable, not just descriptive.

EgoPriMo’s task-conditioning masks are especially relevant to motion grounding because they route different tasks and missing-modality cases through the same model. This suggests that a grounded motion prior should be robust to incomplete evidence while still preserving motion structure across tasks.

The result is a practical form of motion grounding for humanoids: egocentric vision and language jointly anchor a reusable motion prior that can support both prediction and control.

## Motion grounding in GenHOI
The document [[summaries/genhoi-contact-imitation]] extends motion grounding to contact-rich humanoid-object interaction through generated video imitation. GenHOI shows that a humanoid can perform diverse object-interaction tasks in a zero-shot manner by imitating a single generated video, without task-specific training or physical demonstration data.

The pipeline is notable because it grounds motion through **visual interaction evidence** rather than direct supervision:

- the robot-object scene is reconstructed in simulation,
- a first-frame image and language instruction condition a generated task video,
- the video is analyzed to detect interaction-relevant contact events,
- hand-object contact regions are converted into object-centric geometric constraints,
- and the recovered trajectory is refined, smoothed, and adapted to unseen robot-object relative poses.

This is an especially strong motion-grounding example because it converts appearance-level generation into physically grounded constraints:

- **contact events** identify when motion becomes interaction-relevant,
- **contact regions** localize where force transfer should happen,
- **object-centric constraints** translate visual cues into optimization priors,
- **trajectory refinement** resolves the scale ambiguity of 2D video generation,
- and **closed-loop tracking control** turns the grounded plan into execution.

GenHOI validates the approach on box grasping, asymmetric bimanual chair carrying, table lifting from below, and cylindrical-object enveloping. This suggests that motion grounding can be derived from generated videos as well as from demonstrations, and that the most useful motion signal for humanoid manipulation may be one that is contact-aware, object-centric, and transferable to unseen poses.

## Key properties
Motion grounding emphasizes:

- **physical coherence** — the representation should match actual motion structure
- **trajectory relevance** — the memory should support action execution or intent prediction
- **temporal continuity** — evidence should not be treated as disconnected frames
- **control utility** — the representation should help the policy act more smoothly and directly
- **predictive value** — the motion signal should support anticipation of future behavior
- **geometry alignment** — motion should be consistent with 3D spatial structure
- **embodiment robustness** — the representation should transfer across robot forms when possible
- **terrain awareness** — motion priors should adapt to robot-centric obstacles, footholds, and support conditions
- **event reliability** — motion rules should be calibrated before being used for retrieval or safety validation
- **egocentric controllability** — motion priors should be learnable from first-person observations and usable for interactive humanoid control
- **label-efficient 3D learning** — coherent 3D motion can be learned from only 2D supervision without requiring full 3D ground truth
- **annotation reliability** — motion-linked labels should carry a usable confidence or reliability estimate, not just a detector score
- **task-specification grounding** — imagined motion should be checked against event-level progress criteria before execution
- **contact awareness** — interaction-rich motion should encode where and when object contact occurs
- **video-to-control transfer** — generated or observed videos can be converted into contact-aware constraints for execution

## Observed benefits
Across MotionVLA-style control, geometry-aware manipulation, perceptive terrain adaptation, egocentric intent decoding, structured driving retrieval, 2D-supervised 3D motion learning, reliable spatial annotation, event-aware world-model verification, egocentric humanoid motion generation, and contact-aware video imitation, motion-grounded memory and supervision can improve:

- long-horizon manipulation
- action smoothness
- execution directness
- policy stability
- terrain-consistent humanoid behavior
- traffic-intention prediction
- higher-level reasoning from temporal context
- generalization to unseen objects
- transfer across robot embodiments
- retrieval of dynamic driving events such as cut-ins and hard braking
- top-1 accuracy in motion-centric video search
- reconstruction, generation, and forecasting of whole-body motion from egocentric inputs
- interactive control of humanoid robots from grounded motion priors
- 3D motion generation from only 2D pose supervision
- learning motion priors from weakly labeled video data
- scalable spatial annotation with fewer noisy labels
- better object grounding and pointing from robot demonstrations
- planning-time verification of imagined futures against task progress
- better selection among candidate manipulation actions
- improved interpretability of world-model rollouts
- zero-shot humanoid object interaction from generated video imitation
- contact-aware manipulation of novel objects and poses

These results suggest that the best temporal memory or motion supervision for robotics and driving is not merely richer context, but better-aligned motion evidence.

## Related concepts
- [[concepts/temporal-representation]]
- [[concepts/trajectory-representation]]
- [[concepts/vision-language-action-models]]
- [[concepts/robot-vla]]
- [[concepts/physical-general-intelligence]]
- [[concepts/egocentric-vision]]
- [[concepts/traffic-intention-prediction]]
- [[concepts/vision-language-models]]
- [[concepts/context-aware-prediction]]
- [[concepts/geometry-aware-action-representations]]
- [[concepts/cross-embodiment-transfer]]
- [[concepts/3d-grounded-robot-policy-learning]]
- [[concepts/coarse-to-fine-policy-learning]]
- [[concepts/video-retrieval]]
- [[concepts/structured-grounding]]
- [[concepts/autonomous-driving-safety]]
- [[concepts/weak-supervision]]
- [[concepts/driving-video-retrieval]]
- [[concepts/terrain-aware-control]]
- [[concepts/humanoid-control]]
- [[concepts/egocentric-motion-priors]]
- [[concepts/3d-human-motion-generation]]
- [[concepts/2d-supervision]]
- [[concepts/spatial-annotations]]
- [[concepts/reliability-calibration]]
- [[concepts/object-grounding]]
- [[concepts/robot-demonstrations]]
- [[concepts/embodied-foundation-models]]
- [[concepts/world-models]]
- [[concepts/task-grounding]]
- [[concepts/long-horizon-manipulation]]
- [[concepts/physical-feasibility]]
- [[concepts/verification-based-planning]]
- [[concepts/contact-aware-manipulation]]
- [[concepts/video-imitation]]
- [[concepts/zero-shot-manipulation]]

## See also
- [[summaries/c3ache-chunk-cache]]
- [[summaries/intentnav-spatial-object-nav]]
- [[summaries/pre-imagined-milestone-recovery]]
- [[summaries/memoryvla-temporal-memory]]
- [[summaries/clasp-skill-composition]]
- [[summaries/prediction-over-reconstruction-lats]]
- [[summaries/simple-loco-manipulation]]
- [[summaries/attention-guided-safety-filter]]
- [[summaries/motionvla-geometric-motion]]
- [[summaries/crossing-intention-vlm]]
- [[summaries/imac-motion-contact-images]]
- [[summaries/diffusion-behavior-discovery]]
- [[summaries/end-using-reinforcement-learning]]
- [[summaries/motionwam-world-action-models]]
- [[summaries/gear-vla-geometry-actions]]
- [[summaries/structured-driving-retrieval]]
- [[summaries/perceptive-motion-priors]]
- [[summaries/egoprimo-motion-control]]
- [[summaries/videomdm-2d-supervision]]
- [[summaries/sparc-spatial-annotations]]
- [[summaries/ea-wm-manipulation-grounding]]
- [[summaries/genhoi-contact-imitation]]

See also: [[summaries/g-mapp-reactive-motion]]

See also: [[summaries/mu0-trace-world-model]]