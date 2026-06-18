---
sources: [summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models.md, summaries/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models.md, summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit.md, summaries/0030 - Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation.md, summaries/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning.md, summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training.md, summaries/0025 - Towards Text-Mask Consistency in Medical Image Segmentation.md, summaries/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics.md, summaries/0016 - How Well Does GPT-4o Understand Vision? Evaluating Multimodal Foundation Models on Standard Computer Vision Tasks.md, summaries/0013 - FingerTip 20K - A Benchmark for Proactive and Personalized Mobile LLM Agents.md, summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification.md]
brief: Learning that aligns and fuses information across multiple modalities.
---

# Multi-Modal Learning

## Definition
Multi-modal learning is a machine learning approach that combines information from multiple distinct data sources or modalities into a shared model. Rather than processing a single input type in isolation, it learns how complementary signals relate, reinforce one another, and support downstream reasoning.

A modality can be text, image, audio, video, 3D structure, tabular data, graphs, sensor streams, or other structured inputs. The central goal is not merely to ingest several inputs at once, but to learn useful cross-modal relationships and representations that are more informative, robust, and task-aware.

In modern systems, multi-modal learning also includes **generation across modalities**, not just representation learning. That means the model must decide not only how to combine inputs, but also how to preserve each modality’s structure during decoding, prediction, or synthesis. This makes multimodal design a joint problem in **alignment**, **fusion**, **reasoning**, and **generation**.

## Why It Matters
Many real-world problems cannot be fully solved from one modality alone. Different sources often capture different aspects of the same object or phenomenon. By fusing them, a model can:

- recover missing or sparse information,
- improve predictive performance,
- capture relationships that are invisible in a single modality,
- and produce more complete representations of complex systems.

Multi-modal learning is especially important when the task requires both semantic understanding and grounding in structure, context, geometry, or time. See also [[concepts/representation-alignment]] and [[concepts/enzyme-representation-learning]].

It also matters because multimodal systems often fail in subtle ways: one modality can dominate, alignment can be unstable, generation can become inconsistent, or evaluation can miss important cross-modal errors.

A recurring issue is the **optimization dilemma** between understanding and generation. As shown in [[summaries/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models]], improving one capability can come at the expense of the other when both compete inside a shared model. That paper suggests that multimodal systems may need explicit multi-step reasoning loops, such as **generate-understand-regenerate**, to balance these objectives.

This tradeoff is not limited to image-text systems. In [[summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models]], a static 3D humanoid mesh is animated by first generating a motion video from a text prompt and then transferring that motion back to the mesh through an SMPL-based optimization pipeline. The method shows how multimodal generation can bridge 2D video priors and 3D structure, but also how careful alignment is needed when one modality is used as an intermediate representation for another.

## Core Idea
The central idea is to build a shared representation space in which information from different modalities can interact productively. Depending on the task, this may happen through:

- late fusion of modality-specific outputs,
- cross-attention or other joint encoders,
- contrastive or alignment objectives,
- soft-label supervision,
- bidirectional fusion pathways,
- prompt-based translation of one modality into another,
- hybrid generation schemes that treat each modality differently,
- recursive, step-wise generation procedures that preserve cross-modal consistency,
- or hierarchical pruning and injection strategies that reduce unnecessary computation while keeping the active fusion path intact.

The best design depends on whether the modalities are naturally comparable, whether they are noisy or missing, and whether the downstream task is classification, retrieval, generation, segmentation, or structured prediction.

A recurring lesson is that effective multi-modal learning is not just about feature concatenation. It is about **alignment**, **modality balance**, **task-appropriate interaction**, and increasingly **hierarchical control over where and when modalities interact**.

The newest multimodal generation work adds another lesson: when understanding and generation conflict, a direct one-shot generator may be suboptimal. R3-style procedures in [[summaries/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models]] show that the model can be asked to generate, reflect on the result using its understanding ability, and then refine the output. This makes generation itself a structured multimodal reasoning process rather than a single decoding step.

The humanoid animation paper extends this idea into graphics: video diffusion models act as a motion prior, while the 3D mesh and SMPL body model provide the structural anchor needed to make the generated motion usable in a 3D asset pipeline.

## Common Design Pattern
A multi-modal pipeline typically includes:

1. **Separate encoders** for each modality.
2. **Fusion or alignment** to combine information.
3. A **task head** for prediction or generation.

In some systems, modality-specific outputs are kept separate until late in the pipeline. In others, the model learns a deeply shared latent space from the beginning. The key challenge is not just concatenating features, but learning how modalities complement one another without letting one modality dominate or distort the others.

For generation tasks, the pipeline may also include a **sampling or decoding strategy** that is specialized for each modality. For example, text may be generated autoregressively while audio or image content may benefit from parallel or diffusion-style generation. This makes multi-modal learning a joint problem in both representation and generation design.

A related challenge is **efficiency**. Modern multimodal foundation models often process many visual tokens, and the cost of those tokens can dominate training and inference. HiDrop shows that multimodal pipelines can be made more efficient by respecting the structure of fusion itself rather than pruning uniformly. Its **late injection** bypasses passive shallow layers, **concave pyramid pruning** adapts pruning intensity across depth, and **early exit** stops computation once enough visual information has been preserved. This makes hierarchical token reduction part of the multimodal design pattern, not just an optimization trick. See [[concepts/vision-token-pruning]], [[concepts/model-efficiency]], and [[concepts/early-exit]].

The R3 paper adds a complementary design pattern for generation: **multi-step refinement**. Instead of assuming that one pass should solve both understanding and generation, the model alternates between producing an output and using internal understanding to diagnose and improve it. This suggests that the generation head itself may need to behave like a reasoning loop in unified multimodal systems.

The humanoid animation paper provides another concrete pattern: use one modality to propose dynamics, then use a structural representation to transfer those dynamics into a target domain. Here, the generated video is not the final output; it is an intermediate bridge between prompt semantics and 3D mesh animation.

## In Domain-Specific Representation Learning
Multi-modal learning is often used to combine complementary scientific or structured signals into a stronger predictive representation.

In [[summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification]], the model jointly encodes:

- **sequence information**,
- **structure information**,
- **active-site information**.

The paper argues that enzyme function prediction benefits from combining these modalities because each one contributes a different view of enzyme behavior and function.

### Role in the Method
PoinnCARE uses multi-modal learning to build functional enzyme representations that are:

- **richer than sequence-only embeddings**,
- better aligned with biological structure,
- and more effective for hierarchical classification.

The model also applies **graph diffusion** and **alignment techniques** to reduce sparsity and bring modalities into a shared space. This makes the learning process more coherent across inputs. See [[concepts/graph-diffusion]] and [[concepts/hyperbolic-embedding]].

## In Multimodal Foundation Models
Multi-modal learning also appears in modern foundation models that connect images, text, and increasingly audio.

In [[summaries/0016 - How Well Does GPT-4o Understand Vision? Evaluating Multimodal Foundation Models on Standard Computer Vision Tasks]], multimodal foundation models such as GPT-4o, Gemini, Claude, Qwen2-VL, and Llama 3.2 are evaluated on standard computer vision tasks.

That paper shows that these models are strong generalists, but they are still not competitive with specialist vision systems on tasks such as:

- semantic segmentation,
- object detection,
- image classification,
- depth prediction,
- surface normal prediction.

The study also finds that these models tend to do better on **semantic** tasks than on **geometric** tasks, which suggests that image-text training builds useful recognition abilities but weaker spatial and 3D understanding. Reasoning-capable models improve some geometric tasks, indicating that explicit reasoning can help with visual structure.

### Broader Implication
This broadens multi-modal learning beyond data fusion in domain-specific models. In frontier multimodal systems, multi-modal learning is also a way to bridge representational mismatches across modalities and interfaces:

- dense visual outputs must be expressed through text prompts,
- API-only models must be evaluated without access to weights,
- and benchmark tasks may need prompt chaining to make outputs comparable.

This highlights an important pattern: multi-modal learning is not only about combining modalities, but also about **bridging representational mismatches** across modalities and interfaces.

It also connects to the understanding-generation dilemma. A model may appear competent on recognition tasks yet still struggle when generation requires it to preserve semantics, geometry, and textual constraints simultaneously. R3-style iterative refinement is one response to this mismatch.

## In Hierarchical Vision Token Reduction
HiDrop, from [[summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit]], is a direct example of multi-modal learning as **modality-efficient fusion design**.

The paper argues that current vision-token pruning methods often assume shallow MLLM layers are equally useful, when in practice early layers may be mostly passive and active fusion begins later. HiDrop uses this observation to reshape how image tokens enter and move through the model.

### What HiDrop Adds to the Concept
HiDrop contributes three multimodal design ideas:

- **Late Injection**: visual tokens are introduced only where active fusion begins, rather than being processed by shallow layers that contribute little.
- **Concave Pyramid Pruning**: pruning rates vary with depth instead of following a rigid schedule, reflecting the hierarchical function of the network.
- **Early Exit**: the model can stop pruning dynamically when the remaining visual stream is sufficiently refined.

### Why It Matters for Multi-Modal Learning
HiDrop shows that multimodal learning is not only about how modalities are fused, but also about **where fusion should happen** and **how much computation each stage deserves**. This is important for MLLMs because visual tokens can create a large quadratic cost, and inefficient token handling can limit both training and inference.

The method further adds practical mechanisms such as:

- **persistent positional encoding**,
- **FlashAttention-compatible token selection**,
- and **parallel decoupling of vision computation**.

These choices matter because they preserve the speed benefits of pruning instead of hiding overhead in token management.

### What It Suggests About Multimodal Structure
HiDrop reinforces a broader lesson: multimodal systems are often **hierarchical rather than flat**. Some layers mainly carry modality-specific information, some layers begin meaningful fusion, and some layers can be skipped or exited early once their role is fulfilled. That makes token reduction, fusion timing, and layer function part of the same design space.

## In Fraud Forensics and Scientific Document Analysis
Multi-modal learning is especially valuable when the task requires fine-grained inspection of scientific documents, figures, and text together.

In [[summaries/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics]], the benchmark evaluates [[concepts/multimodal-large-language-models|MLLMs]] on visual fraud reasoning in scientific papers. THEMIS combines authentic retracted-paper cases with realistic synthetic manipulations and tests whether models can detect subtle evidence across multiple fraud scenarios.

### Why THEMIS Extends the Concept
THEMIS shows that multi-modal learning is not only useful for broad image-language understanding, but also for **forensic reasoning over scientific evidence**. The benchmark includes:

- over **4,000 questions**,
- **seven scenarios**,
- **five fraud types**,
- **16 fine-grained manipulation operations**,
- and a high proportion of **complex-texture images**.

This makes the task harder than ordinary captioning or generic visual question answering, because models must integrate layout, texture, visual anomalies, and document context.

### Capability-Level Evaluation
A key contribution of THEMIS is the mapping from fraud types to **five core visual fraud reasoning capabilities**. This reveals that multi-modal systems may be uneven: a model can perform well on one kind of visual interpretation while failing on another.

The paper’s results reinforce a broader lesson for multi-modal learning:

- integration across modalities is not enough,
- models must also support **fine-grained cross-modal reasoning**,
- and benchmark design must reflect the complexity of real-world evidence.

Even the best-performing model in the study, GPT-5, achieves only **56.15% overall performance**, showing that current MLLMs remain limited on realistic fraud forensics tasks.

## In Medical Image Segmentation
Multi-modal learning is also crucial in medical image segmentation, where text descriptions and pixel-level masks must remain consistent.

In [[summaries/0025 - Towards Text-Mask Consistency in Medical Image Segmentation]], the authors study vision-language segmentation models that can produce masks conflicting with their accompanying text, especially when prompts describe multiple sites or multiple lesions.

### Why the Problem Happens
The paper identifies two common multi-modal failure modes:

- **templated, repetitive clinical language** causes hard contrastive learning to create many false negatives, which weakens image-text alignment;
- **vision-dominant one-way cross-attention** lacks a language-dominant, spatially aware pathway, so textual semantics are not injected into the visual domain effectively.

This is an important multi-modal learning lesson: poor alignment objectives and asymmetric fusion can lead to outputs that are individually plausible but mutually inconsistent.

### C2Seg as a Multi-Modal Design Pattern
The proposed **Consistency-enhanced Two-stage Segmentation (C2Seg)** combines two multi-modal ideas:

1. **Cluster-aware Contrastive Learning** in pretraining, which uses a frozen strong baseline to build an intra-batch text similarity matrix as soft labels. This reduces false-negative conflicts and encourages more discriminative visual representations.
2. **Bidirectional Complementary Attention** in fusion, where each modality dominates along its own path. This encourages deeper interaction and better structural consistency between visual and textual representations.

The method also adds **KAN-based Attention Gating** to increase multimodal feature expressiveness. Importantly, the approach improves both segmentation accuracy and text-mask consistency **without updating the language encoder**.

### Broader Implication
This paper shows that multi-modal learning for dense prediction is not just about matching text and image embeddings. It must also preserve **spatial consistency**, **modality balance**, and **structured output fidelity**. In segmentation tasks, the model must not merely understand what the text says; it must ensure that the mask matches the described entities and relationships.

## In Audio-Language Modeling
Multi-modal learning also extends to audio-text systems, where text and speech have different dependency structures and should not necessarily be modeled with the same generation rule.

In [[summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training]], the authors propose **Text-to-Talk (TtT)**, a unified audio-text framework that combines **autoregressive text generation** with **non-autoregressive audio diffusion** in a single Transformer.

### Why This Is a Multi-Modal Learning Advance
The paper argues that existing interleaved audio-text models are often too autoregressive, even though the modalities behave differently:

- **text** mainly depends on target-target relations,
- **audio** mainly depends on source-target relations.

TtT uses the **any-order AR property of absorbing discrete diffusion** to create a unified training objective for both modalities. This is a strong example of multi-modal learning because the model does not merely fuse audio and text features; it also assigns each modality a generation mechanism that better matches its structure.

### Key Multi-Modal Design Choices
TtT introduces several ideas that generalize to other multimodal models:

- **modality-aware attention**, which enforces causal decoding for text while allowing bidirectional modeling within audio spans;
- **training strategies** that reduce train-test mismatch;
- **block-wise diffusion inference**, which synthesizes audio in parallel and supports variable-length outputs.

The method improves performance on **Audio-QA**, **ASR**, **AAC**, and **speech-to-speech** benchmarks, showing that a hybrid AR/NAR design can outperform purely AR or purely NAR approaches.

### Broader Implication
TtT suggests that multimodal systems can benefit from **modality-specific generation dynamics** rather than forcing all modalities into one sequence model. This is especially relevant for [[concepts/non-autoregressive-learning]], [[concepts/discrete-diffusion]], and future [[concepts/speech-to-speech-systems]].

## In Any-Step and Few-Step Generative Modeling
Multi-modal learning also intersects with generation methods that aim to produce outputs in very few steps while remaining stable and scalable.

In [[summaries/0030 - Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation]], the paper introduces **N-th order Recursive Consistent velocity field estimation for Generative Modeling (RCGM)**, a framework that unifies existing few-step generators and extends them to higher-order recursion.

### Why This Matters for Multi-Modal Learning
RCGM is not only a generative modeling advance; it also reveals a broader multi-modal principle: when a system must generate complex outputs under tight step budgets, the model often benefits from **structure-aware recursive alignment** rather than a single monolithic decoding rule.

The paper shows that conventional one-step methods such as consistency and MeanFlow models can be viewed as **1st-order RCGM** special cases. That unification matters because it links different fast-generation approaches under one shared velocity-field formulation.

### Key Findings
RCGM extends this idea to **higher-order recursion** (
N \ge 2\), and the higher-order version is reported to be:

- more stable during training,
- better suited to large-scale models,
- and strong enough to support state-of-the-art few-step generation.

The paper reports two notable results:

- A **675M diffusion transformer** reaches **1.48 FID** on ImageNet 256×256 in just **2 sampling steps**.
- A **20B unified multimodal model** can be trained stably with full parameters and achieves a **0.86 GenEval score** in **2 steps**.

### Broader Implication
RCGM highlights a pattern that also appears throughout multimodal learning: the best systems are often those that preserve consistency across stages, rather than forcing all information into a single brittle transformation. In this sense, RCGM connects fast generation to the broader theme of **cross-modal and cross-step consistency**.

## In Motion Generation and 3D Character Animation
Multi-modal learning is not limited to text-image or audio-text models. It also appears in graphics tasks where text, image, video, and 3D geometry must work together.

In [[summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models]], the authors synthesize 4D humanoid mesh animation from a static 3D mesh and a text prompt by first generating a video conditioned on the mesh render and then transferring the motion into the 3D character through an SMPL-based optimization stage.

### What This Adds to the Concept
This paper shows a distinctly multimodal pipeline in which:

- **text** describes the desired motion,
- **rendered images** condition the video model,
- **generated video** serves as a motion prior,
- **SMPL** provides a structural bridge,
- and the **3D mesh** becomes the final animated target.

That is a strong example of multi-modal learning as **cross-domain motion transfer** rather than simple fusion.

### Why It Matters
The method is important because it demonstrates that video diffusion models can supply rich motion knowledge even when the final output is not a video. Instead, the video acts as an intermediate motion representation that can be optimized into a 3D animation.

This reinforces a broader multimodal lesson: sometimes the best way to solve a task is not to predict the final modality directly, but to route through a modality that better captures the latent structure of the phenomenon.

### Relation to Other Multimodal Ideas
The animation pipeline is closely related to:

- [[concepts/cross-modal-alignment]] because motion must remain consistent between video and mesh,
- [[concepts/multimodal-generation]] because one modality is generated to control another,
- [[concepts/representation-alignment]] because SMPL acts as the common anchor,
- and [[concepts/3d-human-motion]] because the task is fundamentally about transferring human motion across representations.

## Cross-Cutting Lesson from Understanding vs. Generation
The new multimodal optimization paper adds a central design warning for the whole field: a model can become better at producing outputs while becoming worse at understanding them, or vice versa. That means the internal objectives for generation and understanding are not always naturally aligned.

The R3 framework suggests a practical response:

- break generation into **multiple steps**,
- use the model’s understanding ability to inspect intermediate outputs,
- and then **refine** the result.

This shifts multimodal learning away from purely one-shot synthesis and toward **self-evaluating generation loops**. For unified multimodal models, this is especially important because the same system may need to:

- reason over images, text, audio, or motion,
- preserve modality-specific constraints,
- and still generate coherent outputs under a shared optimization objective.

In other words, multimodal learning is increasingly about balancing not just multiple modalities, but multiple roles: **understander**, **generator**, and **critic/refiner**.

## Common Challenges
Multi-modal learning introduces several recurring difficulties:

- **representation mismatch**: different modalities may not have compatible structure,
- **missing modalities**: some inputs may be absent at inference time,
- **modality dominance**: one source can overwhelm others,
- **false negatives in contrastive learning**: semantically similar samples may be pushed apart,
- **asymmetric fusion**: one modality may contribute more strongly than the other,
- **alignment quality**: weak cross-modal matching can reduce performance,
- **evaluation**: benchmarks may need special handling when outputs are not naturally comparable,
- **generation mismatch**: one modality may prefer autoregressive decoding while another works better with parallel or diffusion-based generation,
- **step-wise instability**: fast generation methods may become brittle when scaling to large or multimodal models,
- **token inefficiency**: visual or other high-dimensional modalities can dominate computation unless pruning or early-exit mechanisms are used,
- **understanding-generation conflict**: optimizing generation can reduce understanding performance, and optimizing understanding can reduce generative quality,
- **motion-transfer ambiguity**: video-generated motion may not map cleanly onto 3D bodies without an explicit structural intermediary such as SMPL.

The GPT-4o vision benchmark paper is a good example of the evaluation challenge, because it translates standard computer vision tasks into text-promptable forms in order to compare proprietary multimodal systems fairly. THEMIS is another strong example, because it measures fraud reasoning through structured scenarios and capability mappings rather than a single coarse score. C2Seg adds a further lesson: evaluation must also check whether the model’s textual and spatial outputs remain consistent with one another. TtT extends this further by showing that evaluation should also respect different generation dynamics across modalities. RCGM adds a final layer: evaluation of few-step systems must consider both quality and training stability at scale. HiDrop adds an efficiency-specific challenge: a multimodal model can be structurally correct yet still waste substantial compute unless token reduction is aligned with the hierarchy of fusion. R3 adds yet another issue: a multimodal system may need intermediate self-critique to avoid trading understanding away for generation quality. The humanoid animation paper adds one more: multimodal intermediates must be geometrically transferable, not merely semantically plausible.

## Summary of the Pattern
Across biological modeling, vision-language foundation models, scientific fraud forensics, medical segmentation, audio-language generation, hierarchical vision pruning, few-step generative modeling, and humanoid mesh animation, multi-modal learning follows the same core principle: combine complementary evidence so the model can reason more completely than any single modality would allow.

But the best systems do more than fuse inputs. They:

- align modalities into a usable shared space,
- preserve modality-specific strengths,
- reduce false alignment signals,
- support reasoning that spans semantics, structure, geometry, and fine-grained evidence,
- maintain consistency between textual descriptions and structured outputs such as masks,
- choose generation mechanisms that fit each modality’s dependence structure,
- use recursive or step-wise formulations when single-pass generation is unstable or insufficient,
- apply hierarchical pruning, late injection, or early exit when a modality’s compute cost threatens scalability,
- transfer motion or other dynamics through an intermediate representation when direct generation would be too unconstrained,
- and resolve understanding-generation tension through explicit reflection and refinement loops.

## Related Concepts
- [[concepts/hyperbolic-embedding]]
- [[concepts/hierarchical-classification]]
- [[concepts/representation-alignment]]
- [[concepts/graph-diffusion]]
- [[concepts/enzyme-representation-learning]]
- [[concepts/vision-benchmarks]]
- [[concepts/multimodal-foundation-models]]
- [[concepts/scientific-integrity]]
- [[concepts/visual-reasoning]]
- [[concepts/benchmark-design]]
- [[concepts/cross-modal-alignment]]
- [[concepts/cross-attention]]
- [[concepts/multimodal-fusion]]
- [[concepts/text-mask-consistency]]
- [[concepts/contrastive-learning]]
- [[concepts/medical-image-segmentation]]
- [[concepts/kolmogorov-arnold-networks]]
- [[concepts/non-autoregressive-learning]]
- [[concepts/discrete-diffusion]]
- [[concepts/speech-to-speech-systems]]
- [[concepts/fast-sampling]]
- [[concepts/velocity-fields]]
- [[concepts/generative-model-training]]
- [[concepts/multimodal-generation]]
- [[concepts/vision-token-pruning]]
- [[concepts/model-efficiency]]
- [[concepts/early-exit]]
- [[concepts/transformer-optimization]]
- [[concepts/hierarchical-fusion]]
- [[concepts/token-selection]]
- [[concepts/generation-understanding-tradeoff]]
- [[concepts/reason-reflect-refine]]
- [[concepts/multistep-generation]]
- [[concepts/3d-human-motion]]
- [[concepts/video-diffusion-models]]
- [[concepts/smpl]]
- [[concepts/motion-optimization]]
- [[summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification]]
- [[summaries/0016 - How Well Does GPT-4o Understand Vision? Evaluating Multimodal Foundation Models on Standard Computer Vision Tasks]]
- [[summaries/0024 - THEMIS - Towards Holistic Evaluation of MLLMs for Scientific Paper Fraud Forensics]]
- [[summaries/0025 - Towards Text-Mask Consistency in Medical Image Segmentation]]
- [[summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training]]
- [[summaries/0030 - Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation]]
- [[summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit]]
- [[summaries/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models]]
- [[summaries/0047 - Animating the Uncaptured - Humanoid Mesh Animation with Video Diffusion Models]]

See also: [[summaries/0013 - FingerTip 20K - A Benchmark for Proactive and Personalized Mobile LLM Agents]]

See also: [[summaries/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning]]