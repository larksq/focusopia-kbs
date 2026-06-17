---
sources: [summaries/mu0-trace-world-model.md, summaries/world-action-pilot.md, summaries/world-models-physical-ai.md, summaries/ea-wm-manipulation-grounding.md, summaries/g-mapp-reactive-motion.md, summaries/action-pretraining-robot-manipulation.md, summaries/modular-serving-multimodal-models.md, summaries/weaver-world-model.md, summaries/serf-feature-map.md, summaries/maskwam-prompting.md, summaries/personadrive-vla-agents.md, summaries/diffusion-transformer-av-world-action.md, summaries/real-time-autoregressive-policies.md, summaries/navwam-goal-navigation.md, summaries/repwam-action-tokenizers.md, summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation.md, summaries/skill-grounding-refactoring.md, summaries/egoprimo-motion-control.md, summaries/actprobe-failure-detection.md, summaries/dream-rich-robot-manipulation.md, summaries/ct-vam-vision-action-model.md, summaries/gear-vla-geometry-actions.md, summaries/deep-koopman-control.md, summaries/latent-based-robotic-manipulation.md, summaries/motionwam-world-action-models.md, summaries/echo-memory-action-worlds.md, summaries/imac-motion-contact-images.md, summaries/aha-wam-context-routing.md, summaries/simple-loco-manipulation.md, summaries/prediction-over-reconstruction-latents.md, summaries/memoryvla-temporal-memory.md, summaries/pre-imagined-milestone-recovery.md, summaries/synthicl-synthetic-imitation.md, summaries/omega-eva.md, summaries/c3ache-chunk-cache.md, summaries/light-wam-state-fusion.md]
brief: WAMs couple future prediction with action to improve closed-loop control and generalization.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/world-action-models-2107
  - focusopia/cluster/look-ahead-2242
---

# World Action Models

## Overview
World Action Models (WAMs) are embodied policy models that couple **action generation** with **future prediction** so they can encode task-relevant temporal structure for closed-loop control. Rather than treating prediction as a side objective, WAMs use imagined or forecasted futures to shape internal representations, improve planning, and strengthen generalization.

A useful way to frame WAMs is through the broader lens of [[concepts/world-models]] and [[physical-ai]]: intelligent systems that operate in the physical world must predict consequences, reason over time, and choose actions under real-world constraints. The tutorial [[summaries/world-models-physical-ai]] makes this distinction explicit by separating **explicit world models**, which learn structured dynamics for rollout-based planning, from **implicit world models**, which encode predictive structure inside scalable learned representations. WAMs sit across that divide: some variants emphasize explicit latent rollouts, while others embed predictive structure directly into policy representations.

A central theme in this family is that **action-relevant representations depend more on temporal prediction than on reconstruction quality**. The study [[summaries/prediction-over-reconstruction-lats]] shows that strong pixel decoders can still yield near-zero action recoverability, while video-pretrained self-supervised encoders produce more action-useful latents. This shifts the emphasis from “can the model reconstruct the scene?” to “does the latent geometry preserve dynamics that matter for acting?”

WAMs are often framed as a more general and data-efficient alternative to standard [[concepts/vision-language-action-policies]], because they can learn useful dynamics from abundant unlabeled video as well as robot experience. In this family, the model is not just mapping perception to action; it is learning a temporally structured representation of how the scene can evolve and how actions influence that evolution.

The family has expanded in several directions. [[summaries/omega-eva]] emphasizes **active consequence checking**, where a policy proposal is verified by imagining its effect before the final command is produced. [[summaries/memoryvla-temporal-memory]] emphasizes **temporal memory and imagination**, retrieving relevant past experience and integrating imagined future latents for long-horizon robot manipulation. [[summaries/prediction-over-reconstruction-lats]] clarifies the representational substrate itself: temporal video pretraining and inverse-dynamics supervision create latent spaces that are more action-relevant than reconstruction-centric objectives.

A systems-level thread comes from [[summaries/simple-loco-manipulation]], which provides a large-scale simulation benchmark for humanoid loco-manipulation with MuJoCo dynamics, IsaacSim rendering, 60 whole-body tasks, 50 indoor scenes, and 1,000+ object assets. Its results show strong simulation-to-real correlation and zero-shot transfer from simulation-trained policies to physical humanoid robots under similar settings. That makes SIMPLE an important evaluation and data-generation environment for future WAM-style policies, especially those targeting [[concepts/humanoid-robotics]], [[concepts/robot-benchmarks]], and [[concepts/simulation-to-real-transfer]].

[[summaries/aha-wam-context-routing]] reframes WAMs around **temporal asymmetry**. AHA-WAM separates a low-frequency video/world planner from a high-frequency action executor, using rolling key-value memory, layerwise latent context, and Observation-Guided Video-Context Routing (OVCR) so the policy can reuse long-horizon world context without rerunning the video model at every control step. This points to a broader design principle: WAMs are increasingly becoming **context-routing systems** as much as prediction systems.

[[summaries/imac-motion-contact-images]] proposes [[concepts/image-as-action-control]] (iMaC). Instead of encoding actions as low-dimensional vectors such as joint angles or end-effector poses, iMaC treats raw visual images as native action representations for embodied world models. The image action token is intended to carry motion intent, spatial constraints, and subtle physical dynamics in one compact representation. This broadens the WAM family: not only can the model predict futures, it can also use images as the action language itself.

[[summaries/motionwam-world-action-models]] extends the WAM family to **real-time humanoid loco-manipulation**. MotionWAM conditions the policy on intermediate denoising features of a video world model, allowing real-time control from a single egocentric camera. It replaces the common upper-body / lower-body split with a **unified motion latent** and predicts whole-body motion tokens that jointly cover locomotion, torso motion, height regulation, foot interaction, and hand manipulation in one action space.

[[summaries/echo-memory-action-worlds]] adds a controlled view of memory in action world models. Echo-Memory shows that memory is often the central failure mode in multi-segment video generation: after the camera leaves and returns, the scene or salient object may silently change. The paper fixes the action-to-video interface and varies only how history is stored and read, separating four conflated axes—**capacity**, **compression**, **read-out**, and **recurrence**—under a shared backbone and evaluation pipeline.

[[summaries/dream-rich-robot-manipulation]] extends this family into **contact-rich manipulation** by making tactile sensing a first-class part of world-action modeling. Rather than relying primarily on vision, it jointly models actions, future visual observations, and tactile dynamics. Its main ideas are **contact-gated visuotactile fusion**, **contact-aware attention bias**, and cache-based acceleration for practical inference.

[[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]] adds a related autonomous-driving variant: **one-step latent reasoning and planning** for vision-language-action systems. OneVL trains compact latent tokens with language reconstruction, visual future-token prediction, and trajectory objectives, then discards auxiliary decoders at inference. This connects WAMs to [[concepts/latent-reasoning]], [[concepts/chain-of-thought-compression]], [[concepts/multimodal-reasoning]], and [[concepts/test-time-compute-control]]. The key WAM-relevant lesson is that world prediction can supervise compact action-relevant reasoning states without requiring slow textual chain-of-thought or explicit future decoding at deployment.

[[summaries/repwam-action-tokenizers]] sharpens the representational thesis further. RepWAM argues that many WAMs inherit **reconstruction-oriented video tokenizers** from video generation models, which can preserve pixels while failing to expose instruction-following dynamics. Instead, RepWAM trains a **representation visual-action tokenizer** that maps visual inputs into aligned visual and latent action tokens. The resulting WAM is pretrained to jointly model future visual states and the latent actions connecting them under language instructions, then adapted to real robot trajectories for closed-loop manipulation. This makes [[concepts/visual-action-tokenization]] a core subtheme of WAM design: the tokenization layer itself may determine whether a world model is useful for control.

[[summaries/navwam-goal-navigation]] adds a navigation-specific extension: **Navigation World Action Models**. NavWAM shows that a world model can be turned directly into an executable policy for goal-conditioned visual navigation by representing **future observations, goal-progress values, and action chunks** in a shared latent sequence. Rather than predicting future views and handing them to an external planner, NavWAM learns these targets jointly so the model itself can close the loop. Its diffusion-transformer policy is trained with simulation pretraining and real-robot adaptation, and it improves over planning-based world-model baselines while operating in a default policy mode without CEM-style action search. This reinforces a key WAM principle: predictive foresight is most useful when it is coupled to action in the same latent system.

[[summaries/diffusion-transformer-av-world-action]] extends this principle to autonomous driving. The paper introduces a compact latent **diffusion transformer world-action model** that predicts future camera scenes from the current front-camera latent and a sequence of ego-actions, then renders them with a frozen decoder up to 8 seconds ahead. It argues that distortion metrics such as cosine similarity and SSIM can prefer blurry regression means, while diffusion better matches the real future frame distribution. In the Stable-Diffusion-VAE pipeline, the diffusion model reaches much lower KID than regression, and its predictions remain genuinely action-controllable: steering changes the predicted scene displacement, while regression can even show the wrong sign. The work also identifies a practical recipe for compact action-conditioned world models: spatial tokens, the x0 objective, residual anchoring, and uncertainty-matched sampling. This makes [[concepts/autonomous-driving-planning]], [[concepts/perception-distortion-tradeoff]], and [[concepts/latent-dynamics]] especially relevant to the WAM family.

[[summaries/personadrive-vla-agents]] adds a complementary driving result from simulation: PersonaDrive uses retrieval-augmented VLA agents to condition driving on **human-style demonstrations** collected under explicit aggressive, neutral, and conservative instructions in CARLA. It mines per-style triplets offline, trains a lightweight retrieval head over per-style databases, and fine-tunes a single VLA backbone so retrieved examples act as in-context behavioral demonstrations during waypoint prediction. At inference, style is selected by swapping the retrieved database rather than retraining the model. This matters for WAMs because it shows another path to temporally grounded action models: not only can world models predict futures, they can retrieve explicit human behavior traces to steer closed-loop control. PersonaDrive therefore strengthens the WAM connection to [[concepts/retrieval-augmented-generation]], [[concepts/style-conditioned-agents]], [[concepts/closed-loop-driving-simulation]], and [[concepts/human-style-control]].

[[summaries/maskwam-prompting]] adds an object-centric refinement to the WAM family. MaskWAM identifies two spatial bottlenecks in standard WAMs: text instructions can be referentially ambiguous in cluttered scenes, and RGB prediction can drift toward background-biased visual cues. It addresses both by unifying **mask prompting** and **mask prediction** in a shared Mixture of Transformers. Future mask prediction provides object-centric semantic supervision that suppresses visual noise, while first-frame mask prompts give a precise spatial anchor for target selection. Because WAMs are vision-driven architectures, MaskWAM argues that direct mask conditioning is often stronger than text alone for manipulating unseen objects. Its results on LIBERO, RoboTwin, and real-world tasks suggest that **spatial grounding by masks** is a particularly effective way to improve robust policy generalization.

[[summaries/serf-feature-map]] adds an important representation for long-horizon mobile manipulation: **SERF** (Spatiotemporal Environment and Robot Feature Map). SERF maintains a shared latent map of both the environment and the articulated robot body as neural points, updating the environment with object-level rigid tracking and the robot with forward kinematics. The map is conditioned on egocentric observations and proprioception, then converted into tokens from multiple reference frames and spatial scales for a VLA policy. On BEHAVIOR-1K, SERF improves long-horizon mobile manipulation by reaching subgoals faster, following more direct trajectories, handling scene-configuration shifts more robustly, and recovering better from object-drop failures. SERF strengthens the WAM view that a useful control state is not just an image embedding, but a persistent spatiotemporal map that can carry both world structure and robot-body state across time.

[[summaries/weaver-world-model]] adds an important robotics world-model result that sharpens the family’s core criteria. WEAVER (World Estimation Across Views for Embodied Reasoning) is a **multi-view world model** trained with a flow-matching loss to predict future latents and reward values. Its design is explicitly organized around three desiderata for robotic world models: **fidelity**, **consistency**, and **efficiency**. In hardware experiments, WEAVER reports strong downstream utility for policy evaluation, policy improvement, and test-time planning, including a **0.870 correlation** between simulated and real-world success for evaluation, a **38%** real-world success improvement on top of the **\pi_{0.5}** robot foundation model for policy improvement, and a **14%** real-world success gain for test-time planning with a **5–10× speedup** over prior world models. It also generalizes better out of distribution. WEAVER reinforces a central WAM lesson: a good world model must be jointly useful, coherent over long horizons, and fast enough to support control in practice.

[[summaries/action-pretraining-robot-manipulation]] adds a directly relevant robotics pretraining result: **Action-Effect Memory (AEM)**. AEM learns compact temporal representations from vision-action history by interleaving visual and action features and applying masked modeling to recover missing content from incomplete histories. Instead of relying on the current observation alone, it explicitly models manipulation as an action-driven interaction process under partial observability. The final Mamba-encoded vision token becomes a compact history vector that serves as global context for decoding and downstream control, preserving a single-vector temporal bottleneck while keeping inference efficient. Evaluated with Diffusion Policy and Flow Policy, AEM improves manipulation performance in simulation and real-world settings, including clean, cluttered, random, and non-Markovian tasks. Its ablations show that history-aware pretraining beats both single-frame pretraining and direct frame stacking while lowering latency and compute. This makes AEM an important bridge between WAMs, [[concepts/partial-observability]], and [[concepts/temporal-representation-learning]].

[[summaries/ea-wm-manipulation-grounding]] extends the family with **task-specification grounding** for long-horizon manipulation. EA-WM stands for **Event-Aware World Models** and augments frozen visual-feature dynamics with event prediction and verification so imagined futures can be judged by whether they satisfy task-relevant predicates. Instead of relying on visual similarity alone, it rolls out candidate futures in pretrained feature space, decodes them into structured event states, and scores them using **task progress, semantic consistency, physical feasibility, and uncertainty**. This makes the verifier useful for sampling-based planning, action gating, and proposal selection in settings such as contact-sensitive LIBERO wine-rack manipulation. The paper’s key lesson is that WAMs need more than latent prediction: for long-horizon robotics they also need **event-level grounding** that can check whether an imagined future is actually executable and task-aligned. EA-WM therefore connects WAMs to [[concepts/task-grounding]], [[concepts/event-prediction]], [[concepts/physical-feasibility]], and [[concepts/verification-based-planning]].

[[summaries/world-action-pilot]] further sharpens the family through a VLA-steering formulation. **World Pilot** augments a Vision-Language-Action policy with priors from a **World-Action Model** through two complementary pathways: **Latent Steering**, which conditions the perception layer on a scene-evolution latent, and **Action Steering**, which supplies an anticipated trajectory as a motion prior to the action generator. The key idea is that manipulation needs both semantic grounding and an explicit preview of how the scene and the action trajectory may evolve. Notably, the scene-evolution prior remains effective even when the source world model is only video-pretrained and not action-post-trained, suggesting that action utility can emerge from video dynamics alone. World Pilot reports a **state-of-the-art 84.7% total success rate on LIBERO-Plus zero-shot OOD** and the highest success rate across all real-robot settings on four manipulation tasks, with the largest gains under shifts in viewpoint, geometry, deformable state, and pose. This result reinforces the broader WAM thesis: **world priors are most valuable when routed into the policy as both predictive context and motion guidance**.

[[summaries/mu0-trace-world-model]] adds a distinct but highly relevant branch: **\u03bc_0** predicts smooth 3D **interaction traces** rather than pixels or direct actions. Its TraceExtract pipeline automatically builds supervision from diverse video by selecting keypoints, globally aligning traces, and pairing motion segments with hierarchical language captions. A modular trace expert represents each query with B-spline control points and forecasts future trajectories for salient interaction points such as hands, tools, objects, and contact regions. The key result is that action-free pretraining on traces can still produce reusable representations that support downstream robot embodiments, with competitive trace-conditioned policies even against action-supervised VLA systems such as [[summaries/pi_0|\u03c0_0]]. This strengthens the WAM family in a new direction: **intermediate 3D trace prediction** can serve as a scalable, embodiment-agnostic motion interface between vision and action.

Together, these lines suggest that WAMs are evolving from simple future predictors into richer latent controllers that reason over past context, present state, anticipated consequences, tactile feedback, visual action semantics, retrieved human demonstrations, object masks, persistent spatiotemporal maps, compact action-effect history, event predicates, 3D interaction traces, and planning-relevant reasoning state.

## Core idea
A WAM learns from complementary signals:
- **Action supervision**: learn what action to take next.
- **Future prediction**: learn to anticipate how the world will evolve.
- **Memory retrieval**: recover relevant historical context when the current observation is insufficient.
- **Imagination**: simulate plausible future states to guide decision-making.
- **Action-aware latent shaping**: use inverse dynamics, temporal prediction, or planning objectives to make the latent space useful for control.
- **Benchmark-grounded evaluation**: test policy quality in scalable simulators whose results correlate with real-world performance, as in [[summaries/simple-loco-manipulation]] and [[summaries/weaver-world-model]].
- **Observation-guided context routing**: pass reusable world context to the action expert without recomputing the full video branch, as in [[summaries/aha-wam-context-routing]].
- **Image-as-action encoding**: represent a desired control outcome with an image token that captures motion intent and contact geometry, as in [[summaries/imac-motion-contact-images]].
- **Unified whole-body motion latents**: represent locomotion and manipulation in a single motion space, as in [[summaries/motionwam-world-action-models]].
- **Controlled memory structure**: separate memory capacity, compression, read-out, and recurrence to isolate what actually preserves world state, as in [[summaries/echo-memory-action-worlds]].
- **Tactile-aware world modeling**: fuse touch selectively and bias attention around contact events so the policy can act in contact-rich environments, as in [[summaries/dream-rich-robot-manipulation]].
- **One-step latent planning**: compress explanation, visual prediction, and trajectory supervision into compact latent tokens for low-latency planning, as in [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]].
- **Representation-first visual-action tokenization**: learn tokens that preserve instruction-following dynamics, not just pixel fidelity, as in [[summaries/repwam-action-tokenizers]].
- **Goal-progress-conditioned navigation**: jointly encode future observations, progress-to-goal, and action chunks so the model can act directly, as in [[summaries/navwam-goal-navigation]].
- **Action-conditioned scene diffusion**: predict future visual scenes from ego-actions using a latent diffusion world model, as in [[summaries/diffusion-transformer-av-world-action]].
- **Retrieval of human style demonstrations**: condition control on explicit style-instructed human traces instead of proxy style labels, as in [[summaries/personadrive-vla-agents]].
- **Mask-based spatial grounding**: use masks as both prompts and predictions to resolve referential ambiguity and improve object-centric control, as in [[summaries/maskwam-prompting]].
- **Spatiotemporal feature maps**: maintain a persistent latent map of environment and robot body to support long-horizon reasoning, as in [[summaries/serf-feature-map]].
- **Compact action-effect memory**: encode vision-action history into a single temporal bottleneck that is robust to partial observability, as in [[summaries/action-pretraining-robot-manipulation]].
- **Event-aware task grounding**: verify imagined futures against event predicates, physical feasibility, and uncertainty before execution, as in [[summaries/ea-wm-manipulation-grounding]].
- **Multi-view latent fidelity and efficiency**: jointly optimize for predictive usefulness, coherent rollouts, and low-latency inference, as in [[summaries/weaver-world-model]].
- **World-prior steering of VLA policies**: route latent scene evolution and anticipated trajectories into the policy decision chain, as in [[summaries/world-action-pilot]].
- **3D interaction-trace prediction**: forecast salient motion traces as an embodiment-agnostic interface between video and action, as in [[summaries/mu0-trace-world-model]].

This combination encourages the model to encode dynamics, object relationships, temporal dependencies, task progression, tactile events, transfer-relevant behavior, spatial anchors, action-effect history, event predicates, 3D traces, and planning-relevant reasoning state. The learned hidden state becomes a more useful control representation than action-only imitation learning, especially for tasks that require remembering prior interactions or anticipating long-horizon outcomes.

The idea extends naturally to proposal verification. In the \$\omega\$-EVA line, the policy inspects the consequence of a candidate action before execution. In [[summaries/memoryvla-temporal-memory]], MemoryVLA++ builds a full temporal modeling stack: current observations form working memory, a perceptual-cognitive memory bank stores and consolidates prior interactions, and a world model imagines future states in latent space. The resulting temporal-aware tokens condition a diffusion action expert.

[[summaries/aha-wam-context-routing]] adds a complementary architectural pattern: the world model need not be synchronized with the action horizon. Instead, the video branch can act as a low-frequency planner whose latent context is reused across multiple action chunks.

[[summaries/imac-motion-contact-images]] adds another pattern: the action representation itself can be visual rather than numeric. iMaC treats images as action tokens, making the control interface more expressive for heterogeneous embodiments and more natural for complex physical interactions.

[[summaries/motionwam-world-action-models]] adds an embodiment-specific pattern: a single whole-body motion latent unifies balance, stepping, torso motion, height adjustment, foot contact, and hand manipulation.

[[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]] adds a reasoning-specific pattern: latent tokens can be trained to reconstruct textual chain-of-thought and predict future visual tokens, but those decoders can be removed at inference. This preserves the distinction between **textual CoT**, **latent reasoning tokens**, **world-model supervision**, and **trajectory-aligned planning**.

[[summaries/repwam-action-tokenizers]] adds a representation-specific pattern: the tokenizer itself can be trained to align visual and latent action tokens, so the latent space is already organized around instruction-following dynamics instead of downstream reconstruction.

[[summaries/navwam-goal-navigation]] adds a navigation-specific pattern: progress-to-goal can be embedded directly alongside future observations and action chunks, allowing the model to serve as both world model and controller without a separate planner.

[[summaries/diffusion-transformer-av-world-action]] adds an action-conditioned scene generation pattern: the model uses ego-actions to predict latent futures, and diffusion sampling yields a better realism-control tradeoff than deterministic regression.

[[summaries/personadrive-vla-agents]] adds a style-conditioning pattern: explicit human demonstration retrieval can replace proxy style labels and allow one backbone to produce aggressive, neutral, or conservative behavior by changing the queried database.

[[summaries/maskwam-prompting]] adds a spatial grounding pattern: target object masks can function as explicit first-frame prompts, while predicted future masks provide semantic supervision that is more precise than text alone in cluttered scenes.

[[summaries/serf-feature-map]] adds a persistent mapping pattern: the state itself can be represented as an online spatiotemporal map over neural points, rather than a flat observation embedding.

[[summaries/action-pretraining-robot-manipulation]] adds an action-effect memory pattern: the policy can learn a compact history vector from interleaved vision and action history, using masked modeling to recover missing temporal content and improve control under partial observability.

[[summaries/ea-wm-manipulation-grounding]] adds an event-level verification pattern: the world model should encode task predicates such as object motion, drawer/contact changes, and placement satisfaction, then score candidates by progress, semantic consistency, physical feasibility, and uncertainty before deciding what to execute.

[[summaries/weaver-world-model]] adds a multi-view world-model pattern: the model should explicitly balance fidelity, consistency, and efficiency, and its value should be judged by real robotic utility such as policy evaluation, policy improvement, and test-time planning.

[[summaries/world-action-pilot]] adds a steering pattern: a VLA policy can be guided by both latent scene evolution and anticipated action trajectories routed from a WAM, improving OOD manipulation robustness.

[[summaries/mu0-trace-world-model]] adds a trace-centric pattern: instead of predicting dense pixels or direct actions, the model can forecast smooth 3D interaction traces as a compact, transferable motion interface.

## Why WAMs matter
WAMs try to bridge the gap between:
- **Perception**: understanding the current scene,
- **Dynamics modeling**: predicting what happens next,
- **Memory**: recalling relevant past experience,
- **Reasoning**: maintaining compact task-relevant latent state,
- **Control**: choosing actions that achieve the task.

Compared with standard robot policies, WAMs aim to learn richer temporal representations and improve generalization across tasks, scenes, and robots. Their main attraction is that they can transfer patterns learned from video into physically grounded action generation.

The tutorial on [[summaries/world-models-physical-ai]] strengthens this argument by emphasizing that Physical AI needs more than reactive control: systems must support prediction, rollout-based reasoning, planning, and unified perception-action pipelines. That broader framing helps explain why WAMs keep converging toward [[concepts/embodied-ai]] and [[concepts/robot-vla]] systems. If the model can remember relevant history and reason about future state evolution, it can handle long-horizon tasks, memory-dependent manipulation, and situations where the correct action depends on earlier interactions rather than only on the current frame.

The OneVL line strengthens the argument for latency-sensitive VLA systems: explicit textual chain-of-thought may be too slow for real-time autonomy, but its supervision can still shape compact latent reasoning states. This connects WAMs to [[concepts/reasoning-efficiency]] and [[concepts/latent-planning]]: the model can use world prediction and explanation objectives during training while keeping inference close to answer-only or action-only latency.

The iMaC line strengthens the argument by making the action representation itself visual, which matters for [[concepts/cross-embodiment-generalization]]. The MotionWAM line strengthens the argument for [[concepts/humanoid-robotics]] by showing that locomotion and manipulation may be best expressed in a unified whole-body latent. The Dream-Rich line strengthens the argument for contact-rich manipulation, where tactile sensing can be the decisive cue for pressure, slip, grasp quality, or subtle contact transitions.

The NavWAM line strengthens the argument for goal-conditioned navigation: progress-to-goal, predicted view changes, and action chunks can live in one latent sequence, making world-model foresight directly executable for closed-loop navigation.

The RepWAM line sharpens the representational constraint: the best representations are not necessarily the most visually faithful. Instead, they preserve **semantic visual-action structure**, enabling actions to be recovered robustly from the latent state and instructions to be grounded in a token space that reflects control-relevant meaning.

The diffusion world-action line sharpens this point in a different domain: for autonomous driving, the best future prediction is not the most distortion-optimal one, but the one that stays realistic, controllable, and calibrated to uncertainty.

The PersonaDrive line sharpens the style-conditioning constraint: a closed-loop controller can benefit from retrieving demonstrations that explicitly match a requested behavioral style, not just from latent style labels or reward proxies.

[[summaries/maskwam-prompting]] sharpens the spatial grounding constraint: when language is ambiguous or scenes are cluttered, explicit object masks can provide the most reliable control anchor. This is especially important for unseen-object manipulation, where text alone may fail to identify the correct referent.

[[summaries/serf-feature-map]] sharpens the state-representation constraint: for long-horizon mobile manipulation, the policy may need an explicit spatiotemporal map of both the robot and the environment, not just an observation encoder.

[[summaries/weaver-world-model]] sharpens the world-model utility constraint: a robot world model should be judged by whether it improves policy evaluation, policy improvement, and planning on hardware, not just by rollout appearance.

[[summaries/ea-wm-manipulation-grounding]] sharpens the grounding constraint further: for long-horizon manipulation, the model must verify imagined futures against event predicates and physical feasibility, not just latent consistency.

[[summaries/mu0-trace-world-model]] sharpens the interface constraint: an embodiment-agnostic 3D trace representation may be a more scalable bridge from video to action than either raw pixels or direct low-dimensional action labels.

The latent-space evidence adds a specific design constraint: the best representations are not necessarily the most visually faithful. Instead, they preserve **temporal predictive structure**, enabling actions to be recovered robustly from the latent state.

## Architectural pattern
A typical WAM-style system uses:
1. A visual or multimodal backbone to encode observations.
2. A future-prediction objective to shape the representation.
3. An action decoder that turns the learned state into control outputs.
4. A closed-loop policy interface for real-time robot execution.

The broader WAM family now includes both model-design optimizations and inference-system optimizations. Light-WAM contributes a more efficient architecture, while C$^3$ache contributes a **training-free inference cache** that reuses residuals across chunks at the same denoising step. [[summaries/omega-eva]] contributes latent consequence verification, and [[summaries/memoryvla-temporal-memory]] contributes a memory bank plus imagination-based temporal integration.

[[summaries/aha-wam-context-routing]] contributes:
- a **video DiT** as a low-frequency world planner,
- a **rolling key-value memory** over past observations,
- **layerwise reusable latent context** for long-horizon scene evolution,
- a **high-frequency action DiT** for short action chunks,
- and **Observation-Guided Video-Context Routing** so the action branch can query world context without rerunning the planner.

[[summaries/imac-motion-contact-images]] contributes:
- an **image-action encoder** that compresses target-driven visual images into compact action embeddings,
- and a **dynamic world predictor** conditioned on those image actions to forecast environment transitions.

[[summaries/motionwam-world-action-models]] contributes:
- a **single motion latent** shared across locomotion and manipulation,
- **whole-body motion tokens** covering stepping, torso motion, height regulation, foot interaction, and hand actions,
- and conditioning on **intermediate denoising features** so inference stays real-time from egocentric video.

[[summaries/echo-memory-action-worlds]] contributes:
- **raw context** as a strong capacity baseline,
- **compression-based memory** as a compact but potentially lossy alternative,
- **spatial summaries with different read-out paths** as a way to trade structure for access,
- and **state-space recurrence** as a strong implicit-memory mechanism for open-domain return.

[[summaries/dream-rich-robot-manipulation]] contributes:
- **contact-gated visuotactile fusion** to insert touch only when it matters,
- **contact-aware attention bias** to regulate cross-modal interaction during manipulation,
- and **cache-based diffusion acceleration** to keep contact-rich policy generation real-time.

[[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]] contributes:
- **compact latent reasoning tokens** aligned with planning,
- a **language decoder** that reconstructs textual chain-of-thought during training,
- a **visual world-model decoder** that predicts future-frame tokens,
- and an **inference-time removal pattern** where auxiliary decoders are discarded and latents are prefetched in one parallel pass.

[[summaries/repwam-action-tokenizers]] contributes:
- a **representation visual-action tokenizer** that aligns visual and latent action tokens,
- a **joint future-visual-state and latent-action modeling objective**,
- and an adaptation stage on real robot trajectories for closed-loop manipulation.

[[summaries/navwam-goal-navigation]] contributes:
- a **shared latent sequence** for future observations, progress-to-goal values, and action chunks,
- a **diffusion-transformer policy** that directly executes control without a separate planner,
- and a **simulation pretraining + real-robot adaptation** recipe for goal-conditioned navigation.

[[summaries/diffusion-transformer-av-world-action]] contributes:
- a **latent diffusion world model** for scene prediction,
- a **frozen decoder** that renders future frames,
- and an explicit **perception-distortion frontier** showing why realism and controllability should be evaluated separately from pixel distortion.

[[summaries/personadrive-vla-agents]] contributes:
- a **retrieval head over style-specific human driving databases**,
- **triplet mining from explicit style-instructed demonstrations**,
- and **style swapping at inference without retraining**.

[[summaries/maskwam-prompting]] contributes:
- **mask prompting** as an explicit spatial anchor,
- **future mask prediction** as object-centric semantic supervision,
- and a **unified Mixture of Transformers** that integrates prompting and prediction.

[[summaries/serf-feature-map]] contributes:
- a **spatiotemporal environment and robot feature map**,
- online updates from **object-level rigid tracking** and **forward kinematics**,
- **multi-scale map tokens** from multiple reference frames,
- and a state interface designed specifically for long-horizon mobile manipulation.

[[summaries/action-pretraining-robot-manipulation]] contributes:
- **vision-action history interleaving**,
- **masked modeling over incomplete histories**,
- a **single-vector temporal bottleneck** from a Mamba-encoded final vision token,
- and a history-aware pretraining objective that works better than single-frame or frame-stacking baselines.

[[summaries/ea-wm-manipulation-grounding]] contributes:
- **event-aware rollouts** in pretrained feature space,
- **task-specification-grounded event decoding**,
- scoring by **task progress, semantic consistency, physical feasibility, and uncertainty**,
- and verifier-guided planning and action gating for long-horizon manipulation.

[[summaries/weaver-world-model]] contributes:
- a **multi-view world model**,
- **future latent and reward prediction**,
- and a **flow-matching** training objective tuned for fidelity, consistency, and efficiency.

[[summaries/world-action-pilot]] contributes:
- **latent steering** from scene-evolution priors,
- **action steering** from anticipated trajectories,
- and a **WAM-routed decision chain** for VLA manipulation.

[[summaries/mu0-trace-world-model]] contributes:
- a **3D trace predictor** for salient interaction points,
- a **TraceExtract** pipeline that derives supervision from diverse video,
- and a **B-spline control-point representation** that makes the interface compact and embodiment-agnostic.

A useful way to think about the family is:
- **Future-only WAMs**: predict what happens next and use that for control.
- **Interactive WAMs**: propose an action, verify its latent consequence, then refine the command.
- **Memory-augmented WAMs**: retrieve relevant past context and combine it with imagined future states.
- **Action-relevant latent WAMs**: learn representations whose geometry preserves information needed to infer actions.
- **Benchmark-grounded WAMs**: train and evaluate in scalable simulators with credible transfer.
- **Context-routed WAMs**: separate world planning from action execution and route reusable context across control steps.
- **Image-action WAMs**: encode desired control in visual form.
- **Whole-body motion WAMs**: unify locomotion and manipulation in one latent action space.
- **Controlled-memory WAMs**: compare capacity, compression, read-out, and recurrence.
- **Visuotactile WAMs**: integrate tactile sensing with contact-aware fusion and attention bias.
- **Latent-reasoning WAMs**: use explanation and world-prediction supervision to train compact planning latents without deploying slow reasoning decoders.
- **Representation-tokenized WAMs**: learn semantic visual-action tokenizers that align world prediction with instruction-following control.
- **Goal-navigation WAMs**: fold goal progress, future views, and action chunks into a shared latent control sequence.
- **Diffusion world-action WAMs**: generate future scenes from ego-actions with uncertainty-aware latent sampling rather than deterministic regression.
- **Style-conditioned retrieval WAMs**: retrieve explicit human demonstration traces to modulate behavior style in closed-loop control.
- **Mask-grounded WAMs**: use object masks as prompts and predictions to resolve spatial ambiguity and improve control.
- **Map-based WAMs**: maintain an online spatiotemporal map of robot and environment state for long-horizon manipulation.
- **Action-effect memory WAMs**: compress vision-action history into a compact temporal state that remains useful under partial observability.
- **Event-aware WAMs**: verify imagined futures against task predicates and physical feasibility before action.
- **Multi-view world models**: optimize future prediction around fidelity, consistency, and speed for hardware utility.
- **World-prior steering WAMs**: inject latent scene evolution and anticipated motion trajectories into the policy decision path.
- **Trace-based WAMs**: forecast 3D interaction traces as a compact cross-embodiment motion interface.

## Memory, imagination, and latent reasoning in WAMs
[[summaries/memoryvla-temporal-memory]] makes explicit that future prediction alone is often not enough for robotics. Its design introduces working memory, a perceptual-cognitive memory bank, and world-model imagination. This connects three time scales in one policy: the present observation, the remembered past, and the imagined future.

[[summaries/aha-wam-context-routing]] adds a different temporal decomposition: instead of primarily expanding memory depth, it increases **context reuse across control horizons**. The world branch stores and exposes reusable latent context, and the action branch consumes that context at a higher control frequency.

[[summaries/imac-motion-contact-images]] adds a complementary view of temporal abstraction: the future can be encoded as an image of the desired action outcome, rather than only as a sequence of latent states or numeric commands.

[[summaries/motionwam-world-action-models]] adds a whole-body control interpretation of imagination: the action latent must cover locomotion, torso adjustment, foot contact, and hand manipulation simultaneously.

[[summaries/dream-rich-robot-manipulation]] extends memory and imagination into the tactile domain by showing that contact-sensitive dynamics should be jointly modeled with future visual predictions.

[[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]] adds a planning-reasoning interpretation: latent tokens can function as compact carriers of explanation, future prediction, and trajectory information. This is distinct from looped recurrence or dynamic reasoning-depth control; OneVL emphasizes a fixed one-step latent prefill that compresses reasoning into deployable planning state.

[[summaries/echo-memory-action-worlds]] warns that a memory module can look strong under replay while still failing on revisit and open-domain return. WAM memory should therefore be validated with probes that force the policy to use stored evidence after a temporal gap, not only to regenerate familiar clips.

[[summaries/navwam-goal-navigation]] shows that latent planning can also be goal-progress-centric: the model can jointly reason about current view, future view, progress-to-goal, and action chunks inside a single action policy.

[[summaries/repwam-action-tokenizers]] adds a more upstream memory-and-reasoning lesson: if the tokenizer itself does not preserve instruction-following semantics, then even strong prediction and memory modules may sit on an unusable latent substrate. Representation quality at the tokenization stage is therefore part of the memory problem.

[[summaries/diffusion-transformer-av-world-action]] adds an uncertainty-aware planning lesson: the world model should not collapse futures to a mean image, because the most action-relevant prediction may be the one that is realistic under sampling and calibrated to control uncertainty.

[[summaries/personadrive-vla-agents]] adds a retrieval-based style lesson: when behavior style matters, the memory system may need to retrieve concrete human demonstrations that instantiate the desired driving persona rather than relying on abstract style labels alone.

[[summaries/maskwam-prompting]] adds a spatial grounding lesson: mask prompts can remove referential ambiguity in cluttered scenes, and future mask prediction can provide a cleaner supervisory signal than RGB prediction alone.

[[summaries/serf-feature-map]] adds a map-based memory lesson: explicit latent maps can unify robot body state and scene structure over time, making long-horizon mobile manipulation easier to reason about.

[[summaries/action-pretraining-robot-manipulation]] adds a history-compression lesson: compact action-effect memory from interleaved vision-action sequences can outperform single-frame or naive stacking, especially under partial observability.

[[summaries/ea-wm-manipulation-grounding]] adds an event-verification lesson: imagined futures should be decoded into task predicates and scored by whether they satisfy physically grounded progress conditions.

[[summaries/weaver-world-model]] adds a multi-view world-model lesson: future latent and reward prediction should be evaluated against real robotic utility, not only visual rollout quality.

[[summaries/world-action-pilot]] adds a steering lesson: scene-evolution and action priors can be injected directly into the VLA decision chain to improve robustness under distribution shift.

[[summaries/mu0-trace-world-model]] adds a trace-forecasting lesson: intermediate 3D traces can provide a more transferable motion interface than raw actions or pixels.

## Inference acceleration patterns
WAM systems are especially sensitive to inference cost because they may require multi-step generation per action chunk. Important efficiency patterns include:
- **Within-chunk caching**: reuse computation inside a single denoising trajectory.
- **Cross-chunk caching**: reuse computation across adjacent inference chunks when behavior is smooth.
- **Latent consequence checking**: verify proposed actions in feature space rather than generating full futures.
- **Context routing**: reuse low-frequency world-model context across high-frequency action steps.
- **Auxiliary decoder removal**: use world and language decoders during training, then discard them at inference.

C$^3$ache extends caching beyond a single chunk and into the temporal continuity of robot execution. \$\omega\$-EVA keeps validation latent and lightweight. MemoryVLA++ retrieves only relevant history and consolidates redundant memory. [[summaries/aha-wam-context-routing]] avoids rerunning the video planner at action frequency. [[summaries/motionwam-world-action-models]] uses intermediate denoising features for real-time humanoid control. [[summaries/dream-rich-robot-manipulation]] uses cache-based diffusion acceleration for visuotactile manipulation.

OneVL adds a closely related acceleration pattern for vision-language-action planning: train with explicit language and visual future-prediction decoders, but remove them during deployment. This makes [[concepts/chain-of-thought-compression]] and [[concepts/inference-time-decoder-removal]] relevant to WAMs, especially when the controller must reason but cannot afford long sequential explanation generation.

[[summaries/navwam-goal-navigation]] adds another efficiency pattern: the default policy mode avoids CEM-style action search, showing that a well-trained latent controller can remove explicit planner search from navigation inference.

The latent-representation findings in [[summaries/prediction-over-reconstruction-lats]] also have efficiency implications: if action-relevant structure is already present in temporal video latents, expensive reconstruction pathways may be unnecessary for control.

[[summaries/repwam-action-tokenizers]] adds an efficiency implication at the representation level: if semantic visual-action tokenization is learned directly, then downstream policies may not need to compensate for a token space optimized for pixel reconstruction rather than action.

[[summaries/diffusion-transformer-av-world-action]] adds a diffusion-specific inference lesson: sampling should be matched to target uncertainty, because otherwise action-conditioned generation can become overly averaged or miscalibrated.

[[summaries/personadrive-vla-agents]] adds a retrieval-side efficiency lesson: a style database can modularize behavioral control so a single backbone does not need separate retraining for each persona.

[[summaries/maskwam-prompting]] adds a grounding-specific efficiency lesson: when the model receives explicit mask prompts, it can reduce ambiguity earlier in the pipeline, which may improve policy reliability without needing heavier language disambiguation.

[[summaries/serf-feature-map]] adds a state-updating efficiency lesson: online map updates via tracking and kinematics can provide persistent context without repeatedly inferring the entire environment from scratch.

[[summaries/action-pretraining-robot-manipulation]] adds a temporal-pretraining efficiency lesson: a single-vector history representation can preserve useful control context while keeping inference efficient.

[[summaries/ea-wm-manipulation-grounding]] adds an event-verification efficiency lesson: latent rollouts can be filtered by structured predicate scoring before expensive execution, keeping planning selective.

[[summaries/weaver-world-model]] adds a world-model efficiency lesson: multi-view future prediction should remain fast enough to support hardware policy evaluation, policy improvement, and test-time planning.

[[summaries/world-action-pilot]] adds a steering efficiency lesson: if world priors are already extracted, routing them into the policy may improve robustness without requiring a separate planner at every control step.

[[summaries/mu0-trace-world-model]] adds a trace-efficiency lesson: predicting sparse 3D motion traces can reduce the burden of dense visual decoding while still preserving control-relevant structure.

## Emerging interpretation
Taken together, these documents suggest that WAMs are evolving in several major directions:
- **Efficiency-first WAMs**: reduce model and inference cost while preserving future-aware representations.
- **Interactive WAMs**: use predicted futures to actively critique and refine the policy’s own action proposal.
- **Memory-augmented WAMs**: combine retrieval, consolidation, and imagination.
- **Action-relevant latent WAMs**: prioritize temporal predictive structure over pixel reconstruction quality.
- **Benchmark-grounded WAMs**: validate in reproducible environments with demonstrated simulation-to-real relevance.
- **Context-routed WAMs**: separate world planning from action execution.
- **Image-action WAMs**: use raw visual images as the action representation itself.
- **Whole-body motion WAMs**: unify locomotion and manipulation in one latent action space.
- **Controlled-memory WAMs**: isolate the role of capacity, compression, read-out, and recurrence.
- **Visuotactile WAMs**: fuse tactile sensing with contact-aware attention and gating.
- **Latent-reasoning WAMs**: compress explanation and world prediction into compact planning tokens.
- **Representation-tokenized WAMs**: learn semantic visual-action tokenizers that align world prediction with instruction-following control.
- **Goal-navigation WAMs**: integrate future observation prediction, progress-to-goal estimation, and action chunks into one policy.
- **Diffusion world-action WAMs**: generate realistic action-conditioned futures in latent space rather than relying on deterministic regression.
- **Style-conditioned retrieval WAMs**: retrieve explicit human driving demonstrations to produce calibrated behavior styles in closed loop.
- **Mask-grounded WAMs**: resolve spatial ambiguity by conditioning on object masks as prompts and predictions.
- **Map-grounded WAMs**: maintain spatiotemporal environment-and-robot maps as persistent state for long-horizon manipulation.
- **Action-effect memory WAMs**: encode action history into compact temporal state that remains useful under partial observability.
- **Event-aware WAMs**: verify imagined futures against task predicates and physical feasibility before action.
- **Multi-view utility-grounded WAMs**: optimize for fidelity, consistency, and efficiency as a single robotics objective.
- **World-prior steering WAMs**: inject latent scene evolution and anticipated motion trajectories into the policy decision path.
- **Trace-based WAMs**: forecast 3D interaction traces as a compact cross-embodiment motion interface.

This makes WAMs a broader design family than simple future-prediction policies. They increasingly serve as a bridge between [[future prediction]], [[closed-loop policy]], [[latent dynamics]], [[concepts/world-models]], [[concepts/latent-reasoning]], and action refinement under uncertainty, especially for [[concepts/long-horizon-manipulation]], [[concepts/humanoid-robotics]], [[concepts/autonomous-driving-planning]], [[concepts/goal-conditioned-navigation]], and memory-dependent robot tasks.

The evidence from [[summaries/prediction-over-reconstruction-lats]] sharpens the family’s representational thesis: the most useful WAMs are not reconstruction machines with actions attached, but temporal models whose latent spaces are already aligned with control.

The evidence from [[summaries/aha-wam-context-routing]] sharpens the systems thesis: the best WAMs may be **asynchronous** systems, where world prediction runs on a slower clock than action execution and reusable context is routed across control steps.

The evidence from [[summaries/imac-motion-contact-images]] sharpens the control-language thesis: action does not have to be a vector; it can be a visual token carrying intended motion, geometry, and contact structure.

The evidence from [[summaries/motionwam-world-action-models]] sharpens the embodiment thesis: for humanoid robots, the most useful action space may be a unified motion latent that jointly expresses locomotion and manipulation.

The evidence from [[summaries/dream-rich-robot-manipulation]] sharpens the sensory thesis: for contact-rich tasks, tactile dynamics should be modeled alongside vision.

The evidence from [[summaries/echo-memory-action-worlds]] sharpens the memory thesis: WAM memory should be measured by its ability to preserve return-relevant evidence across revisits, not just by replay accuracy.

The evidence from [[summaries/simple-loco-manipulation]] sharpens the evaluation thesis: for humanoid loco-manipulation, strong WAMs should be validated in reproducible simulation environments that reflect real robot dynamics and support zero-shot transfer testing.

The evidence from [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]] sharpens the reasoning thesis: explanation, world prediction, and trajectory planning can supervise compact latent tokens, allowing reasoning-like behavior without paying the full inference cost of explicit chain-of-thought.

The evidence from [[summaries/repwam-action-tokenizers]] sharpens the tokenization thesis: the latent codebook itself should be designed around semantic action structure, because reconstruction-oriented tokenizers may preserve appearance while obscuring the dynamics needed for instruction-following control.

The evidence from [[summaries/navwam-goal-navigation]] sharpens the navigation thesis: goal-conditioned navigation can be solved by embedding future observations and goal progress directly into the same latent sequence used for action generation.

The evidence from [[summaries/diffusion-transformer-av-world-action]] sharpens the uncertainty thesis: for scene prediction and driving, a good WAM should model multiple plausible futures and keep control aligned with the distribution of real outcomes, not merely the pixelwise average.

The evidence from [[summaries/personadrive-vla-agents]] sharpens the style thesis: explicit retrieval of style-instructed human driving traces can give a single policy backbone controllable human-like personas without per-style retraining.

The evidence from [[summaries/maskwam-prompting]] sharpens the spatial grounding thesis: explicit mask prompts and mask predictions can resolve ambiguity in cluttered scenes and provide more reliable object-centric control than language alone.

The evidence from [[summaries/serf-feature-map]] sharpens the map/state thesis: for long-horizon mobile manipulation, a persistent spatiotemporal map can unify robot pose, scene geometry, and task state in a way that simple frame embeddings cannot.

The evidence from [[summaries/action-pretraining-robot-manipulation]] sharpens the history thesis: compact action-effect memory from vision-action sequences can improve partial-observability handling without sacrificing inference efficiency.

The evidence from [[summaries/ea-wm-manipulation-grounding]] sharpens the event-grounding thesis: long-horizon manipulation requires verifying imagined futures against task-specific event predicates and physical feasibility.

The evidence from [[summaries/weaver-world-model]] sharpens the multi-view utility thesis: a world model should be judged by whether it is simultaneously faithful, consistent, and fast enough to improve real robot decisions.

The evidence from [[summaries/world-action-pilot]] sharpens the steering thesis: WAM priors can directly steer VLA perception and action, boosting OOD manipulation success.

The evidence from [[summaries/mu0-trace-world-model]] sharpens the cross-embodiment thesis: 3D interaction traces may be the most scalable intermediate representation for transferring motion knowledge across robots.

## Design pressures
The main challenge is that many WAM implementations rely on large generative architectures. That can make them:
- expensive to train,
- slow at inference time,
- harder to deploy as real robot controllers.

[[summaries/light-wam-state-fusion]] highlights one response: **Light-WAM**, which keeps the future-prediction benefit while reducing compute through a compact video backbone, latent-space future supervision, and efficient action decoding.

[[summaries/c3ache-chunk-cache]] focuses on inference-time redundancy in WAM execution. Since robot behavior is often smooth, denoising residuals can be correlated across chunks, making cross-chunk caching effective.

[[summaries/omega-eva]] adds a pressure to keep consequence reasoning entirely in latent feature space. [[summaries/memoryvla-temporal-memory]] adds a pressure to make memory retrieval and consolidation selective. [[summaries/prediction-over-reconstruction-lats]] adds a pressure to learn the backbone from objectives that expose temporal action structure.

[[summaries/aha-wam-context-routing]] adds a temporal design pressure: align the planner and controller at different horizons rather than forcing a single synchronized update rate.

[[summaries/imac-motion-contact-images]] adds a control-representation pressure: if actions are represented visually, the system must learn robust image-to-intent semantics and stable image-conditioned execution across embodiments.

[[summaries/motionwam-world-action-models]] adds a humanoid design pressure: the policy must coordinate whole-body motion in real time from egocentric perception.

[[summaries/dream-rich-robot-manipulation]] adds a tactile design pressure: the policy must recognize when contact matters, gate tactile fusion appropriately, and maintain enough inference speed for real-time execution.

[[summaries/echo-memory-action-worlds]] adds a memory-specific pressure: the memory stack should preserve salient evidence needed for return even if that means retaining more raw context or using recurrence instead of over-compression.

[[summaries/simple-loco-manipulation]] introduces an evaluation pressure specific to humanoids: the policy and simulator stack must support contact-rich whole-body tasks, many scenes and assets, scalable data collection, and credible sim-to-real transfer.

[[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]] adds a reasoning-latency pressure: autonomous systems may need explanation-aligned reasoning states, but cannot always afford to generate textual reasoning. WAM-style systems therefore need to distinguish training-time supervision from deployment-time compute.

[[summaries/navwam-goal-navigation]] adds a navigation pressure: a good WAM should integrate progress estimation and action generation tightly enough that it can outperform planner-plus-world-model baselines without explicit search at inference time.

[[summaries/repwam-action-tokenizers]] adds a tokenizer-design pressure: if the latent representation is not semantically aligned with visual-action structure, later architecture improvements may not recover control-relevant information efficiently.

[[summaries/diffusion-transformer-av-world-action]] adds a prediction-quality pressure: for action-conditioned scene generation, the model must optimize for distributional realism and controllability rather than only low distortion.

[[summaries/personadrive-vla-agents]] adds a style-conditioning pressure: driving simulators need behavior diversity that comes from explicit human demonstrations, not only from proxy style labels or a single behavior mode.

[[summaries/maskwam-prompting]] adds a spatial-grounding pressure: for cluttered scenes, robust control may require mask-based object reference rather than language-only instruction following.

[[summaries/serf-feature-map]] adds a state-persistence pressure: long-horizon manipulation needs a map that can absorb online updates while preserving robot and environment structure.

[[summaries/action-pretraining-robot-manipulation]] adds a history-compression pressure: compact temporal pretraining should preserve action-effect memory without relying on dense frame stacks.

[[summaries/ea-wm-manipulation-grounding]] adds an event-validation pressure: the model should ground long-horizon progress in explicit task predicates and physical feasibility checks.

[[summaries/weaver-world-model]] adds a multi-objective pressure: a useful robotics world model should satisfy fidelity, consistency, and efficiency simultaneously.

[[summaries/world-action-pilot]] adds a steering pressure: WAM priors should be routed in ways that improve generalization under viewpoint, geometry, deformable-state, and pose shifts.

[[summaries/mu0-trace-world-model]] adds a trace-supervision pressure: if the supervision signal is not sparse and transferable enough, the model may waste capacity on dense appearance reconstruction.

## Related ideas
- [[future prediction]]
- [[closed-loop policy]]
- [[robot manipulation]]
- [[state fusion]]
- [[efficient robot policy learning]]
- [[robot VLA]]
- [[inference-caching]]
- [[chunk cache]]
- [[smooth behavior reuse]]
- [[latent dynamics]]
- [[action-refinement]]
- [[concepts/world-models]]
- [[concepts/memory]]
- [[concepts/long-horizon-manipulation]]
- [[concepts/action-relevant-lats]]
- [[concepts/temporal-predictive-structure]]
- [[concepts/video-world-models]]
- [[concepts/inverse-dynamics-supervision]]
- [[concepts/humanoid-robotics]]
- [[concepts/robot-benchmarks]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/context-routing]]
- [[concepts/asynchronous-control]]
- [[concepts/image-as-action-control]]
- [[concepts/cross-embodiment-generalization]]
- [[concepts/memory-evaluation]]
- [[concepts/action-world-models]]
- [[concepts/revisit-consistency]]
- [[concepts/visuotactile-robot-learning]]
- [[concepts/contact-rich-manipulation]]
- [[concepts/tactile-sensing]]
- [[concepts/latent-reasoning]]
- [[concepts/latent-planning]]
- [[concepts/chain-of-thought-compression]]
- [[concepts/test-time-compute-control]]
- [[concepts/multimodal-reasoning]]
- [[concepts/autonomous-driving-planning]]
- [[concepts/inference-time-decoder-removal]]
- [[concepts/visual-action-tokenization]]
- [[concepts/goal-conditioned-navigation]]
- [[concepts/progress-conditioned-control]]
- [[concepts/perception-distortion-tradeoff]]
- [[concepts/diffusion-world-models]]
- [[concepts/uncertainty-aware-prediction]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/style-conditioned-agents]]
- [[concepts/human-style-control]]
- [[concepts/spatial-grounding]]
- [[concepts/object-centric-robot-learning]]
- [[concepts/spatiotemporal-maps]]
- [[concepts/fidelity-consistency-efficiency]]
- [[concepts/task-grounding]]
- [[concepts/event-prediction]]
- [[concepts/physical-feasibility]]
- [[concepts/verification-based-planning]]

## Related sources
- [[summaries/light-wam-state-fusion]]
- [[summaries/c3ache-chunk-cache]]
- [[summaries/omega-eva]]
- [[summaries/memoryvla-temporal-memory]]
- [[summaries/prediction-over-reconstruction-lats]]
- [[summaries/simple-loco-manipulation]]
- [[summaries/aha-wam-context-routing]]
- [[summaries/imac-motion-contact-images]]
- [[summaries/motionwam-world-action-models]]
- [[summaries/echo-memory-action-worlds]]
- [[summaries/dream-rich-robot-manipulation]]
- [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]]
- [[summaries/repwam-action-tokenizers]]
- [[summaries/navwam-goal-navigation]]
- [[summaries/diffusion-transformer-av-world-action]]
- [[summaries/personadrive-vla-agents]]
- [[summaries/maskwam-prompting]]
- [[summaries/serf-feature-map]]
- [[summaries/weaver-world-model]]
- [[summaries/action-pretraining-robot-manipulation]]
- [[summaries/ea-wm-manipulation-grounding]]
- [[summaries/world-models-physical-ai]]
- [[summaries/world-action-pilot]]
- [[summaries/mu0-trace-world-model]]

See also: [[summaries/synthicl-synthetic-imitation]]

See also: [[summaries/pre-imagined-milestone-recovery]]

See also: [[summaries/latent-based-robotic-manipulation]]

See also: [[summaries/deep-koopman-control]]

See also: [[summaries/gear-vla-geometry-actions]]

See also: [[summaries/ct-vam-vision-action-model]]

See also: [[summaries/actprobe-failure-detection]]

See also: [[summaries/egoprimo-motion-control]]

See also: [[summaries/skill-grounding-refactoring]]

See also: [[summaries/navwam-goal-navigation]]

See also: [[summaries/real-time-autoregressive-policies]]

See also: [[summaries/modular-serving-multimodal-models]]

See also: [[summaries/g-mapp-reactive-motion]]