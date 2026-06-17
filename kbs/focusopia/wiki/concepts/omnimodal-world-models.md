---
sources: [summaries/mu0-trace-world-model.md, summaries/world-models-physical-ai.md, summaries/modular-serving-multimodal-models.md, summaries/weaver-world-model.md, summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation.md, summaries/avi-bench-omni-mllms.md, summaries/dream-rich-robot-manipulation.md, summaries/echo-memory-action-worlds.md, summaries/wild-streaming-video.md, summaries/memoryvla-temporal-memory.md, summaries/latent-video-world-models.md, summaries/embodied-trajectory-coupled-vlas.md, summaries/cosmos-3-world-models.md]
brief: Unified models that perceive, remember, predict, and act across modalities.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-09-1926
focusopia_cluster_tags:
  - focusopia/cluster/omnimodal-world-models-1926
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/omnimodal-world-models-1926
---

# Omnimodal World Models

Omnimodal world models are foundation models that can **jointly process, predict, remember, and generate across multiple modalities** within a single architecture. Rather than splitting perception, generation, simulation, memory, and control into separate systems, an omnimodal world model aims to unify them into one model family.

Recent work on [[summaries/world-models-physical-ai|world models and physical AI]] reinforces the broader importance of this idea: world modeling is emerging as a central principle for building intelligent systems that can predict, reason, and make decisions in the physical world. That tutorial draws a useful distinction between **explicit world models**, which learn structured dynamics for rollout-based reasoning and planning, and **implicit world models**, which encode predictive structure inside scalable learned representations. Omnimodal world models can be understood as a multimodal extension of this spectrum.

## Core idea

These models typically support combinations of:
- text and language
- images
- video
- audio
- action sequences
- tactile signals

The goal is to build a model that can both **understand the world** and **simulate or act within it**, making it especially relevant for [[concepts/physical-ai|Physical AI]] and embodied agents.

A growing design pattern inside this broader family is to make the model's internal memory itself multimodal, spatially grounded, and temporally aware. In video-centric systems, this can mean maintaining a persistent 3D representation of scene state that supports temporal prediction and view synthesis without repeatedly reconstructing everything in pixel space. In robot-control systems, it can also mean retrieving relevant interaction history, sensing contact, and imagining future states before selecting actions.

The Physical AI framing makes this especially important: robots and autonomous systems often need to do more than react. They must anticipate future dynamics, reason over long horizons, and handle uncertainty in real environments. That is why omnimodal world models are increasingly being positioned as a bridge between predictive modeling, planning, and control.

Recent tactile robotics work extends this same principle into contact-rich manipulation. The paper [[summaries/dream-rich-robot-manipulation]] describes Dream-Tac, a unified tactile world action model that jointly predicts actions, future visual observations, and tactile dynamics. Its contact-gated visuotactile fusion and contact-aware attention bias show that tactile input should be integrated selectively, when contact cues matter most, rather than treated as a generic extra channel.

## Why it matters

Omnimodal world models matter because physical agents often need to:
- interpret scenes across multiple sensory channels
- remember past interactions and use them during control
- imagine future states before acting
- generate visual, tactile, or temporal predictions
- connect language instructions to actions
- unify planning, perception, memory, and policy learning

A single model that spans these capabilities can reduce the need for separate specialized components such as [[concepts/vision-language-models|vision-language models]], [[concepts/video-generation|video generators]], and [[concepts/action-models|world-action models]]. It can also reduce the gap between short-term working context, longer-term episodic memory, and future-state imagination.

The newer latent-memory work on video world models shows that this unification can extend beyond modality coverage to the **representation of memory itself**. By storing scene information directly in latent space, a model can preserve richer features, reduce encoding overhead, and keep 3D consistency more efficiently than explicit RGB-space point cloud memory.

The robot-focused MemoryVLA++ paper extends the same theme into manipulation: it argues that effective control requires both memory of past interactions and imagination of future states. Its framework uses a pretrained VLM to form working memory, queries a Perceptual-Cognitive Memory Bank for relevant historical context, and uses a world model to imagine future latents that condition a diffusion action expert. This makes memory and imagination first-class parts of temporal world modeling rather than add-ons.

WEAVER adds a complementary robotics view. The paper [[summaries/weaver-world-model]] presents a multi-view world model trained with a flow-matching objective to predict future latents and reward values. It is explicitly designed around three desiderata for useful robotic simulators: **fidelity**, **consistency**, and **efficiency**. WEAVER reports strong hardware results for policy evaluation, policy improvement, and test-time planning, including a high correlation with real-world success, measurable success-rate gains on top of a robot foundation model, and a 5–10× speedup over prior world models. This makes WEAVER a clear example of an omnimodal-ish robotic world model that is not just expressive, but also practical for downstream decision-making.

Dream-Tac adds a complementary contact-centric view. Instead of relying only on vision, it models tactile dynamics together with future observations and actions, then accelerates both training and inference with a dual-level strategy. Its reported gains across six contact-rich manipulation tasks suggest that omnimodal world models become especially powerful when they can reason about **touch, contact, and physical interaction** as part of the same predictive loop.

## Example from the source documents

The document [[summaries/cosmos-3-world-models]] describes **Cosmos 3** as an omnimodal world-model family for Physical AI. Its key claim is that a unified mixture-of-transformers architecture can handle language, image, video, audio, and action sequences in one framework.

That source presents omnimodal world models as a scalable backbone for:
- [[concepts/embodied-agents|embodied agents]]
- [[concepts/robot-foundation-models|robot foundation models]]
- [[concepts/simulation-world-models|simulation and world-model infrastructure]]
- [[concepts/vla-models|vision-language-action models]]

The newer paper [[summaries/latent-video-world-models]] adds an important video-world-model perspective: it introduces **latent spatial memory**, a persistent 3D cache for video world models that stores scene information directly in diffusion latent space. Its Mirage framework lifts latent tokens into 3D with depth-guided back-projection and queries memory through direct latent-space warping. This avoids repeated RGB reconstruction and shows that world-model memory can be both more efficient and more faithful to learned representations.

The MemoryVLA++ paper [[summaries/memoryvla-temporal-memory]] adds a complementary robotics perspective: rather than focusing only on spatial memory, it emphasizes **temporal memory and imagination**. It combines a perceptual-cognitive memory bank with a future-state world model and reports strong results across simulation and real-robot manipulation tasks, including gains on general, memory-dependent, and imagination-dependent tasks. This suggests that omnimodal world models for robotics may need not only multimodal inputs and outputs, but also explicit mechanisms for recalling the past and simulating the future.

WEAVER [[summaries/weaver-world-model]] shows a more direct route to this kind of robot world modeling. Its multi-view latent prediction setup, reward prediction, and flow-matching training objective are all aimed at making world models usable for policy evaluation, policy improvement, and planning in real hardware settings. The paper's emphasis on long-horizon consistency and speed reinforces the idea that omnimodal world models must be useful inside control loops, not just visually plausible.

Dream-Tac [[summaries/dream-rich-robot-manipulation]] broadens the same design space into tactile control. It treats tactile sensing as a first-class modality in a unified tactile world action model, using contact-gated visuotactile fusion and contact-aware attention bias to improve manipulation accuracy in contact-rich tasks. This makes it a strong example of how omnimodal world models can incorporate physical interaction signals that are unavailable to vision-only systems.

A different but related line of work, AVI-Bench, focuses on evaluating whether omni-multimodal large language models actually exhibit robust audio-visual intelligence. The paper [[summaries/avi-bench-omni-mllms]] introduces a cognitively inspired benchmark that tests [[concepts/omni-mllms|Omni-MLLMs]] across three stages—perception, understanding, and reasoning—and adds AVI-Bench-PriSe to probe primitive audio-visual sensation with unfamiliar, low-semantic stimuli. Its results show substantial limitations in current models and motivate a four-level AVI taxonomy. For omnimodal world models, this is an important reminder that broader modality coverage does not automatically imply strong cross-modal reasoning or robust generalization.

The tutorial [[summaries/world-models-physical-ai]] adds a more general framing that ties all of these directions together. It emphasizes that world models can be either explicit or implicit, but in both cases the central objective is to encode **shared predictive structure** that supports planning and decision making. It also highlights open problems such as hierarchical reasoning, long-horizon planning, and autonomous goal formation. Those challenges help explain why omnimodal world models are increasingly designed to combine multimodal perception with memory, prediction, and action rather than treating them as separate modules.

## Characteristics

Common characteristics of omnimodal world models include:
- **Unified representation learning** across modalities
- **Flexible input-output routing** between text, pixels, audio, touch, and actions
- **Generation and prediction** as first-class abilities
- **Support for planning and control** in physical environments
- **Scalability** across understanding and generation tasks
- **Latent, episodic, or internal memory** for preserving state across time
- **3D-consistent video reasoning** without relying only on explicit pixel-space reconstruction
- **Temporal imagination** for forecasting likely future states before action selection
- **Contact-aware tactile integration** for manipulation and physical interaction
- **Latency-aware design** so models are fast enough for policy evaluation and test-time planning
- **Cross-modal evaluation pressure** from benchmarks like AVI-Bench, which reveal whether omnimodal capability is truly robust or only superficial
- **Predictive structure shared across modalities**, aligning with the explicit/implicit world-model distinction in [[summaries/world-models-physical-ai]]
- **Long-horizon planning support**, since physical tasks often require looking beyond immediate observations
- **Goal-conditioned reasoning**, which becomes important when systems must form or refine objectives during interaction

## Memory in omnimodal world models

A useful extension of the omnimodal world-model idea is to treat memory as a core learned subsystem rather than a separate external store. The literature suggests four complementary memory forms:

1. **Latent spatial memory**
   - Stores scene state directly in latent space.
   - Useful for video prediction, view synthesis, and geometry-aware reasoning.

2. **Perceptual-cognitive or episodic memory**
   - Stores useful traces of prior interactions and semantic context.
   - Helps with long-horizon robotic tasks, recall of past objects or events, and task continuity.

3. **Imaginative future memory**
   - Produces predicted future latent states or internal rollouts.
   - Helps the policy choose actions that are temporally consistent with expected dynamics.

4. **Contact-aware tactile memory**
   - Preserves signals from touch and physical interaction when contact is relevant.
   - Helps with precise manipulation, grasp adjustment, insertion, and other contact-rich tasks.

Together, these suggest that the strongest omnimodal world models are not just multimodal encoders/decoders; they are **memory-bearing simulators** that can retrieve relevant history, reason about contact, and generate future hypotheses.

This perspective connects to [[concepts/latent-representation]], [[concepts/3d-spatial-memory]], [[concepts/diffusion-models]], [[concepts/view-synthesis]], [[concepts/geometric-consistency]], [[concepts/memory]], [[concepts/tactile-sensing]], and [[concepts/world-models]].

## Relationship to adjacent concepts

- [[concepts/world-models|World models]] provide internal predictive representations of an environment.
- [[concepts/physical-ai|Physical AI]] focuses on intelligence that operates in real or simulated physical settings.
- [[concepts/vla-models|Vision-language-action models]] connect multimodal perception to action.
- [[concepts/embodied-agents|Embodied agents]] use sensors, memory, and action to interact with the world.
- [[concepts/video-world-models|Video world models]] extend world modeling to temporal visual prediction.
- [[concepts/latent-representation|Latent representations]] can make memory and generation more efficient.
- [[concepts/memory]] and [[concepts/long-horizon-manipulation]] become central when tasks require recall over long horizons.
- [[concepts/tactile-sensing]] and contact-rich manipulation become important when vision is not enough.
- [[concepts/world-models]] and [[concepts/video-world-models]] become more useful when paired with explicit future imagination.
- [[concepts/multimodal-evaluation]] becomes essential when assessing whether an omnimodal system truly reasons across modalities rather than simply fusing inputs.
- [[concepts/planning]] and [[concepts/hierarchical-reasoning]] become more important as systems move from reactive generation toward goal-directed control.

Omnimodal world models can be seen as an expansion of these ideas into a broader multimodal foundation layer, with latent spatial memory, temporal memory, tactile grounding, and benchmark-driven verification offering complementary mechanisms for making the visual and control sides of that layer more scalable and more trustworthy.

## Practical significance

In practice, omnimodal world models are useful for:
- robotics
- simulation
- synthetic data generation
- multimodal reasoning
- policy learning
- multimodal content generation
- video prediction with persistent spatial memory
- long-horizon manipulation with memory retrieval and future imagination
- contact-rich manipulation with tactile feedback
- benchmark-driven evaluation of audio-visual intelligence and cross-modal robustness
- fast policy evaluation and test-time planning in hardware loops

They are especially attractive when a system must seamlessly move between **describing**, **remembering**, **predicting**, **imagining**, **feeling**, and **acting**.

## Summary

Omnimodal world models are a unified class of foundation models that combine multiple sensory, memory, and action modalities into one architecture, making them a promising base for [[concepts/physical-ai|Physical AI]] and embodied intelligence. Recent latent-memory work on video world models shows that this unification can also extend to how the model stores and queries scene state, while MemoryVLA++ shows that robotics systems may also need explicit temporal memory and imagination to handle long-horizon manipulation. WEAVER demonstrates that world models can be simultaneously multi-view, fast, consistent, and useful for real hardware policy evaluation and planning, strengthening the case that practical omnimodal systems must be optimized for downstream control. Dream-Tac further shows that tactile sensing and contact-aware fusion are important additions for contact-rich manipulation, where vision alone is not enough. AVI-Bench adds an evaluation perspective: broader modality support still needs to be validated through staged perception, understanding, and reasoning tests that expose failure modes and robustness limits. The tutorial on world models and physical AI ties these threads together by emphasizing shared predictive structure, the explicit/implicit world-model distinction, and the open challenges of long-horizon planning, hierarchical reasoning, and autonomous goal formation.

See also: [[summaries/embodied-trajectory-coupled-vlas]], [[summaries/latent-video-world-models]], [[summaries/memoryvla-temporal-memory]], [[summaries/dream-rich-robot-manipulation]], [[summaries/avi-bench-omni-mllms]], [[summaries/weaver-world-model]], [[summaries/world-models-physical-ai]]

See also: [[summaries/wild-streaming-video]]

See also: [[summaries/echo-memory-action-worlds]]

See also: [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]]

See also: [[summaries/modular-serving-multimodal-models]]

See also: [[summaries/mu0-trace-world-model]]