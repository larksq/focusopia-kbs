---
sources: [summaries/iclr-2026-papers-lite__shard-0004.md, summaries/iclr-2026-papers-lite__shard-0003.md, summaries/iclr-2026-papers-lite__shard-0002.md]
brief: Studies model internals to infer and verify the mechanisms behind predictions.
---

# Mechanistic Interpretability

Mechanistic interpretability studies how neural networks compute by examining internal activations, features, circuits, latent states, and causal pathways rather than relying only on outputs. The goal is to turn a model from a black box into a system with understandable internal mechanisms: what components represent, how information flows, and which intermediate computations actually cause a prediction.

This perspective is especially useful for [[concepts/large-language-models|large language models]], [[concepts/vision-language-models|vision-language models]], multimodal systems, and agents, where behavior can be complex, emergent, and difficult to infer from outputs alone. It also connects closely to [[concepts/alignment-and-safety|alignment and safety]], since understanding internal reasoning can help detect deception, hallucination, jailbreak susceptibility, and other failure modes.

## Core ideas

- **Internal features and representations**: identify what neurons, heads, sparse features, subspaces, or latent states encode.
- **Circuits and pathways**: trace how information moves through layers, attention heads, and recurrent or block-recurrent dynamics to support a behavior.
- **Causal interventions**: patch activations, ablate components, edit representations, or steer features to test whether a proposed mechanism is truly responsible.
- **Faithfulness**: prefer explanations that are causally verified, not just correlated with outputs.
- **Compression and sparsity**: use sparse or low-dimensional representations to make hidden structure easier to inspect.
- **Mechanism-to-control translation**: use discovered mechanisms to steer, debias, repair, or monitor model behavior.

Mechanistic interpretability is not just about looking inside models; it is about building testable hypotheses of computation and validating them with interventions.

## What this shard contributes

The shard [[summaries/iclr-2026-papers-lite__shard-0004]] extends the interpretability landscape with several papers that either directly study internal structure or use it to explain, edit, or control behavior.

### Direct mechanistic interpretability contributions

- **AbsTopK: Rethinking Sparse Autoencoders For Bidirectional Features** explores sparse autoencoder design for bidirectional feature discovery, highlighting how representation choices affect what internal features can be recovered.
- **Influence Dynamics and Stagewise Data Attribution** shows that influence functions can evolve across training, motivating a more dynamic view of internal causal attribution.
- **Bayesian Influence Functions for Hessian-Free Data Attribution** scales data attribution using a Bayesian generalization of influence functions, tying interpretability to geometry and posterior uncertainty.
- **Causality ≠ Invariance: Function and Concept Vectors in LLMs** distinguishes concept vectors from function vectors, clarifying that abstract concept representation and behavior-driving computation are not the same thing.
- **On the Predictive Power of Representation Dispersion in Language Models** studies embedding geometry as a label-free signal for model behavior, connecting representation structure to downstream predictivity.
- **Task Vectors, Learned Not Extracted: Performance Gains and Mechanistic Insights** argues that task vectors can be constructed in a learned manner and used to study in-context computation.
- **Structural Inference: Interpreting Small Language Models with Susceptibilities** introduces susceptibilities as a way to probe internal structure using statistical physics-inspired analysis.
- **Narrow Finetuning Leaves Clearly Readable Traces in Activation Differences** shows that finetune objectives can remain visible in activation deltas, enabling objective detection from internal traces.
- **Signal in the Noise: Polysemantic Interference Transfers and Predicts Cross-Model Influence** links polysemantic structure to transferable vulnerabilities and cross-model influence.
- **Provably Explaining Neural Additive Models** gives formal guarantees for explanations, connecting interpretability with provability rather than heuristic saliency.
- **PolySHAP: Extending KernelSHAP with Interaction-Informed Polynomial Regression** improves attribution by modeling feature interactions explicitly.
- **Learning to Reason over Continuous Tokens with Reinforcement Learning** and **A State-Transition Framework for Efficient LLM Reasoning** touch the internals of reasoning policies and latent transitions, even when their primary framing is not interpretability.

### Representation recovery, sparsity, and feature geometry

Several papers emphasize that interpretability depends on recovering the right internal basis:

- **Taming Polysemanticity in LLMs: Theory-Grounded Feature Recovery via Sparse Autoencoders** develops sparse-autoencoder training grounded in theory to better recover underlying features.
- **Token Distillation: Attention-Aware Input Embeddings for New Tokens** studies how new token embeddings can be initialized from attention-aware representations, showing how internal embedding structure matters.
- **Decomposition of Concept-Level Rules in Visual Scenes** decomposes concept-level rules in visual scenes, aligning interpretability with compositional representations.
- **Relationship Alignment for View-aware Multi-view Clustering** and **Disentangled representation learning through unsupervised symmetry group discovery** show how structure and alignment can produce more interpretable representations.
- **A Single Architecture for Representing Invariance Under Any Space Group** makes invariance explicit by conditioning on the group identity, an interpretable symmetry-aware design.

### Mechanism, control, and editing

A strong recurring theme is that understanding a mechanism enables control:

- **Identifying Robust Neural Pathways: Few-Shot Adversarial Mask Tuning for Vision-Language Models** learns masks that deactivate vulnerable pathways.
- **LLM Fingerprinting via Semantically Conditioned Watermarks** leverages internal generation structure for robust identification.
- **Watch your steps: Dormant Adversarial Behaviors that Activate upon LLM Finetuning** shows that hidden behaviors can be embedded and later activated by training.
- **Erase or Hide? Suppressing Spurious Unlearning Neurons for Robust Unlearning** and **Model Collapse Is Not a Bug but a Feature in Machine Unlearning for LLMs** connect internal mechanisms to unlearning behavior.
- **Self-Destructive Language Models** uses alignment-sensitive training to make harmful finetuning less effective.
- **Fewer Weights, More Problems: A Practical Attack on LLM Pruning** demonstrates that pruning can alter internal behavior in dangerous ways, underscoring the importance of mechanism-aware analysis.

### Reasoning, planning, and latent computation

The shard also reinforces a broad interpretability view of reasoning:

- **Reasoning or Retrieval? A Study of Answer Attribution on Large Reasoning Models** finds that answers can be influenced by both retrieval shortcuts and reasoning pathways.
- **SwiReasoning: Switch-Thinking in Latent and Explicit for Pareto-Superior Reasoning LLMs** suggests reasoning can alternate between latent and explicit modes.
- **Learning to Reason as Action Abstractions with Scalable Mid-Training RL** and **Front-Loading Reasoning: The Synergy between Pretraining and Post-Training Data** explore how reasoning capabilities are built into training dynamics.
- **Output Supervision Can Obfuscate the Chain of Thought** highlights that observable outputs may hide internal reasoning traces, making mechanistic analysis even more important.
- **Evidence for Limited Metacognition in LLMs** and **On the Predictive Power of Representation Dispersion in Language Models** further show that internal state can differ substantially from surface behavior.

### Multimodal and non-language settings

Mechanistic interpretability in this shard is not limited to text:

- **Unmute the Patch Tokens: Rethinking Probing in Multi-Label Audio Classification** shows that poor probing results can reflect a pooling bottleneck rather than weak features.
- **Low-Pass Filtering Improves Behavioral Alignment of Vision Models** relates input frequency structure to behavioral alignment.
- **The Human Brain as a Dynamic Mixture of Expert Models in Video Understanding** and **Mixture of Cognitive Reasoners: Modular Reasoning with Brain-Like Specialization** connect internal modularity with interpretable computation.
- **Brain-Semantoks: Learning Semantic Tokens of Brain Dynamics with a Self-Distilled Foundation Model** and **LaVCa: LLM-assisted Visual Cortex Captioning** point toward interpretability in neural and neuroimaging data.
- **Adaptive Conformal Anomaly Detection with Time Series Foundation Models for Signal Monitoring** and **Understanding Transformers for Time Series Forecasting: A Case Study on MOIRAI** show that the same questions about internal representations also apply to temporal modeling.

## Key findings across the shard

1. **Internal structure is often more informative than outputs alone**. Several papers show that representations, activation differences, or latent features reveal behavior that would be invisible from predictions.
2. **Attribution must be dynamic and causal**. Static explanations can miss stagewise development, training drift, or context dependence.
3. **Polysemanticity remains a core obstacle**. Recovering interpretable features from superposed representations is still a central problem.
4. **Mechanistic analysis supports control and safety**. Internal understanding can be used to steer, debias, unlearn, fingerprint, or detect harmful behavior.
5. **Interpretability is increasingly formal**. Papers like [[concepts/causal-reasoning|causal reasoning]]-adjacent attribution and provable explanation methods show the field moving toward guarantees.
6. **The scope is multimodal**. Mechanistic ideas now apply to language, vision, audio, neuroscience, graphs, and time series.

## Why it matters

Mechanistic interpretability helps answer questions such as:

- What does a model know internally that it does not express in text?
- Which computations are actually responsible for a prediction?
- How do internal features compose into higher-level reasoning?
- Can we reliably edit or steer a model by changing its internal state?
- When are causal explanations faithful, and when do they diverge from the model's native computation?
- Can we localize failure modes such as hallucination, bias, or planning errors to specific components?

These questions matter for debugging, evaluation, safety analysis, and building more transparent systems.

## Related concepts

- [[concepts/alignment-and-safety|Alignment and safety]]
- [[concepts/large-language-models|Large language models]]
- [[concepts/vision-language-models|Vision-language models]]
- [[concepts/representation-learning|Representation learning]]
- [[concepts/evaluation|Evaluation]]
- [[concepts/causal-reasoning|Causal reasoning]]
- [[concepts/interpretability]]
- [[concepts/reasoning-and-test-time-scaling]]
- [[concepts/datasets-and-benchmarks]]
- [[concepts/foundation-models]]
- [[concepts/diffusion-models]]

## Practical reading lens

When reading papers in this area, look for:

1. **The representation being studied** — neurons, heads, sparse features, latent states, or trajectories.
2. **The intervention method** — patching, ablation, editing, steering, resampling, or causal tracing.
3. **The claimed mechanism** — syntax, binding, planning, temporal structure, or evaluation behavior.
4. **Evidence of faithfulness** — does the explanation survive controlled perturbations?
5. **Generalization** — does the mechanism hold across models, tasks, or modalities?
6. **Actionability** — can the discovered mechanism be used to improve, repair, or steer the model?

In this shard, mechanistic interpretability appears not as a single method but as a recurring strategy for understanding and controlling modern foundation models, multimodal systems, and learned dynamics.