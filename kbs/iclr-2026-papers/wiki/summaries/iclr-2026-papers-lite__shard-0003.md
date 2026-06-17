---
doc_type: short
full_text: sources/iclr-2026-papers-lite__shard-0003.md
---

# ICLR 2026 Accepted Papers — Shard 0003

This shard is a lightweight source-library index of accepted ICLR 2026 papers from OpenReview. It preserves provenance, venue metadata, local PDF paths, and short TLDRs for each paper.

## What this shard covers

The papers in this shard span a broad slice of machine learning, with especially strong coverage of:

- [[concepts/foundation-models]] and LLM post-training, reasoning, alignment, and agentic systems
- [[concepts/reinforcement-learning]] and RL for reasoning, control, and offline settings
- [[concepts/generative-models]] including diffusion, discrete diffusion, and inference scaling
- [[concepts/interpretability]] and mechanistic analysis of neural networks and transformers
- [[concepts/datasets-and-benchmarks]] for evaluation, safety, robustness, and human-model gaps
- robotics, computer vision, physical sciences, optimization, and learning theory

## Notable themes across the shard

### 1) Alignment, safety, privacy, and value modeling
Several papers focus on evaluating and shaping model behavior under safety constraints, including jailbreak robustness, unlearning, watermarking, hallucination detection, alignment under non-verifiable domains, and emergent misalignment.

Representative papers:

- Modal Aphasia: memory access failure in unified multimodal models
- Adversarial Déjà Vu: jailbreak dictionary learning
- Every Language Model Has a Forgery-Resistant Signature
- WARP: Weight Teleportation for Attack-Resilient Unlearning Protocols
- PropensityBench: latent safety risks in LLM agents
- Reward Models Inherit Value Biases from Pretraining
- OpenAgentSafety: real-world agent safety evaluation
- Persona Features Control Emergent Misalignment
- VeriTrail: closed-domain hallucination detection with traceability

### 2) Reasoning, test-time scaling, and self-correction
A large cluster of papers studies how models reason, plan, and improve with more inference-time compute or structured feedback.

Representative papers:

- The Markovian Thinker: linear scaling of reasoning
- Multiple Token Divergence: measuring in-context computation density
- Once-More: continuous self-correction via perplexity-guided intervention
- Thought Branches: interpreting reasoning via resampling
- Mode-conditioning unlocks superior test-time compute scaling
- RL for Reasoning by Adaptively Revealing Rationales
- Inpainting-Guided Policy Optimization for Diffusion LLMs
- p-less Sampling: hyperparameter-free decoding

### 3) Diffusion and generative modeling
This shard contains a strong group of papers on diffusion models, discrete diffusion language models, classifier-free guidance, and sampling theory.

Representative papers:

- FutureFill: fast generation from convolutional sequence models
- Scaling Behavior of Discrete Diffusion Language Models
- SPG: Sandwiched Policy Gradient for Masked Diffusion Language Models
- A Joint Diffusion Model with Pre-Trained Priors for RNA Sequence-Structure Co-Design
- EigenScore: OOD detection using posterior covariance in diffusion models
- A Unification of Discrete, Gaussian, and Simplicial Diffusion
- What Exactly Does Guidance Do in Masked Discrete Diffusion Models

### 4) Interpretability and mechanistic understanding
Many papers probe what networks represent and how they compute, from attribution and sparse autoencoders to concept learning and circuit analysis.

Representative papers:

- TIMESLIVER: explainable time series classification
- Mixing Mechanisms: how LMs retrieve bound entities in context
- Priors in Time: missing inductive biases for LM interpretability
- Path Channels and Plan Extension Kernels in Sokoban RNNs
- Circuit Insights: interpretability beyond activations
- Learning Concept Bottleneck Models from Mechanistic Explanations
- Neologism Learning for Controllability and Self-Verbalization
- HETA: Hessian-Enhanced Token Attribution

### 5) Benchmarks, evaluation, and data curation
The shard includes numerous datasets and benchmarks aimed at better evaluation of LLMs, agents, multimodal systems, and specialized scientific tasks.

Representative papers:

- HUME: human-model performance gap in text embeddings
- GDPval: economically valuable real-world tasks
- ResearchRubrics: prompts and rubrics for deep research agents
- SealQA: search-augmented reasoning benchmark
- RefineBench: refinement capability via checklists
- SimBench: simulating human behaviors with LLMs
- OpenApps: UI agent reliability under environment variation
- CitySeeker: embodied urban navigation benchmark

### 6) Robotics, control, and embodied AI
This shard also contains a substantial robotics and autonomy thread, including robot learning, policy evaluation, co-design, and tool use.

Representative papers:

- LeRobot: open-source end-to-end robot learning library
- VLMgineer: VLMs as robotic toolsmiths
- RAVEN: equivariant robot learning with RGB cameras
- DataMIL: data selection for robot imitation learning
- Much Ado About Noising: generative robotic control
- Accelerated co-design of robots through morphological pretraining
- WorldGym: world model as an environment for policy evaluation

## Additional cross-cutting concepts worth linking

Potential concept pages that could connect multiple papers in this shard:

- [[concepts/llm-alignment]]
- [[concepts/reasoning-and-test-time-scaling]]
- [[concepts/diffusion-models]]
- [[concepts/mechanistic-interpretability]]
- [[concepts/benchmarks-and-evaluation]]
- [[concepts/robot-learning]]
- [[concepts/scientific-machine-learning]]
- [[concepts/agent-safety]]
- [[concepts/representation-learning]]

## Structure of the shard

Each entry records:

- paper title
- primary area and venue
- authors
- OpenReview link
- PDF URL
- local mirrored PDF path and file status
- keywords
- TLDR

This makes the shard useful as both a provenance-preserving catalog and a launch point for deeper synthesis across themes.

## Overall takeaway

Shard 0003 captures a snapshot of ICLR 2026 work centered on LLM alignment, reasoning, diffusion/generative modeling, interpretability, benchmark design, and robotics, with many papers emphasizing evaluation and control of modern AI systems.

## Related Concepts
- [[concepts/llm-reasoning-and-alignment]]
- [[concepts/reinforcement-learning-for-adaptation]]
- [[concepts/scientific-ml]]
