---
sources: [summaries/iclr-2026-papers-lite__shard-0004.md, summaries/iclr-2026-papers-lite__shard-0003.md, summaries/iclr-2026-papers-lite__shard-0002.md]
brief: ML for scientific systems, dynamics, and discovery under domain constraints
---

# Scientific Machine Learning

Scientific machine learning applies machine learning to problems in the physical, biological, and engineering sciences, especially where models must respect domain structure, dynamics, and measurable laws. In this wiki, the concept is represented across [[summaries/iclr-2026-papers-lite__shard-0002]], [[summaries/iclr-2026-papers-lite__shard-0003]], and [[summaries/iclr-2026-papers-lite__shard-0004]], with papers spanning proteins, molecules, materials, physics, robotics, neuroscience, time series, control, and scientific benchmarks.

## What this concept includes

Scientific ML is not just "ML used on science data." It usually involves one or more of the following:

- Learning from structured scientific observations such as sequences, graphs, fields, molecules, proteins, trajectories, images, or multimodal experimental data
- Building models that encode scientific priors like symmetry, conservation, geometry, inductive structure, or causal constraints
- Using generative models, representation learning, control, or optimization to support discovery, simulation, and design
- Evaluating methods on tasks tied to fidelity, physical plausibility, experimental utility, calibration, or scientific reasoning

## Key themes across these shards

### 1) Biology, biomedicine, and molecular systems

Scientific ML often focuses on biological structure and function, from molecules to cells to medical data.

Representative papers include:

- *A Joint Diffusion Model with Pre-Trained Priors for RNA Sequence-Structure Co-Design* uses diffusion modeling for RNA design.
- *Count Bridges enable Modeling and Deconvolving Transcriptomic Data* extends diffusion-style modeling to count-valued transcriptomic data.
- *Low rank adaptation of chemical foundation models generate effective odorant representations* adapts foundation models for odorant-receptor prediction and representation learning.
- *Modeling the Density of Pixel-level Self-supervised Embeddings for Unsupervised Pathology Segmentation in Medical CT* uses self-supervised density estimation for pathology segmentation.
- *Musculoskeletal simulation of limb movement biomechanics in Drosophila melanogaster* builds a 3D, data-driven musculoskeletal model for biomechanics and motor control.
- *SigmaDock: Untwisting Molecular Docking with Fragment-Based SE(3) Diffusion* applies geometric generative modeling to molecular docking.
- *SynCoGen: Synthesizable 3D Molecule Generation via Joint Reaction and Coordinate Modeling* generates molecules with both reaction feasibility and geometry in mind.
- *Can we generate portable representations for clinical time series data using LLMs?* studies whether LLMs can produce transferrable ICU time-series representations.
- *VCWorld: A Biological World Model for Virtual Cell Simulation* integrates biological knowledge and LLM reasoning to generate interpretable drug-perturbation responses and mechanistic hypotheses.
- *Learning residue level protein dynamics with multiscale Gaussians* learns protein dynamics and fast ensemble generation with lightweight SE(3)-invariant modeling.
- *A Diffusion Model to Shrink Proteins While Maintaining Their Function* explores constrained protein design for bioengineering and medicinal applications.
- *One protein is all you need* shows that per-protein self-supervised customization improves generalization across models and tasks.
- *Graph Diffusion Transformers are In-Context Molecular Designers* frames inverse molecular design as an in-context generative task.
- *Iterative Distillation for Reward-Guided Fine-Tuning of Diffusion Models in Biomolecular Design* uses reward-guided diffusion for biomolecular design.
- *Take Note: Your Molecular Dataset Is Probably Aligned* studies orientation bias and equivariance issues in molecular datasets.

These papers connect scientific ML with [[concepts/representation-learning]], [[concepts/generative-models]], and domain-aware modeling of biological structure.

### 2) Physics, PDEs, dynamical systems, and control

A major scientific ML thread is learning or accelerating physical dynamics, particularly when the system is governed by differential equations or conservation laws.

Representative papers include:

- *(U)NFV: (Un)Supervised Neural Finite Volume Methods for Solving Hyperbolic PDEs* learns conservation-law dynamics and handles shocks and discontinuities.
- *CFO: Learning Continuous-Time PDE Dynamics via Flow-Matched Neural Operators* learns PDE dynamics in continuous time with flow matching.
- *Rapid Training of Hamiltonian Graph Networks Using Random Features* accelerates Hamiltonian neural network training with random features.
- *Continuum Transformers Perform In-Context Learning by Operator Gradient Descent* interprets transformer-based PDE solving through operator optimization.
- *The False Promise of Zero-Shot Super-Resolution in Machine-Learned Operators* shows limitations of zero-shot super-resolution and proposes multi-resolution training.
- *Tensor learning with orthogonal, Lorentz, and symplectic symmetries* develops equivariant tensor learning for structured physical symmetries.
- *A New Approach to Controlling Linear Dynamical Systems* gives an online-control algorithm with spectral filtering and improved running time.
- *Ads that Stick: Near-Optimal Ad Optimization through Psychological Behavior Models* uses dynamical user models to schedule ads.
- *Understanding the Role of Training Data in Test-Time Scaling* develops theory for test-time scaling and in-context learning in linear-attention settings.
- *On learning linear dynamical systems in context with attention layers* studies how attention implements online learning for linear dynamical systems.
- *A Theoretical Analysis of Mamba’s Training Dynamics* examines feature filtering and generalization in state-space models.
- *Learning Koopman Representations with Controllability Guarantees* learns Koopman representations for nonlinear dynamical systems with control guarantees.
- *Time-Gated Multi-Scale Flow Matching for Time-Series Imputation* uses flow matching for dynamical imputation.
- *Adaptive Conformal Anomaly Detection with Time Series Foundation Models for Signal Monitoring* combines conformal prediction and foundation models for monitoring sequential signals.

These works show that scientific ML often depends on [[concepts/optimization]], [[concepts/representation-learning]], and explicit modeling of geometry, symmetry, and conservation.

### 3) Robotics, embodied control, and simulation

Scientific ML also appears in robotics and embodied AI, where data, simulation, and control are tightly coupled.

Representative papers include:

- *LeRobot: An Open-Source Library for End-to-End Robot Learning* provides infrastructure for robot learning.
- *DataMIL: Selecting Data for Robot Imitation Learning with Datamodels* uses data influence modeling for better imitation-learning data curation.
- *RAVEN: End-to-end Equivariant Robot Learning with RGB Cameras* applies SE(3)-equivariant learning to visual robot policies.
- *Much Ado About Noising: Dispelling the Myths of Generative Robotic Control* analyzes why generative models work well as control policies.
- *Accelerated co-design of robots through morphological pretraining* studies robot co-design through pretraining over morphology.
- *WorldGym: World Model as An Environment for Policy Evaluation* uses world models as environments for policy evaluation.
- *DistMLIP: A Distributed Inference Platform for Machine Learning Interatomic Potentials* supports scalable atomistic simulation.
- *MATHMO: Automated Mathematical Modeling Through Adaptive Search* fits into scientific modeling and discovery workflows.
- *HWC-Loco: A Hierarchical Whole-Body Control Approach to Robust Humanoid Locomotion* uses hierarchical control to balance performance and safety.
- *Geometry of Uncertainty: Learning Metric Spaces for Multimodal State Estimation in RL* learns a dynamics-aligned latent metric for multimodal state estimation.
- *Verifier-free Test-Time Sampling for Vision-Language-Action Models* improves robotic manipulation with test-time scaling.
- *Discrete Diffusion for Reflective Vision-Language-Action Models in Autonomous Driving* targets autonomous driving with discrete diffusion.

This cluster connects scientific ML with [[concepts/reinforcement-learning]], simulation, and design-space exploration.

### 4) Neuroscience, cognitive science, and brain-aligned modeling

Scientific ML also includes models that probe or emulate neural and cognitive systems.

Representative papers include:

- *Representational Alignment Across Model Layers and Brain Regions with Multi-Level Optimal Transport* aligns neural representations with brain data.
- *An Information-Theoretic Framework For Optimizing Experimental Design To Distinguish Probabilistic Neural Codes* helps design experiments to separate neural coding hypotheses.
- *Musculoskeletal simulation of limb movement biomechanics in Drosophila melanogaster* links neural activity to movement.
- *Modeling Others' Minds as Code* uses program synthesis for theory-of-mind style inference.
- *Cognitive models can reveal interpretable value trade-offs in language models* uses cognitive modeling to analyze value trade-offs in LLMs.
- *The Human Brain as a Dynamic Mixture of Expert Models in Video Understanding* studies representational alignment between brains and video models.
- *Mixture of Cognitive Reasoners: Modular Reasoning with Brain-Like Specialization* uses interpretable experts inspired by specialization in cognition.
- *Brain-Semantoks: Learning Semantic Tokens of Brain Dynamics with a Self-Distilled Foundation Model* learns semantic tokens from brain dynamics.
- *LaVCa: LLM-assisted Visual Cortex Captioning* generates data-driven captions for individual voxels.
- *A Biologically Plausible Dense Associative Memory with Exponential Capacity* connects memory models and neuroscience.
- *Low-Pass Filtering Improves Behavioral Alignment of Vision Models* studies how filtering improves human-like vision behavior.
- *Evaluating Language Models' Evaluations of Games* treats evaluation itself as a cognitively meaningful task.

These papers illustrate how scientific ML can overlap with [[concepts/neuroscience]] and [[concepts/cognitive-science]], especially when the goal is explanatory power rather than prediction alone.

### 5) Scientific representation learning and structured embeddings

Across domains, many papers focus on learning reusable scientific representations.

Representative papers include:

- *Measuring the Intrinsic Dimension of Earth Representations* studies the structure of geographic implicit neural representations.
- *NeMo-map: Neural Implicit Flow Fields for Spatio-Temporal Motion Mapping* learns continuous maps of motion dynamics.
- *HUME: Measuring the Human-Model Performance Gap in Text Embedding Tasks* provides a benchmark framing embeddings through human performance.
- *OrthoRF: Exploring Orthogonality in Object-Centric Representations* develops object-centric structured representations.
- *Selective Rotary Position Embedding* and *Hilbert-Guided Sparse Local Attention* are more general architecture papers, but they also relate to structure-preserving representation design.
- *Understanding and Relaxing the Limitations of Transformers for Linear Algebra* examines how transformer methods can model algebraic structure.
- *A Single Architecture for Representing Invariance Under Any Space Group* introduces a single model that adapts to any of the 230 space groups.
- *Disentangled representation learning through unsupervised symmetry group discovery* learns symmetry structure directly from data.
- *Decomposition of Concept-Level Rules in Visual Scenes* decomposes higher-level rules in visual environments.

This is the bridge between scientific ML and [[concepts/representation-learning]]: the model must capture meaningful latent structure, not just task-specific outputs.

### 6) Benchmarks, evaluation, and scientific trustworthiness

A number of papers in these shards focus less on one task and more on how scientific systems should be evaluated.

Representative papers include:

- *MCPMark: A Benchmark for Stress-Testing Realistic and Comprehensive MCP Use* for agent/tool-use evaluation.
- *TrustGen: A Platform of Dynamic Benchmarking on the Trustworthiness of Generative Foundation Models* for trustworthiness testing.
- *Beyond a Million Tokens: Benchmarking and Enhancing Long-Term Memory in LLMs* for long-horizon memory.
- *A Benchmark for Deep Information Synthesis* for deep research and AI-agent workflows.
- *KRAMABENCH: A Benchmark for AI Systems on Data-to-Insight Pipelines over Data Lakes* for scientific data workflows.
- *SportR: A Benchmark for Multimodal Large Language Model Reasoning in Sports* and *CircuitSense* for multimodal reasoning.
- *PYRREGULAR: A Unified Framework for Irregular Time Series, with Classification Benchmarks* for irregular temporal data.
- *WARC-Bench: Web Archive based Benchmark for GUI Subtask Executions* for web-agent behavior.
- *SPARTA* for tree-structured multi-hop QA over text and tables.
- *Kaleidoscope* for multilingual vision evaluation.

These papers connect scientific ML to [[concepts/benchmarks]] and [[concepts/evaluation]].

## What makes this concept distinctive

Scientific ML differs from general-purpose ML in three important ways:

1. **Domain structure matters**: geometry, symmetry, conservation, locality, and mechanistic constraints often improve performance.
2. **Meaningful outputs matter**: models are evaluated not only by predictive accuracy but also by scientific plausibility, fidelity, calibration, or interpretability.
3. **Discovery and control matter**: scientific ML is frequently used to accelerate simulation, optimize designs, or propose hypotheses and interventions.

## Relationship to other concepts

- [[concepts/generative-models]]: used for protein dynamics, molecule generation, RNA design, video generation, and PDE surrogates
- [[concepts/optimization]]: used for inverse problems, scientific design, and efficient training
- [[concepts/reinforcement-learning]]: used for robotic control, policy evaluation, and simulation-based decision making
- [[concepts/representation-learning]]: essential for learning reusable embeddings from scientific modalities
- [[concepts/benchmarks]]: many scientific ML papers rely on domain-specific evaluation suites
- [[concepts/neuroscience]]: appears in neural decoding, brain alignment, and embodied modeling
- [[concepts/robot-learning]]: overlaps strongly with embodied control and simulation
- [[concepts/dynamical-systems]]: central for time series, control, and physical modeling
- [[concepts/causal-reasoning]]: appears in mechanistic modeling and counterfactual scientific evaluation

## In this wiki shard

The strongest scientific ML papers in [[summaries/iclr-2026-papers-lite__shard-0002]], [[summaries/iclr-2026-papers-lite__shard-0003]], and [[summaries/iclr-2026-papers-lite__shard-0004]] span proteins, molecules, transcriptomics, physics emulation, robotics, biomechanics, neuroscience, time series, and scientific benchmarks. Together they show a field moving toward models that are not only accurate, but also structured, efficient, trustworthy, and scientifically meaningful.