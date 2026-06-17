---
sources: [summaries/iclr-2026-papers-lite__shard-0004.md, summaries/iclr-2026-papers-lite__shard-0003.md, summaries/iclr-2026-papers-lite__shard-0002.md]
brief: Generative models synthesize and steer data across vision, text, science, and control.
---

# Generative Models

Generative models are machine learning methods that learn a data distribution well enough to synthesize new samples, refine noisy inputs, or steer generation under constraints. In practice, this includes diffusion models, flow-based models, latent-variable models, autoregressive generators, and newer hybrid systems that mix generation with reasoning or control.

This concept appears prominently across [[summaries/iclr-2026-papers-lite__shard-0002]], [[summaries/iclr-2026-papers-lite__shard-0003]], and [[summaries/iclr-2026-papers-lite__shard-0004]], where many papers focus on improving generation quality, controllability, efficiency, alignment, and evaluation.

## Core ideas

Generative models in these shards are used for:

- **Image, video, and multimodal generation**: synthesizing or editing visual content with better fidelity and controllability
- **Audio and speech generation**: producing speech, music, or audio representations with richer semantics and style control
- **Text and reasoning generation**: using generative objectives for LLM post-training, self-correction, and test-time computation
- **Latent-space generation**: learning intermediate representations that make generation more efficient or interpretable
- **Reward-aligned generation**: adapting generators to human preferences, task rewards, or safety constraints
- **Scientific and physical simulation**: generating trajectories, molecules, proteins, PDE solutions, or other structured scientific outputs
- **Evaluation-aware generation**: using generative models as part of benchmark construction, verification, or agent testing

## Major themes across the shards

### Diffusion, masked diffusion, and flow-based generation

Several papers refine diffusion or flow matching to improve sample quality, speed, stability, or controllability:

- *FutureFill: Fast Generation from Convolutional Sequence Models*
- *Scaling Behavior of Discrete Diffusion Language Models*
- *SPG: Sandwiched Policy Gradient for Masked Diffusion Language Models*
- *A Joint Diffusion Model with Pre-Trained Priors for RNA Sequence-Structure Co-Design*
- *EigenScore: OOD Detection using Posterior Covariance in Diffusion Models*
- *A Unification of Discrete, Gaussian, and Simplicial Diffusion*
- *The Diffusion Duality, Chapter II: $\Psi$-Samplers and Efficient Curriculum*
- *What Exactly Does Guidance Do in Masked Discrete Diffusion Models*
- *Improving Reasoning for Diffusion Language Models via Group Diffusion Policy Optimization*
- *Improving Classifier-Free Guidance in Masked Diffusion: Low-Dim Theoretical Insights with High-Dim Impact*
- *When Scores Learn Geometry: Rate Separations under the Manifold Hypothesis*
- *A Scalable Constant-Factor Approximation Algorithm for $W_p$ Optimal Transport* (as a geometric foundation adjacent to generative transport)

The new shard extends this theme with several additional diffusion and flow papers, including:

- *Diffusion Negative Preference Optimization Made Simple*
- *LVTINO: LAtent Video consisTency INverse sOlver for High Definition Video Restoration*
- *Learn to Guide Your Diffusion Model*
- *Measurement Score-Based Diffusion Model*
- *Forward-Learned Discrete Diffusion: Learning how to noise to denoise faster*
- *Decoupled MeanFlow: Turning Flow Models into Flow Maps for Accelerated Sampling*
- *Latent Stochastic Interpolants*
- *Taming Score-Based Denoisers in ADMM: A Convergent Plug-and-Play Framework*
- *Shortcut Diffusion Training with Cumulative Consistency Loss: An Optimal Control View*
- *Dual-Path Condition Alignment for Diffusion Transformers*
- *On the Interpolation Effect of Score Smoothing in Diffusion Models*
- *Ultra-Fast Language Generation via Discrete Diffusion Divergence Instruct*
- *Latent Wavelet Diffusion For Ultra High-Resolution Image Synthesis*
- *JavisDiT* and *JavisDiT++* for joint audio-video generation

A common pattern is to move beyond plain sampling and introduce a controlled inference process, such as guidance, curriculum learning, policy optimization, or geometry-aware steering.

### Generative language modeling and reasoning

A large subset of the shards uses generative modeling as the core training or inference mechanism for LLMs and reasoning systems:

- *The Markovian Thinker: Architecture-Agnostic Linear Scaling of Reasoning*
- *Mode-conditioning unlocks superior test-time compute scaling*
- *Learning from Synthetic Data Improves Multi-hop Reasoning*
- *Once-More: Continuous Self-Correction for Large Language Models via Perplexity-Guided Intervention*
- *p-less Sampling: A Robust Hyperparameter-Free Approach for LLM Decoding*
- *DPad: Efficient Diffusion Language Models with Suffix Dropout*
- *Dual-objective Language Models: Training Efficiency Without Overfitting*
- *Making, Not Taking, the Best of N*
- *Calibrating Verbalized Confidence with Self-Generated Distractors*
- *Antislop: A Comprehensive Framework for Identifying and Eliminating Repetitive Patterns in Language Models*
- *Learning is Forgetting; LLM Training As Lossy Compression*

The new shard adds more work showing how generation and reasoning are becoming tightly coupled:

- *DRPO: Efficient Reasoning via Decoupled Reward Policy Optimization*
- *Learning to Reason over Continuous Tokens with Reinforcement Learning*
- *Front-Loading Reasoning: The Synergy between Pretraining and Post-Training Data*
- *SwiReasoning: Switch-Thinking in Latent and Explicit for Pareto-Superior Reasoning LLMs*
- *Learning to Reason as Action Abstractions with Scalable Mid-Training RL*
- *AgentGym-RL: An Open-Source Framework to Train LLM Agents for Long-Horizon Decision Making via Multi-Turn RL*
- *Learning Facts at Scale with Active Reading*
- *SPRIG: Improving Large Language Model Performance by System Prompt Optimization*
- *Cache What Lasts: Token Retention for Memory-Bounded KV Cache in LLMs*
- *Bottlenecked Transformers: Periodic KV Cache Consolidation for Generalised Reasoning*
- *Beyond a Million Tokens: Benchmarking and Enhancing Long-Term Memory in LLMs*
- *Learning Efficient and Interpretable Multi-Agent Communication*

These papers show that generative modeling is increasingly tied to reasoning, calibration, compression, and efficient inference rather than only next-token prediction.

### Latent structure, controllability, and interpretability

Some papers use latent variables or hidden trajectories to make generation more efficient and more interpretable:

- *LoopFormer: Elastic-Depth Looped Transformers for Latent Reasoning via Shortcut Modulation*
- *Multiple Token Divergence: Measuring and Steering In-Context Computation Density*
- *Thought Branches: Interpreting LLM Reasoning Requires Resampling*
- *Path Channels and Plan Extension Kernels: a Mechanistic Description of Planning in a Sokoban RNN*
- *Neologism Learning for Controllability and Self-Verbalization*
- *Circuit Insights: Towards Interpretability Beyond Activations*
- *Hessian-Enhanced Token Attribution (HETA): Interpreting Autoregressive LLMs*

The new shard reinforces this link with work such as:

- *Causality ≠ Invariance: Function and Concept Vectors in LLMs*
- *Task Vectors, Learned Not Extracted: Performance Gains and Mechanistic Insights*
- *Narrow Finetuning Leaves Clearly Readable Traces in Activation Differences*
- *Signal in the Noise: Polysemantic Interference Transfers and Predicts Cross-Model Influence*
- *AbsTopK: Rethinking Sparse Autoencoders For Bidirectional Features*
- *Taming Polysemanticity in LLMs: Theory-Grounded Feature Recovery via Sparse Autoencoders*

This connects generative modeling with [[concepts/interpretability]] and [[concepts/foundation-models]], since latent states often serve as proxies for internal reasoning or decision-making.

### Multimodal and unified generation

The shards include multimodal systems that synthesize across image, text, speech, audio, and video:

- *MANZANO: A Simple and Scalable Unified Multimodal Model with a Hybrid Vision Tokenizer*
- *UALM: Unified Audio Language Model for Understanding, Generation and Reasoning*
- *DiffuDETR: Rethinking Detection Transformers with Denoising Diffusion Process*
- *Unified Multi-Modal Interactive and Reactive 3D Motion Generation via Rectified Flow*
- *Zebra-CoT: A Dataset for Interleaved Vision-Language Reasoning*
- *Constantly Improving Image Models Need Constantly Improving Benchmarks*
- *Densemarks: Learning Canonical Embeddings for Human Heads Images via Point Tracks*
- *Learnable Fractional Superlets with a Spectro-Temporal Emotion Encoder for Speech Emotion Recognition*

The new shard adds several multimodal and audio-video generation systems:

- *MultiMat: Multimodal Program Synthesis for Procedural Materials using Large Multimodal Models*
- *One Patch Doesn’t Fit All: Adaptive Patching for Native-Resolution Multimodal Large Language Models*
- *SPIKE-RL: Video-LLMs meet Bayesian Surprise*
- *R-WoM: Retrieval-Augmented World Model For Computer-use Agents*
- *VisualPrompter: Semantic-Aware Prompt Optimization with Visual Feedback for Text-to-Image Synthesis*
- *FlexiVoice: Enabling Flexible Style Control in Zero-Shot TTS with Natural Language Instructions*
- *Speech and voice style control* via instruction-based generation

These papers show that generative models increasingly operate across modalities rather than within a single domain.

### Generative models for science, biology, and physical systems

Generative modeling also appears in scientific and decision-making settings:

- *SigmaDock: Untwisting Molecular Docking with Fragment-Based SE(3) Diffusion*
- *SynCoGen: Synthesizable 3D Molecule Generation via Joint Reaction and Coordinate Modeling*
- *A Joint Diffusion Model with Pre-Trained Priors for RNA Sequence-Structure Co-Design*
- *CFO: Learning Continuous-Time PDE Dynamics via Flow-Matched Neural Operators*
- *Count Bridges enable Modeling and Deconvolving Transcriptomic Data*
- *The False Promise of Zero-Shot Super-Resolution in Machine-Learned Operators*
- *Splat Regression Models*
- *Continuum Transformers Perform In-Context Learning by Operator Gradient Descent*
- *Rapid Training of Hamiltonian Graph Networks Using Random Features*

The new shard broadens the scientific scope with:

- *Iterative Distillation for Reward-Guided Fine-Tuning of Diffusion Models in Biomolecular Design*
- *A Diffusion Model to Shrink Proteins While Maintaining Their Function*
- *Graph Diffusion Transformers are In-Context Molecular Designers*
- *VCWorld: A Biological World Model for Virtual Cell Simulation*
- *TusoAI: Agentic Optimization for Scientific Methods*
- *Learning residue level protein dynamics with multiscale Gaussians*
- *FlowCast: Advancing Precipitation Nowcasting with Conditional Flow Matching*
- *ConfHit: Conformal Generative Design with Oracle-Free Guarantees*
- *Measurement Score-Based Diffusion Model* for inverse problems from noisy measurements

Here, generation is not just artistic synthesis; it becomes a tool for simulation, molecular design, scientific inference, and physical prediction.

### Generative models for agents, control, and robotics

The shard also contains work that uses generation for policy learning, planning, and embodied control:

- *WorldGym: World Model as An Environment for Policy Evaluation*
- *Much Ado About Noising: Dispelling the Myths of Generative Robotic Control*
- *VLMgineer: Vision-Language Models as Robotic Toolsmiths*
- *RAVEN: End-to-end Equivariant Robot Learning with RGB Cameras*
- *DataMIL: Selecting Data for Robot Imitation Learning with Datamodels*
- *Accelerated co-design of robots through morphological pretraining*
- *Simulation to Rules: A Dual-VLM Framework for Formal Visual Planning*

The new shard adds more generation-for-control work:

- *Verififier-free Test-Time Sampling for Vision-Language-Action Models*
- *Discrete Diffusion for Reflective Vision-Language-Action Models in Autonomous Driving*
- *Guided Flow Policy: Learning from High-Value Actions in Offline Reinforcement Learning*
- *Geometry of Uncertainty: Learning Metric Spaces for Multimodal State Estimation in RL*
- *Decoupled Q-Chunking* and *Local Reinforcement Learning with Action-Conditioned Root Mean Squared Q-Functions*
- *HWC-Loco: A Hierarchical Whole-Body Control Approach to Robust Humanoid Locomotion*

These papers treat generation as a way to simulate environments, generate action sequences, or build better policies.

### Evaluation, verification, and benchmark construction

Generative models are also used as part of evaluation pipelines and benchmark creation:

- *ResearchRubrics: A Benchmark of Prompts and Rubrics For Evaluating Deep Research Agents*
- *GDPval: Evaluating AI Model Performance on Real-World Economically Valuable Tasks*
- *HUME: Measuring the Human-Model Performance Gap in Text Embedding Tasks*
- *SealQA: Raising the Bar for Reasoning in Search-Augmented Language Models*
- *OpenEstimate: Evaluating LLMs on Reasoning Under Uncertainty with Real-World Data*
- *OpenApps: Simulating Environment Variations to Measure UI Agent Reliability*
- *SimBench: Benchmarking the Ability of Large Language Models to Simulate Human Behaviors*
- *RefineBench: Evaluating Refinement Capability of Language Models via Checklists*

The new shard adds several benchmark and evaluation-oriented generation systems:

- *MCPMark: A Benchmark for Stress-Testing Realistic and Comprehensive MCP Use*
- *SPARTA: Scalable and Principled Benchmark of Tree-Structured Multi-hop QA over Text and Tables*
- *SportR: A Benchmark for Multimodal Large Language Model Reasoning in Sports*
- *TrustGen: A Platform of Dynamic Benchmarking on the Trustworthiness of Generative Foundation Models*
- *A Benchmark for Deep Information Synthesis*
- *KRAMABENCH: A Benchmark for AI Systems on Data-to-Insight Pipelines over Data Lakes*
- *WARC-Bench: Web Archive based Benchmark for GUI Subtask Executions*
- *BEAM* and *LIGHT* for long-term memory benchmarking and improvement
- *Search Arena: Analyzing Search-Augmented LLMs*
- *Kaleidoscope: In-language Exams for Massively Multilingual Vision Evaluation*

This highlights a shift from using generative models only to produce outputs, to using them as synthetic evaluators, benchmark builders, and simulation engines.

## Common technical patterns

Across the papers in these shards, generative modeling is often paired with:

- **Guidance or steering** to shape outputs toward target properties
- **Preference optimization** to align outputs with human or task feedback
- **Latent-space compression** to reduce compute and improve controllability
- **Inference-time adaptation** to trade compute for quality when needed
- **Structured constraints** from geometry, physics, program structure, or planning objectives
- **Sampling theory** to improve decoding, diversity, calibration, or robustness
- **Evaluation-aware training** where the generation process itself is shaped by downstream metrics or benchmarks

## Relationship to other concepts

Generative models here strongly overlap with:

- [[concepts/foundation-models]] — many reasoning and post-training methods use generative objectives
- [[concepts/reinforcement-learning]] — especially when generation is optimized by reward or preference
- [[concepts/optimization]] — when generation is steered by search, guidance, or constrained objectives
- [[concepts/alignment-and-safety]] — for preference tuning, jailbreak resistance, and safe outputs
- [[concepts/physical-science-ml]] — for proteins, molecules, PDEs, transcriptomics, and simulation
- [[concepts/robotics-and-planning]] — for trajectory generation, world models, and control
- [[concepts/interpretability]] — when latent trajectories or internal states are examined as reasoning objects
- [[concepts/datasets-and-benchmarks]] — when generative systems are used to build or evaluate benchmarks

## Takeaway

In these shards, generative models are not just about producing realistic samples. They are increasingly used as controllable, reward-aware, and structure-aware systems for reasoning, editing, simulation, evaluation, and scientific discovery.
