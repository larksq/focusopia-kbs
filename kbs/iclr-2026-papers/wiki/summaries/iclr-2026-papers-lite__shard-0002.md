---
doc_type: short
full_text: sources/iclr-2026-papers-lite__shard-0002.md
---

# ICLR 2026 Accepted Papers — Shard 0002

This source-library shard indexes a slice of the accepted ICLR 2026 papers from OpenReview, with provenance links, venue labels, author lists, keywords, and mirrored local PDF paths.

## What this shard covers

The shard is broad, but several strong themes recur across the papers:

- [[concepts/large-language-models|Large language models]] and reasoning, especially RL, test-time scaling, and tool use
- [[concepts/alignment-and-safety|Alignment, safety, privacy, and fairness]]
- [[concepts/datasets-and-benchmarks|Datasets and benchmarks]] for evaluation, safety, and scientific domains
- [[concepts/optimization|Optimization]] and compute-efficient training/inference
- [[concepts/generative-models|Generative models]], especially diffusion and flow-based methods
- [[concepts/interpretable-ai|Interpretability and mechanistic analysis]]
- [[concepts/robotics-and-planning|Robotics, planning, and agentic control]]
- [[concepts/causal-reasoning|Causal reasoning]] and counterfactual analysis
- [[concepts/graph-learning|Graph learning]] and structured representation learning
- [[concepts/physical-science-ml|Scientific ML]] for proteins, molecules, materials, and biology

## Notable clusters

### 1) LLM reasoning, agents, and test-time adaptation

A large portion of the shard focuses on improving LLM behavior through reinforcement learning, process rewards, reflection, and inference-time control. Representative papers include:

- **Tool-integrated and agentic reasoning**: [[concepts/tool-use|tool use]] and [[concepts/agentic-rag|agentic retrieval]] appear in papers such as *Incentivizing Agentic Reasoning in LLM Judges via Tool-Integrated Reinforcement Learning*, *HiPRAG*, *WebArbiter*, and *Empowering LLM Tool Invocation with Tool-call Reward Model*.
- **Test-time compute and scaling**: *Zero-Overhead Introspection for Adaptive Test-Time Compute*, *Strategic Scaling of Test-Time Compute*, *CyclicReflex*, and *Continuous Chain of Thought Enables Parallel Exploration and Reasoning* explore how to spend compute more strategically at inference.
- **Reasoning supervision**: *Supervised Reinforcement Learning: From Expert Trajectories to Step-wise Reasoning*, *Segment-Level Attribution for Selective Learning of Long Reasoning Traces*, and *Reward Is Enough: LLMs Are In-Context Reinforcement Learners* study how reasoning traces can be shaped or learned.
- **Long-context reasoning**: *LoongRL*, *Sparse Attention Adaptation for Long Reasoning*, *RACE Attention*, *AutoSP*, and *When Does Divide and Conquer Work for Long Context LLM?* target context length and memory efficiency.

### 2) Safety, privacy, fairness, and auditing

This shard includes many papers on [[concepts/alignment-and-safety|AI alignment]] and responsible ML:

- **Jailbreaks, obfuscation, and evaluation gaming**: *Align to Misalign*, *Obscure but Effective: Classical Chinese Jailbreak Prompt Optimization via Bio-Inspired Search*, *Strategic Obfuscation of Deceptive Reasoning in Language Models*, and *Steering Evaluation-Aware Language Models To Act Like They Are Deployed*.
- **Safety control and personalization**: *Inference-Time Personalized Safety Control via Paired Difference-in-Means Intervention*, *Any-Depth Alignment*, and *Trust The Typical*.
- **Privacy and membership risk**: *Membership Privacy Risks of Sharpness Aware Minimization*, *INO-SGD*, *Operationalizing Data Minimization for Privacy-Preserving LLM Prompting*, and *Exponential-Wrapped Mechanisms*.
- **Fairness and robust decision-making**: *RESFL*, *Fair Graph Machine Learning under Adversarial Missingness Processes*, *On Fairness of Task Arithmetic*, and *Good Allocations from Bad Estimates*.
- **Auditing and adversarial testing**: *Auditing Black-Box LLM APIs with a Rank-Based Uniformity Test*, *RedTeamCUA*, and *How Dark Patterns Manipulate Web Agents*.

### 3) Benchmarks and evaluation infrastructure

Several papers introduce benchmarks, dataset suites, or evaluation frameworks:

- *CounselBench*, *SoSBench*, *AirQA*, *AstaBench*, *RFEval*, *MoReBench*, *VLSU*, *CIMemories*, *TSM-Bench*, *CodeSense*, *RoboCasa365*, and *EXP-Bench*.
- Many of these probe specific failure modes: mental health QA, scientific safety, reasoning faithfulness, contextual integrity, multimodal understanding, and AI research competence.
- These papers are useful anchors for [[concepts/evaluation|evaluation methodology]] and [[concepts/benchmarks|benchmark design]].

### 4) Generative modeling and diffusion

The shard contains a dense generative-models cluster:

- **Image/video generation and editing**: *Neon*, *Weak-to-Strong Diffusion with Reflection*, *DriftLite*, *GuidedSampling*, *Deconstructing Guidance*, and *Contrastive Diffusion Guidance for Spatial Inverse Problems*.
- **Latent and compositional structure**: *Latent Fourier Transform*, *LaDiR*, *Compositional Diffusion with Guided Search for Long-Horizon Planning*, *DeepWeightFlow*, and *ProReGen*.
- **Reward alignment for generative models**: *GLASS Flows* and *Dual-IPO* align flow/diffusion or text-to-video models with feedback.

### 5) Interpretability and mechanistic analysis

Several papers study internal representations, hidden states, and causal effects:

- *Negative Pre-activations Differentiate Syntax*
- *Visual Symbolic Mechanisms*
- *Addressing Divergent Representations from Causal Interventions on Neural Networks*
- *Small Transformers Don’t Need LayerNorm at Inference Time*
- *MICLIP*, *Sparse CLIP*, and *Rethinking LLM-as-a-Judge: Representation-as-a-Judge*
- *Causal Interpretation of Neural Network Computations with Contribution Decomposition*
- *Internal Planning in Language Models*

These fit naturally with a cross-document [[concepts/mechanistic-interpretability|mechanistic interpretability]] page.

### 6) Scientific ML and physical sciences

The shard also has a strong science/engineering presence:

- **Proteins and biology**: *Scalable Spatio-Temporal SE(3) Diffusion for Long-Horizon Protein Dynamics*, *HEIST*, *PETRI*, *Reverse Distillation*, *Greater than the Sum of Its Parts*, and *Knowledgeable Language Models as Black-Box Optimizers for Personalized Medicine*.
- **Chemistry and materials**: *MatRIS*, *LLEMA*, *Reference-guided Policy Optimization for Molecular Optimization via LLM Reasoning*, and *A Genetic Algorithm for Navigating Synthesizable Molecular Spaces*.
- **Physics and dynamical systems**: *Adaptive Mamba Neural Operators*, *Overtone*, *Spectral-guided Physical Dynamics Distillation*, and *Learning Mixtures of Linear Dynamical Systems via Hybrid Tensor-EM Method*.
- **Neuroscience and cognitive science**: *OmniMouse*, *LORE*, *Hippoformer*, *Continuous Multinomial Logistic Regression for Neural Decoding*, and *Emergence of Spatial Representation in an Actor-Critic Agent*.

## Cross-cutting ideas

A few ideas recur across multiple entries:

- **Inference-time control**: many papers move capability improvements from training to test time.
- **Process supervision**: reasoning and agent quality are increasingly trained via stepwise, hierarchical, or token-level signals.
- **Structured representations**: graphs, symbolic programs, causal graphs, and latent spaces are used to improve reasoning and generalization.
- **Robust evaluation**: the shard emphasizes benchmarks that reveal hidden weaknesses rather than only aggregate accuracy.
- **Efficiency**: compute, memory, and sampling efficiency appear throughout optimization, attention, and diffusion papers.

## Overall takeaway

This shard is a snapshot of ICLR 2026 work where LLMs, multimodal reasoning, safety, and scientific ML dominate. It is especially rich in papers that connect [[concepts/large-language-models|large language models]] with [[concepts/alignment-and-safety|alignment]], [[concepts/interpretability|interpretability]], [[concepts/evaluation|evaluation]], and [[concepts/optimization|optimization]] under practical constraints such as long context, limited compute, and adversarial settings.

## Related Concepts
- [[concepts/generative-models]]
- [[concepts/mechanistic-interpretability]]
- [[concepts/scientific-ml]]
- [[concepts/benchmarks-and-evaluation]]
- [[concepts/llm-reasoning-and-alignment]]
- [[concepts/reinforcement-learning-for-adaptation]]
