---
sources: [summaries/flow-reversal-steering.md, summaries/guitrans2act-behaviors.md, summaries/iterative-visual-self-correction.md, summaries/modular-serving-multimodal-models.md, summaries/omnidirector-camera-cloning.md, summaries/weaver-world-model.md, summaries/vla-recurrent-memory.md, summaries/serf-feature-map.md, summaries/maskwam-prompting.md, summaries/personadrive-vla-agents.md, summaries/foresight-navigation-clue-reasoning.md, summaries/real-time-autoregressive-policies.md, summaries/navwam-goal-navigation.md, summaries/vladrivebench-cot-action.md, summaries/repwam-action-tokenizers.md, summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation.md, summaries/manual-source.md, summaries/vessel-trajectory-llm-forecasting.md, summaries/avi-bench-omni-mllms.md, summaries/caprl-verifiable-rewards.md, summaries/egoprimo-motion-control.md, summaries/omnigamearena-ue5-benchmark.md, summaries/spacevln-spatial-memory-reasoning.md, summaries/view-level-evidence-id.md, summaries/closed-loop-reading-heuristics.md, summaries/structured-driving-retrieval.md, summaries/ct-vam-vision-action-model.md, summaries/video-llm-interventions.md, summaries/gear-vla-geometry-actions.md, summaries/wild-streaming-video.md, summaries/crossing-intention-vlm.md]
brief: Multimodal models that reason over visual scenes and actions from language
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2249
focusopia_cluster_tags:
  - focusopia/cluster/verifiable-rewards-2249
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verification-1981
  - focusopia/cluster/verification-2216
  - focusopia/cluster/verifiable-rewards-2249
---

# Vision-Language Models

## Overview
Vision-language models ([[vision-language-models]]) are multimodal AI systems that connect visual inputs—images, video, live streams, GUI traces, or embodied observation sequences—with natural language understanding and generation. They are used for tasks that require describing scenes, answering questions, grounding references, planning actions, reasoning over temporal evidence, or converting observation streams into operational knowledge.

In practice, VLMs can serve as general-purpose perception-and-reasoning models. They may be prompted directly in a zero-shot setting, adapted to a specific domain with methods like [[parameter-efficient-fine-tuning]], or embedded inside larger embodied systems that plan, act, remember, critique, and explain. Their usefulness increases when the visual task depends on contextual cues beyond raw appearance, such as motion, scene dynamics, human attention signals, long-range temporal continuity, view selection, interaction evidence embedded in a trace, or improvement across repeated attempts.

A growing theme across applications is that VLMs are often asked not just to identify what is visible, but to interpret **how a scene unfolded**. This includes reading exploratory failures, inferring latent preconditions, recovering the action chain that best explains a sequence of observations, identifying which visual source actually supports an answer, understanding how performance changes when the model is allowed to reflect and refine its approach, and connecting observed context to downstream motion or action.

Another important direction is **online spatial understanding**. The source [[summaries/stream3d-vlm-online-3d-spatial-understanding-with-incremental-geometry-priors]] shows that VLMs can be extended beyond offline image or clip analysis into streaming 3D perception, where the model must process continuous input, decide when to respond, and incrementally integrate geometry priors. This pushes the concept further toward real-time embodied understanding and [[streaming-vision-language-models]].

A newer direction is **latent reasoning for low-latency vision-language-action systems**. In [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]], OneVL trains compact latent reasoning tokens using language explanation, visual future prediction, and trajectory objectives, then removes auxiliary decoders at inference. This places VLMs in a broader design space where explicit textual reasoning, compact latent representations, world-model supervision, and action planning are traded off against latency and deployment constraints.

Foresight adds another important pattern: **iterative clue discovery for open-world navigation**. In [[summaries/foresight-navigation-clue-reasoning]], a finetuned VLM alternates between proposing image-space motion plans and critiquing them using the language goal and visual context. Subsequent plans are conditioned on prior critiques, so the model can refine its route before acting. This makes VLMs useful not only for perception or explanation, but for identifying which environmental cues matter for navigation in open-set settings.

A related embodied pattern is **object-centric mask prompting and prediction**. In [[summaries/maskwam-prompting]], MaskWAM unifies mask inputs and mask prediction inside a Mixture of Transformers for World Action Models. The paper shows that text-only conditioning can be ambiguous in cluttered scenes, while RGB prediction can remain weakly grounded in task-irrelevant background cues. By using masks both as explicit prompts and as prediction targets, MaskWAM creates stronger spatial anchors and semantic supervision, improving manipulation performance on LIBERO, RoboTwin, and real-world tasks. This is an important extension of VLM-style reasoning: instead of grounding only in language, the model grounds action in object-level visual structure.

A closely related capability is **iterative visual self-correction**. The source [[summaries/iterative-visual-self-correction]] shows that VLMs can fail badly when naively prompted to iterate over rendered visualizations of their own predictions. However, it also demonstrates that self-correction can be learned with a closed-loop training recipe called Iterative Visual Thinking (IVT), where the model predicts a bounding box, observes the prediction rendered on the image, and refines it using visual feedback. This pushes VLMs beyond one-shot grounding toward reflective spatial reasoning and suggests that refinement loops can be trained rather than assumed.

A more recent and complementary direction is **GUI-to-action semantics extraction**. In [[summaries/guitrans2act-behaviors]], GUITrans2Act introduces Teach VLM, which translates mobile screen trajectories into step-wise operational knowledge: short natural-language descriptions of action types, target UI elements, textual arguments, and execution order. This shifts VLMs from static UI recognition toward dynamic action comprehension. The resulting procedural text becomes an interpretable bridge between human demonstrations and downstream screen agents, making mobile automation more reusable and easier to inspect.

## Core capabilities
- Visual question answering and closed-ended classification
- Scene understanding and object/context reasoning
- Multimodal instruction following
- Domain adaptation for specialized tasks
- Video-based reasoning when temporal information matters
- Streaming video understanding for open-ended, continuous inputs
- Online 3D spatial understanding from streaming video
- Incremental integration of geometry priors for temporal perception
- Proactive interaction under real-time constraints
- Long-horizon memory for persistent multimodal context
- Trace interpretation for exploratory manipulation and other interactive settings
- Recovery of minimal-success action chains from multimodal evidence
- View-level evidence identification in multi-view scenes
- Iterative self-improvement through reflection-like prompt refinement
- Cross-round evaluation of score dynamics, not just first-attempt accuracy
- Generalization assessment on held-out task variants
- Egocentric motion understanding and generation for embodied control
- SMPL-based human or humanoid motion reconstruction, generation, and forecasting
- Language-conditioned motion priors for interactive robotics
- Latent reasoning and [[chain-of-thought-compression]] for lower-latency multimodal inference
- Future-frame or world-model prediction as auxiliary supervision for planning-aware VLMs
- Vision-language-action reasoning for autonomous driving and embodied control
- Open-world navigation clue discovery and plan critique
- Iterative motion refinement before execution
- Mask prompting for object-centric grounding in cluttered scenes
- Mask prediction as semantic supervision for world-action models
- Spatial anchoring for ambiguous language-conditioned manipulation
- Closed-loop visual self-correction through rendered feedback
- Training-time refinement traces for spatial grounding
- GUI trajectory interpretation into operational knowledge
- Step-wise action semantics extraction from mobile demonstrations
- Interpretable procedural references for screen-based execution agents

## Why they matter
VLMs reduce the need to train a separate model for every visual reasoning task. Instead, a single model can be prompted or fine-tuned to handle many tasks that combine perception and language. This makes them attractive for applications in robotics, driving, assistive systems, gaming, mobile automation, and safety-critical prediction.

A growing frontier is **streaming intelligence**: models that do not just analyze finished clips, but process unbounded video streams in real time. This is important for video-call assistants, live commentary, embodied robots, and other systems that must decide when to respond, remember what happened hours earlier, and stay within latency constraints. In this setting, the VLM backbone alone is not enough; deployment infrastructure and training data must also support continuous interaction.

The Stream3D-VLM result adds a 3D-specific version of this idea. It shows that online spatial understanding benefits from three complementary ingredients: an autoregressive control policy that learns when to respond, incremental geometry priors that are injected into the visual stream, and compression that keeps long-context decoding manageable. The broader implication is that future VLMs for robotics and physical intelligence will likely need to be both **temporal** and **geometry-aware**, not only language-conditioned.

Another emerging use case is **exploratory trace reading**. In this setting, the model must infer a latent precondition from a failed attempt and use that clue to recover the correct action sequence. The source [[summaries/closed-loop-reading-heuristics]] shows that even strong VLMs and embodied multimodal LLMs can misread these traces when given raw video or proprioception alone. That work suggests that VLM performance depends not only on better inputs, but also on better **reading heuristics** that tell the model how to interpret the evidence.

A related concern is **evidence grounding** in multi-view environments. The source [[summaries/view-level-evidence-id]] shows that a model can produce a plausible answer while relying on the wrong camera view. This makes answer accuracy alone an incomplete metric for autonomous-driving-style reasoning. Evaluations must sometimes separate the tasks of choosing the right view, answering with oracle evidence, and making a joint prediction in one pass.

A newer evaluation pattern appears in game-agent benchmarks such as [[summaries/omnigamearena-ue5-benchmark]]. OmniGameArena evaluates VLM agents in twelve Unreal Engine 5 games across Solo, PvP, and Coop settings using a unified action interface. It goes beyond cold-start scores by introducing the **Improvement Dynamics Curve (IDC)**, which measures how performance changes over multiple reflection rounds and whether the learned skill transfers to held-out variants. This is an important reminder that VLMs used as agents should be judged not only on first-pass competence, but also on their capacity for iterative improvement and robustness under repeated interaction.

The EgoPriMo result extends this broader view of VLMs into **embodied motion control**. In [[summaries/egoprimo-motion-control]], the model learns an **egocentric motion prior** from human demonstrations and uses a text prompt plus egocentric observations to reconstruct, generate, and forecast full-body motion. This highlights a practical pattern for robotics: vision-language models can act as structured priors for humanoid behavior, not just as scene describers or question answerers. By modeling body dynamics, egocentric visual context, and language together, VLM-style systems can support interactive control policies that generalize across tasks and missing modalities.

Foresight expands the robotics story from motion priors to **plan-dependent cue reasoning**. In [[summaries/foresight-navigation-clue-reasoning]], the VLM does not merely identify navigation cues in advance; it alternates between proposing routes and critiquing them so that new clues can emerge from the tentative plan itself. This matters for open-world mapless navigation, where relevant signals may include ramps, signs, detours, or other environmental features that only become useful once the model is actively considering how to move.

OneVL adds a latency-focused argument for why VLMs matter in real-time embodied settings. In autonomous driving and other safety-oriented domains, long textual chain-of-thought can be too slow because it must be generated sequentially. [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]] shows a different pattern: use textual reasoning and future visual prediction as training-time supervision, compress that reasoning into latent tokens, and execute the reasoning path in one parallel inference step. This connects VLMs to [[latent-reasoning]], [[chain-of-thought-compression]], [[world-models]], [[reasoning-efficiency]], and [[test-time-compute-control]].

MaskWAM adds a complementary lesson for embodied VLMs and WAMs: when the task is manipulation in cluttered scenes, **explicit object masks can be a better spatial interface than text alone**. The model uses mask prompting to reduce referential ambiguity and mask prediction to provide semantic supervision that suppresses background noise. This suggests that future VLM-style systems for robotics may need more than language grounding and more than pixel prediction; they may need object-level visual interfaces that directly encode what should be manipulated.

Iterative Visual Thinking adds another complementary lesson: **self-correction can be learned as a spatial capability**. The paper shows that naïve iterative prompting can collapse performance, but a two-phase training recipe—synthetic correction traces plus GRPO with an IoU reward—can turn visual feedback into a stable refinement mechanism. For VLMs, this means reflection is not just a prompting trick; it can be an explicit training objective for better grounding and more reliable box refinement.

GUITrans2Act further broadens the role of VLMs from perception into **procedural behavior understanding**. Rather than only answering what is on the screen, the model learns to summarize what the user is doing in action-oriented language. This makes VLMs useful as an intermediary layer for automation systems that need both interpretability and reusable task structure.

## How they are used
VLMs are commonly used in two ways:

- **Direct prompting**: the model is queried zero-shot on a visual task.
- **Task adaptation**: the model is tuned for a domain or workflow using techniques like [[parameter-efficient-fine-tuning]] or task-specific training objectives.

For streaming settings, the design shifts further toward systems that combine model adaptation with runtime support. The goal is to preserve responsiveness while maintaining memory and interaction quality across long sessions.

For online 3D perception, another pattern is **incremental geometry injection**. Stream3D-VLM uses a lightweight Visual-Spatial Feature Integration module to keep geometry priors aligned with the streaming visual input, and a Geometry-Adaptive Voxel Compression module to reduce context cost. This suggests a general recipe for future [[streaming-vision-language-models]]: learn when to speak, keep geometry synchronized with observation time, and compress tokens without discarding spatial structure.

For trace-centric embodied tasks, a newer pattern is **closed-loop distillation**. Instead of updating the model weights at inference time, a training-time agent inspects labeled traces and compresses its interpretation into a short natural-language prompt, sometimes called a distilled reading heuristic. The frozen VLM then receives the raw trace plus the heuristic as prompt context. This turns a brittle multimodal recognition problem into a more structured read-and-reason workflow.

For multi-view driving tasks, another pattern is **view-level evidence identification**. Rather than asking only for an answer, the model must first identify which synchronized camera view provides the evidence for that answer. The benchmark in [[summaries/view-level-evidence-id]] evaluates this with camera-view selection, oracle QA given the golden view, and joint prediction, exposing grounding failures that conventional answer-only evaluation can miss.

For game-agent settings, VLMs can be part of a broader reflection loop. OmniGameArena's IDC framework shows how a tool-using reflector LLM can refine a bounded skill prompt over multiple rounds, making it possible to observe whether a VLM-based agent improves, plateaus, or overfits. This kind of evaluation is especially useful when the model operates in interactive environments where adaptation is part of the task, not just an optional enhancement.

For humanoid control, VLMs can supply a learned motion prior rather than only visual recognition. EgoPriMo demonstrates a single checkpoint that can reconstruct, generate, and forecast SMPL motion from egocentric inputs and language. Its **Triple-stream DiT** jointly models body motion, egocentric visual context, and text, while task-conditioning masks let one model handle multiple objectives and missing inputs. This suggests a design pattern in embodied AI where language is a coarse control signal and vision-language reasoning is used to produce actionable motion trajectories.

For open-world navigation, VLMs can be used as **iterative cue reasoners**. Foresight alternates between image-space plan proposal and critique, conditioning each later plan on the critique history. Its reward-model-guided reinforcement learning helps align the model with open-set behavior preferences, making the VLM better at selecting and updating the clues that actually matter for motion planning.

For autonomous-driving VLA systems, OneVL demonstrates **one-step latent reasoning**. During training, latent tokens are supervised by a language decoder that reconstructs textual chain-of-thought, a visual world-model decoder that predicts future-frame tokens, and trajectory/planning objectives. At inference time, the auxiliary decoders are discarded and the latent tokens are prefilled in parallel. This preserves the distinction between explicit textual CoT, continuous or tokenized latent reasoning, recurrent reasoning loops, working-memory mechanisms, and dynamic reasoning-depth control.

For manipulation in cluttered scenes, MaskWAM uses **mask prompting and mask prediction** as a unified interface. A target object's mask can be provided in the first frame as a spatial prompt, while future masks are predicted as supervision. This makes the model more robust in language-ambiguous environments and suggests that object masks can serve as a practical grounding signal for WAMs and VLM-adjacent control systems.

For spatial self-correction, IVT shows a different usage pattern: render the model's own prediction back onto the image and train the model to revise based on that visual feedback. This makes the model's output part of its next input and turns box prediction into a closed-loop refinement problem rather than a one-off classification.

For GUI behavior understanding, Teach VLM in [[summaries/guitrans2act-behaviors]] treats screen trajectories as teachable demonstrations. It extracts operation-relevant keyframes, translates them into short operational statements, and then uses that text as a procedural reference for a downstream execution agent. This is a useful pattern for mobile assistants, task replay systems, and interpretable automation.

## Example from the source documents
In [[summaries/crossing-intention-vlm]], the authors use VLMs to decode pedestrian crossing intention from short egocentric video clips. They frame the task as closed-ended visual question answering and compare several state-of-the-art VLMs in a zero-shot setting.

Key takeaways from that study:
- Zero-shot VLMs achieved moderate gains over random guessing, but showed limited higher-level traffic reasoning.
- Parameter-efficient fine-tuning substantially improved performance.
- Adding contextual cues like ego motion, vehicle motion, and eye gaze improved prediction further.
- A fine-tuned Qwen3-VL-2B model achieved a new state of the art for egocentric pedestrian intent decoding.

In [[summaries/wild-streaming-video]], the authors extend the VLM framing to unbounded streaming video. They introduce three pieces:
- **Streaming-Train-248K**, a dataset and training objective for streaming interaction and understanding
- **Streaming Harness**, a plug-and-play runtime that adds proactive interaction, 12-hour memory, and sub-second processing
- **Streaming-Eval**, a benchmark for in-the-wild streaming scenarios

That work shows that VLMs need both stronger temporal reasoning and system-level support to function as deployable streaming assistants and embodied agents.

In [[summaries/closed-loop-reading-heuristics]], VLMs are used in a more specialized embodied setting: exploratory manipulation trace QA. The paper shows that a distilled one-line heuristic can significantly improve chain prediction over raw modality baselines, across both simulator and real-robot tasks. It also shows that the same heuristic can be reused as the sole specification for one-shot programmatic classifiers. This is an important example of how VLMs can benefit from compact, task-specific interpretation rules rather than only from larger models or more raw sensory data.

In [[summaries/view-level-evidence-id]], VLMs are evaluated on multi-view autonomous-driving scenes where the model must identify the supporting camera view before answering. The benchmark includes 122 conflict-centric question-answer pairs from 73 NuScenes scenes and covers causality, counterfactual reasoning, and intent prediction. This is a concrete example of why VLM evaluation should include evidence-source identification, not just answer correctness.

In [[summaries/omnigamearena-ue5-benchmark]], VLMs are benchmarked as game agents in a unified UE5 environment. The paper highlights a broader evaluation philosophy: do not stop at first-attempt scores, but measure how agents improve across reflection rounds and whether learned skills transfer to unseen variants. This makes VLMs relevant not only as perception systems, but also as components of adaptive interactive agents.

In [[summaries/egoprimo-motion-control]], a VLM-like multimodal motion system is used to learn egocentric priors for humanoid control. The model reconstructs, generates, and forecasts full-body motion from egocentric observations and text, and its outputs can be executed by a Unitree humanoid controller. This broadens the VLM concept from understanding scenes to producing structured embodied behavior.

In [[summaries/stream3d-vlm-online-3d-spatial-understanding-with-incremental-geometry-priors]], the model moves beyond offline 3D understanding into a streaming 3D setting. It learns online response timing, injects geometry priors incrementally, and uses voxel compression to handle long context efficiently. The result is a concrete example of how VLMs may evolve into online spatial reasoners for robotics and physical intelligence.

In [[summaries/foresight-navigation-clue-reasoning]], the model uses iterative critique to surface navigation-relevant clues and refine action proposals before execution. This is a strong example of a VLM used as a planning partner rather than a passive observer.

In [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]], OneVL uses VLM-style multimodal supervision for autonomous-driving reasoning and planning. It compresses textual chain-of-thought into compact latent tokens while also supervising those tokens with future-frame prediction and trajectory objectives. The important design lesson is that explanation can be used as a training signal without requiring verbose explanation generation at deployment time.

In [[summaries/maskwam-prompting]], MaskWAM shows that object masks can serve as both prompts and predictions, improving grounding for WAMs on robotic manipulation tasks. This is a useful reminder that VLMs in embodied settings often benefit from intermediate visual structure, not just language or raw pixels.

In [[summaries/iterative-visual-self-correction]], Iterative Visual Thinking demonstrates that spatial self-correction can be trained as a closed-loop VLM skill. The paper’s main lesson is that feedback-rendered refinement is powerful only when the model is trained to use it; otherwise iterative prompting may degrade performance instead of improving it.

In [[summaries/guitrans2act-behaviors]], Teach VLM translates mobile GUI interactions into operational knowledge and uses that knowledge to guide screen-based execution agents. This is a particularly clear example of a VLM serving as an interpretable interface between human demonstrations and reusable automation.

## Related concepts
- [[egocentric-vision]]
- [[parameter-efficient-fine-tuning]]
- [[traffic-intention-prediction]]
- [[context-aware-prediction]]
- [[streaming-video]]
- [[streaming-vision-language-models]]
- [[online-3d-spatial-understanding]]
- [[geometry-priors]]
- [[real-time-processing]]
- [[long-term-memory]]
- [[embodied-ai]]
- [[closed-loop-distillation]]
- [[embodied-trace-reasoning]]
- [[minimal-success-action-chains]]
- [[visual-grounding]]
- [[multimodal-reasoning]]
- [[autonomous-driving-ai]]
- [[multi-view-mlm]]
- [[ai-agents-autonomy-and-verification]]
- [[reflection]]
- [[benchmarking]]
- [[autonomous-agents]]
- [[humanoid-control]]
- [[motion-generation]]
- [[egocentric-motion-priors]]
- [[vision-language-action-models]]
- [[latent-reasoning]]
- [[latent-planning]]
- [[chain-of-thought-compression]]
- [[world-models]]
- [[future-frame-prediction]]
- [[reasoning-efficiency]]
- [[test-time-compute-control]]
- [[autonomous-driving-planning]]
- [[open-world-navigation]]
- [[plan-critique-loops]]
- [[clue-reasoning]]
- [[object-centric-learning]]
- [[mask-prompting]]
- [[mask-prediction]]
- [[spatial-grounding]]
- [[summaries/crossing-intention-vlm]]
- [[summaries/wild-streaming-video]]
- [[summaries/closed-loop-reading-heuristics]]
- [[summaries/view-level-evidence-id]]
- [[summaries/omnigamearena-ue5-benchmark]]
- [[summaries/egoprimo-motion-control]]
- [[summaries/stream3d-vlm-online-3d-spatial-understanding-with-incremental-geometry-priors]]
- [[summaries/foresight-navigation-clue-reasoning]]
- [[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]]
- [[summaries/maskwam-prompting]]
- [[summaries/iterative-visual-self-correction]]
- [[summaries/guitrans2act-behaviors]]

## Notes
VLMs are especially effective when visual recognition alone is not enough and the task benefits from semantic, situational, temporal, trace-based, geometry-aware, or planning-aware reasoning. In safety-oriented and interactive settings, they often work best when combined with additional context, persistent memory, evidence-selection objectives, reflection loops, motion priors, latent reasoning mechanisms, object-level prompts, and runtime support rather than used as standalone image classifiers.

OneVL also suggests that future VLM systems may separate **training-time explanation** from **inference-time reasoning execution**. A model can learn from textual chain-of-thought, visual world-model objectives, and trajectory targets while deploying only compact latent tokens for fast action selection.

Foresight adds a complementary lesson: VLMs can be most useful when they are allowed to revise which clues matter before committing to action. That makes iterative critique a first-class part of embodied reasoning, not just a debugging aid.

MaskWAM adds another complementary lesson: when language is ambiguous and scenes are cluttered, the strongest grounding signal may be an object mask rather than a sentence. In that regime, the VLM acts less like a text interpreter and more like an object-centric spatial controller.

Iterative Visual Thinking adds a final lesson: self-correction should be treated as a trainable skill. If a model is expected to refine predictions from rendered feedback, the training loop must explicitly reward stable improvement across steps.

GUITrans2Act adds a mobile-automation perspective: VLMs can turn raw GUI trajectories into reusable operational knowledge. That makes them valuable not only for understanding what happened on a screen, but for explaining how to repeat it.

See also: [[summaries/gear-vla-geometry-actions]]

See also: [[summaries/video-llm-interventions]]

See also: [[summaries/ct-vam-vision-action-model]]

See also: [[summaries/structured-driving-retrieval]]

See also: [[summaries/spacevln-spatial-memory-reasoning]]

See also: [[summaries/caprl-verifiable-rewards]]

See also: [[summaries/avi-bench-omni-mllms]]

See also: [[summaries/vessel-trajectory-llm-forecasting]]

## Related Documents
- [[summaries/manual-source]]

See also: [[summaries/repwam-action-tokenizers]]

See also: [[summaries/vladrivebench-cot-action]]

See also: [[summaries/navwam-goal-navigation]]

See also: [[summaries/real-time-autoregressive-policies]]

See also: [[summaries/personadrive-vla-agents]]

See also: [[summaries/serf-feature-map]]

See also: [[summaries/vla-recurrent-memory]]

See also: [[summaries/weaver-world-model]]

See also: [[summaries/omnidirector-camera-cloning]]

See also: [[summaries/modular-serving-multimodal-models]]

See also: [[summaries/flow-reversal-steering]]