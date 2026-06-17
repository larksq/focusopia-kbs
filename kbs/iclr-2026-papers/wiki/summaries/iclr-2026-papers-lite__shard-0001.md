---
doc_type: short
full_text: sources/iclr-2026-papers-lite__shard-0001.md
---

# ICLR 2026 Accepted Papers Lightweight Source Library — Shard 0001

This document is a lightweight index of accepted ICLR 2026 papers mirrored from OpenReview. Each entry preserves provenance, venue, authors, topic area, keywords, and the local PDF path when available.

## What this shard covers

- **Scope:** papers **0001–0250** from the ICLR 2026 accepted papers library
- **Source type:** shard index, not a narrative paper summary
- **Primary use:** discover papers by topic, venue, authorship, and local PDF availability

## Main themes across the shard

This shard is heavily concentrated around a few recurring research clusters:

### [[concepts/reinforcement-learning]] and decision-making
Many papers focus on reinforcement learning, including behavior foundation models, offline RL, verifiable rewards, multi-agent learning, long-horizon memory, policy optimization, and reward shaping. Representative examples include:

- Task adaptation and behavior modeling: **Task Tokens**, **Optimistic Task Inference for Behavior Foundation Models**, **Regularized Latent Dynamics Prediction**
- RL for reasoning and post-training: **DeepCompress**, **ContextIF**, **Attention as a Compass**, **RLAC**, **How Far Can Unsupervised RLVR Scale LLM Training?**
- Memory-centric RL: **Recurrent Action Transformer with Memory**, **ELMUR**, **MEM1**, **Memory, Benchmark & Robots**

### [[concepts/foundation-models-and-llms]]
A large portion of the shard concerns LLMs, multimodal foundation models, test-time reasoning, alignment, and inference efficiency:

- Reasoning and inference: **StreamingThinker**, **PERK**, **Rectifying LLM Thought from Lens of Optimization**, **Best-of-Infinity**
- Alignment and safety: **SafeDPO**, **PALC**, **Auto-RT**, **Spilling the Beans**, **Be Careful When Fine-tuning On Open-Source LLMs**
- Efficiency and compression: **HiDrop**, **ProxyAttn**, **LightMem**, **RAEE**, **Token-level knowledge transfer**
- Hallucination and faithfulness: **Copy-Paste to Mitigate Hallucinations**, **Micro-Macro Retrieval**, **Grounding or Guessing?**

### [[concepts/benchmarks-and-datasets]]
The shard includes many benchmarks designed to evaluate capabilities, robustness, and safety:

- **Common Corpus** for ethical pre-training data
- **FingerTip 20K** and **SMAN-Bench** for mobile agents
- **THEMIS**, **WebDevJudge**, **WebDS**, **AetherCode**, **HardcoreLogic**, **MolecularIQ**, **Fetal-Gauge**, **MENTAT**
- Graph, theorem proving, and tool-use benchmarks such as **Is Graph Unlearning Ready for Practice?**, **Neural Theorem Proving for Verification Conditions**, and **Tools are under-documented**

### [[concepts/generative-models-and-diffusion]]
Many papers advance diffusion, flow matching, rectified flow, and one-step or few-step generation:

- **Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation**
- **TwinFlow**, **FastFlow**, **Flow Along the K-Amplitude**
- **FAST-DIPS**, **Error as Signal**, **Stopping Computation for Converged Tokens**
- **Flow Caching for Autoregressive Video Generation**

### [[concepts/multimodal-and-vision-language-models]]
A strong cross-cutting theme is multimodal reasoning, vision-language understanding, and token efficiency:

- Video and image understanding: **ST-SimDiff**, **ST-GridPool**, **HiDrop**, **ProxyAttn**
- Visual grounding and retrieval: **Grounding or Guessing?**, **MergePRAG**, **QAFD-RAG**
- Multimodal dialogue and control: **From Natural Alignment to Conditional Controllability in Multimodal Dialogue**, **PixelVLA**, **Cosmos Policy**

### [[concepts/time-series-and-dynamical-systems]]
There is also substantial work on forecasting, anomaly detection, and simulation:

- **Quadratic Direct Forecast**, **SRT**, **SCRAPL**, **Extreme Weather Nowcasting**, **When to Retrain after Drift**
- Scientific simulators and physics-aware models: **Neural Simulators via Recurrent-Depth**, **PINFDiT**, **SAFEFlowMatcher**, **Cosmos Policy**

### [[concepts/privacy-fairness-and-robustness]]
The shard includes several safety, privacy, and fairness papers:

- **Fairness via Independence**, **Fair Conformal Classification**, **Multi-Feature Quantized Self-Attention for Fair LLMs**
- Privacy attacks and defenses: **Information-Theoretic Membership Inference**, **SecP-Tuning**, **Fine-tuning Data Could Be Secretly Stolen**
- Robustness and reliability: **Robustness of Probabilistic Models to Low-Quality Data**, **Efficient Credal Prediction**, **Epistemic Uncertainty Quantification**

## Notable paper patterns

### 1. Better task adaptation without full retraining
Several papers explore how to adapt large models efficiently through tokens, latent dynamics, task inference, or lightweight parameter updates. This includes [[concepts/parameter-efficient-fine-tuning]], task tokens, LoRA transplantation, and dynamic weight generation.

### 2. Reasoning as a controllable process
Many papers treat reasoning as something to optimize directly, whether through reinforcement learning, self-verification, structured multi-level modeling, or test-time adaptation.

### 3. Benchmarks as research contributions
A large number of papers introduce new datasets or evaluation suites, often for realistic edge cases, safety, or domain-specific reasoning where existing benchmarks fall short.

### 4. Interpretability as an operational tool
Interpretability appears not only as analysis, but as a method for data selection, model editing, circuit inspection, and understanding internal representations.

## Selected high-signal entries

A few especially notable papers in this shard include:

- **Common Corpus** — large open multilingual pretraining data release
- **Task Tokens** — flexible adaptation for behavior foundation models
- **Q-RAG** — long-context multi-step retrieval using value-based training
- **SafeDPO** — direct preference optimization with enhanced safety
- **FlowSearcher** — memory-guided agentic workflows for web information seeking
- **Cosmos Policy** — adapting a video model into a robot policy
- **MedAgentGym** — scalable agentic environment for biomedical reasoning
- **WebDS** — end-to-end benchmark for web-based data science
- **THEMIS** — forensic benchmark for scientific paper fraud reasoning
- **Fetal-Gauge** — large benchmark for fetal ultrasound vision-language evaluation

## Metadata structure in this shard

Each paper entry includes:

- paper identifier
- title
- primary area
- venue
- authors
- OpenReview URL
- PDF URL
- local PDF path
- local PDF status
- keywords
- TLDR summary

## Related wiki concepts

This shard connects to broader concepts that likely merit dedicated synthesis pages:

- [[concepts/reinforcement-learning]]
- [[concepts/foundation-models-and-llms]]
- [[concepts/benchmarks-and-datasets]]
- [[concepts/multimodal-and-vision-language-models]]
- [[concepts/generative-models-and-diffusion]]
- [[concepts/time-series-and-dynamical-systems]]
- [[concepts/privacy-fairness-and-robustness]]
- [[concepts/agentic-workflows-and-tool-use]]
- [[concepts/model-merging-and-editing]]
- [[concepts/interpretability-and-mechanistic-analysis]]

## Bottom line

This shard is best understood as a high-density catalog of ICLR 2026 accepted papers, with especially strong coverage of RL, LLM reasoning, multimodal systems, benchmarks, and efficient generative modeling.

## Related Concepts
- [[concepts/reinforcement-learning-for-adaptation]]
- [[concepts/llm-reasoning-and-alignment]]
- [[concepts/benchmarks-and-evaluation]]
