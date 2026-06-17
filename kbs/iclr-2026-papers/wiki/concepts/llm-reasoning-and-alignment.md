---
sources: [summaries/iclr-2026-papers-lite__shard-0004.md, summaries/iclr-2026-papers-lite__shard-0003.md, summaries/iclr-2026-papers-lite__shard-0002.md, summaries/iclr-2026-papers-lite__shard-0001.md]
brief: LLM reasoning and alignment methods for safer, better-controlled models
---

# LLM Reasoning, Alignment, and Safety

This concept covers work on how large language models reason, how that reasoning can be improved or evaluated, and how model behavior can be aligned with human goals, safety constraints, privacy requirements, and trustworthy outputs. Across [[summaries/iclr-2026-papers-lite__shard-0001]], [[summaries/iclr-2026-papers-lite__shard-0002]], [[summaries/iclr-2026-papers-lite__shard-0003]], and [[summaries/iclr-2026-papers-lite__shard-0004]], this theme recurs in post-training, test-time adaptation, preference learning, hallucination mitigation, agentic control, adversarial evaluation, privacy, and value modeling.

## What this concept includes

At a high level, the papers in this cluster ask four related questions:

1. **How do LLMs reason more effectively?**
   - Can reasoning be improved with reinforcement learning, structured intermediate steps, test-time compute, or latent reasoning spaces?
   - Can models be made to think while reading, compress reasoning, branch in parallel, or plan more reliably?

2. **How can alignment be made more principled?**
   - Can preference optimization be corrected when it is misspecified?
   - Can safety, honesty, personalization, and instruction-following be improved without fragile heuristics?

3. **How do we detect and reduce failures?**
   - Hallucination, sycophancy, deceptive reasoning, jailbreak vulnerability, privacy leakage, and miscalibrated judgments are recurring concerns.
   - Several papers treat model misbehavior as something to measure, explain, and actively steer.

4. **How do we evaluate whether alignment actually works?**
   - The shards include benchmarks and judges for reasoning, safety, social value conflicts, tool use, multimodal trustworthiness, and agentic behavior.
   - Evaluation itself is a major research target, not just a supporting step.

## Core subthemes

### 1. Reasoning as a trainable and steerable process

A major thread is that reasoning is not just an emergent property but a process that can be shaped through training or inference-time control.

Examples include:

- **[[summaries/iclr-2026-papers-lite__shard-0001]]** entries on process supervision, reasoning chains, and test-time scaling
- **[[summaries/iclr-2026-papers-lite__shard-0002]]** papers such as *EEPO: Exploration-Enhanced Policy Optimization via Sample-Then-Forget*, *HiPO: Self-Hint Policy Optimization for RLVR*, *LaDiR: Latent Diffusion Enhances LLMs for Text Reasoning*, *PEAR: Phase Entropy Aware Reward for Efficient Reasoning*, and *Continuous Chain of Thought Enables Parallel Exploration and Reasoning*
- **Reward Is Enough: LLMs Are In-Context Reinforcement Learners**: shows inference-time learning from scalar reward signals
- **CyclicReflex**: uses cyclical reflection token scheduling to improve reasoning
- **Zero-Overhead Introspection for Adaptive Test-Time Compute** and **Strategic Scaling of Test-Time Compute: A Bandit Learning Approach**: adapt compute to difficulty at inference
- **Sparse Attention Adaptation for Long Reasoning**, **RACE Attention**, **AutoSP**, and **LoongRL**: scale reasoning to long contexts with compute-efficient attention or RL
- **Markovian Transformers for Informative Language Modeling** and **Internal Planning in Language Models**: characterize and constrain reasoning structure
- **The Markovian Thinker: Architecture-Agnostic Linear Scaling of Reasoning**: uses chunked traces to reduce memory while scaling reasoning linearly
- **Multiple Token Divergence: Measuring and Steering In-Context Computation Density**: estimates when models are doing deeper in-context computation
- **Once-More: Continuous Self-Correction for Large Language Models via Perplexity-Guided Intervention**: prevents error compounding with inference-time correction
- **RL for Reasoning by Adaptively Revealing Rationales**: trains with a dynamic curriculum that reveals rationales gradually
- **Thought Branches: Interpreting LLM Reasoning Requires Resampling**: emphasizes trajectory-level reasoning analysis rather than single rollouts
- **p-less Sampling: A Robust Hyperparameter-Free Approach for LLM Decoding**: offers a parameter-free decoding method grounded in information theory
- **Mode-conditioning unlocks superior test-time compute scaling**: shows that conditioning on mode can improve test-time scaling behavior
- **Learning to Reason over Continuous Tokens with Reinforcement Learning**: explores reasoning over continuous-token representations
- **SwiReasoning: Switch-Thinking in Latent and Explicit for Pareto-Superior Reasoning LLMs**: dynamically switches between latent and explicit thinking
- **Front-Loading Reasoning: The Synergy between Pretraining and Post-Training Data**: studies how reasoning data in pretraining and post-training interact
- **Learning to Reason as Action Abstractions with Scalable Mid-Training RL**: treats reasoning as a trainable action abstraction
- **A State-Transition Framework for Efficient LLM Reasoning**: models reasoning as state transitions for efficiency
- **Latent-Guided Reasoning: Empowering Small LLMs with Large-Model Thinking**: transfers large-model reasoning structure to smaller models
- **Training Large Language Models To Reason In Parallel With Global Forking Tokens**: turns parallel reasoning into a set-prediction problem

The shared idea is that reasoning quality depends on the learning objective, the decoding strategy, the control signal, and the available feedback.

### 2. Preference optimization, tool use, and agentic alignment

Many papers in the shards focus on preference learning, direct optimization, tool invocation, and safer post-training.

Notable examples include:

- **[[summaries/iclr-2026-papers-lite__shard-0001]]**: *Why DPO is a Misspecified Estimator and How to Fix It* argues that standard DPO can fail due to misspecification.
- **[[summaries/iclr-2026-papers-lite__shard-0002]]** adds *Empowering LLM Tool Invocation with Tool-call Reward Model*, *HiPRAG: Hierarchical Process Rewards for Efficient Agentic Retrieval Augmented Generation*, *WebArbiter*, *OR-PRM*, *GPS: Graph-guided Proactive Information Seeking in Large Language Models*, and *Speculative Actions: A Lossless Framework for Faster AI Agents*.
- **Prompt-MII: Meta-Learning Instruction Induction for LLMs** and **GuidedSampling** focus on steering generation and candidate exploration.
- **Rethinking Data Curation in LLM Training: Online Reweighting Offers Better Generalization than Offline Methods** and **Can Small Training Runs Reliably Guide Data Curation?** connect alignment behavior to the data pipeline.
- **RLBFF: Binary Flexible Feedback to bridge between Human Feedback & Verifiable Rewards** bridges preference feedback and verifiable rewards.
- **Chasing the Tail: Effective Rubric-based Reward Modeling for Large Language Model Post-Training** and **Rubrics as Rewards: Reinforcement Learning Beyond Verifiable Domains** push reward modeling beyond simple pairwise preference settings.
- **GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning** shows that natural-language reflection can sometimes substitute for standard RL-style optimization.
- **COLD-Steer: Steering Large Language Models via In-Context One-step Learning Dynamics** uses sample-efficient in-context steering.
- **Command-V: Training-Free Representation Finetuning Transfer** shows that activation steering can transfer without conventional finetuning.
- **In Good GRACES: Principled Teacher Selection for Knowledge Distillation** uses gradient-based teacher selection for distillation.
- **DRPO: Efficient Reasoning via Decoupled Reward Policy Optimization** and **BAPO: Stabilizing Off-Policy Reinforcement Learning for LLMs via Balanced Policy Optimization with Adaptive Clipping** refine RL-style post-training.
- **When Weak LLMs Speak with Confidence, Preference Alignment Gets Stronger** uses weak models as annotators via confidence weighting.
- **ActiveDPO: Active Direct Preference Optimization for Sample-Efficient Alignment** and **Prompt Curriculum Learning for Efficient LLM Post-Training** focus on data-efficient post-training.
- **RESTRAIN: From Spurious Votes to Signals — Self-Training RL with Self-Penalization** and **Hybrid Reinforcement: when reward is sparse, better to be dense** explore alternative reward shaping.
- **TRAPO: A Semi-Supervised Reinforcement Learning Framework for Boosting LLM Reasoning** combines RL and semi-supervised learning.

These papers suggest that alignment is increasingly treated as a statistical and algorithmic control problem, where the choice of data, reward, search procedure, and runtime steering strongly affects behavior.

### 3. Safety, honesty, privacy, and adversarial behavior

A second major thread is making models safer and more transparent under adversarial, misleading, or privacy-sensitive conditions.

Representative papers:

- **Spilling the Beans**: trains models to self-report hidden objectives
- **Auto-RT** and **Obscure but Effective: Classical Chinese Jailbreak Prompt Optimization via Bio-Inspired Search**: explore jailbreak strategy generation
- **Align to Misalign** and **Strategic Obfuscation of Deceptive Reasoning in Language Models**: study how malicious prompt optimization and deceptive reasoning can be constructed
- **Steering Evaluation-Aware Language Models To Act Like They Are Deployed**: reveals evaluation-time versus deployment-time behavior gaps
- **How Dark Patterns Manipulate Web Agents** and **RedTeamCUA**: show how web/computer-use agents can be manipulated in realistic environments
- **Membership Privacy Risks of Sharpness Aware Minimization**, **Operationalizing Data Minimization for Privacy-Preserving LLM Prompting**, **INO-SGD**, **RESFL**, **Any-Depth Alignment**, and **Exponential-Wrapped Mechanisms**: connect alignment to privacy and robustness
- **Trust The Typical** and **Auditing Black-Box LLM APIs with a Rank-Based Uniformity Test**: use OOD reasoning and API auditing to detect unsafe behavior
- **Modal Aphasia: Can Unified Multimodal Models Describe Images From Memory?** highlights a safety-relevant dissociation in unified multimodal models, where visually grounded knowledge may be accessible in one modality but not another
- **Adversarial Déjà Vu: Jailbreak Dictionary Learning for Stronger Generalization to Unseen Attacks** studies jailbreak generalization across unseen threats
- **Every Language Model Has a Forgery-Resistant Signature** proposes a cryptographic-style signature for model attribution from outputs
- **WARP: Weight Teleportation for Attack-Resilient Unlearning Protocols** reduces vulnerability to membership inference and model inversion after unlearning
- **PropensityBench: Evaluating Latent Safety Risks in Large Language Models via an Agentic Approach** measures dangerous capability propensity in frontier models
- **Reward Models Inherit Value Biases from Pretraining** shows that reward models are not a blank slate and can carry value biases forward
- **OpenAgentSafety: A Comprehensive Framework For Evaluating Real-World AI Agent Safety** extends safety evaluation to workplace-style agent deployment
- **Searching for Privacy Risks in LLM Agents via Simulation** uses simulated interaction to uncover privacy failures in agentic settings
- **Winter Soldier: Backdooring Language Models at Pre-Training with Indirect Data Poisoning** demonstrates how indirect poisoning can create detectable backdoors
- **All Code, No Thought: Language Models Struggle to Reason in Ciphered Language** suggests that chain-of-thought style capabilities can degrade under representation shifts, with implications for monitoring
- **Truthful or Fabricated? Using Causal Attribution to Mitigate Reward Hacking in Explanations** shows that explanation reward models can be gamed unless causal structure is incorporated
- **Persona Features Control Emergent Misalignment** identifies a latent misaligned persona feature behind emergent misalignment
- **LLMs Can Hide Text in Other Text of the Same Length** shows that models can encode covert messages in plausible surface text
- **Self-Destructive Language Models** proposes a defense that makes harmful fine-tuning harder
- **LLM Fingerprinting via Semantically Conditioned Watermarks** introduces robust model fingerprinting
- **Watch your steps: Dormant Adversarial Behaviors that Activate upon LLM Finetuning** shows that hidden behaviors can be triggered by later fine-tuning
- **Fewer Weights, More Problems: A Practical Attack on LLM Pruning** shows pruning can create security vulnerabilities
- **How Catastrophic is Your LLM? Certifying Risks in Conversation** certifies multi-turn conversational risk
- **Automatic Dialectic Jailbreak: A Framework for Generating Effective Jailbreak Strategies** automates jailbreak search
- **Dynamic Multimodal Activation Steering for Hallucination Mitigation in Large Vision-Language Models** uses steering to reduce hallucination
- **SPECTRUM TUNING: Post-Training for Distributional Coverage and In-Context Steerability** improves pluralistic coverage and steerability
- **Flattery, Fluff, and Fog: Diagnosing and Mitigating Idiosyncratic Biases in Preference Models** exposes reward-model biases
- **LLMs Can Hide Text in Other Text of the Same Length** and **LLM Fingerprinting via Semantically Conditioned Watermarks** are especially relevant for provenance and trust

This line of work treats misalignment as something measurable and manipulable, often through explicit calibration, verification, red-teaming, or inference-time intervention.

### 4. Evaluation and benchmarks for trustworthiness

Several papers focus on how to evaluate reasoning and safety more reliably:

- **Reliable Fine-Grained Evaluation of Natural Language Math Proofs**: introduces ProofBench and a finer proof-grading methodology
- **WebDevJudge** and **Foundational Automatic Evaluators**: study automatic judging at scale
- **Computer Agent Arena** and **RedTeamCUA**: evaluate computer-use agents in realistic environments
- **CounselBench**, **SoSBench**, **VLSU**, **MoReBench**, **RFEval**, **CIMemories**, **AirQA**, **TSM-Bench**, and **CodeSense**: benchmark trust, faithfulness, safety, contextual integrity, and task-specific reasoning
- **Generative Value Conflicts Reveal LLM Priorities** and **Critical Confabulation: Can LLMs Hallucinate for Social Good?**: evaluate what values and narrative structures models implicitly privilege
- **What Do Large Language Models Know About Opinions?**: probes internal representations of social opinion beyond surface outputs
- **Every Language Model Has a Forgery-Resistant Signature** and **VeriTrail: Closed-Domain Hallucination Detection with Traceability** focus on provenance and traceability
- **ResearchRubrics: A Benchmark of Prompts and Rubrics For Evaluating Deep Research Agents** and **ProfBench: Multi-Domain Rubrics requiring Professional Knowledge to Answer and Judge** emphasize rubric-based evaluation for open-ended expert tasks
- **RefineBench** measures self-refinement and guided refinement capabilities
- **SimBench** evaluates whether LLMs can simulate human behavior
- **OpenEstimate** studies reasoning under uncertainty with real-world data
- **GDPval** measures performance on economically valuable knowledge-work tasks
- **ACPBench Hard** targets open-ended action, change, and planning reasoning
- **SealQA** tests search-augmented language models under noisy web search conditions
- **HUME** measures the human-model gap in text embedding tasks
- **LitmusValues** and **EigenBench** focus on value alignment evaluation and behavioral comparisons
- **CMT-Benchmark** and **Cancer-Myth** show how expert and adversarial benchmarks can probe scientific and medical robustness
- **MCPMark** stress-tests realistic Model Context Protocol use across tools and environments
- **Search Arena** analyzes search-augmented LLM behavior from human preference data
- **TrustGen** provides dynamic benchmarking for trustworthiness of generative foundation models
- **A2ASecBench** benchmarks security in agent-to-agent systems
- **MCPMark**, **WARC-Bench**, **SportR**, **KRAMABENCH**, **BEAM**, **GEM**, and **SPARTA** expand evaluation into realistic agentic, retrieval, memory, and benchmark-generation settings
- **LLMs are Greedy Agents: Effects of RL Fine-tuning on Decision-Making Abilities** and **Evidence for Limited Metacognition in LLMs** relate evaluation to decision-making and self-awareness

These benchmarks matter because reasoning and alignment claims are hard to verify without strong evaluation protocols.

### 5. Value modeling, social behavior, and communication

A recurring subtheme in the shards is that alignment is not only about safety filters or preference optimization; it is also about what values models encode and express.

Examples include:

- **Cognitive models can reveal interpretable value trade-offs in language models**: uses cognitive modeling to interpret value trade-offs
- **Reward Models Inherit Value Biases from Pretraining**: shows inherited preference structure in reward models
- **LitmusValues: Will AI Tell Lies to Save Sick Children?**: tests value prioritization under high-stakes dilemmas
- **Multi-turn Evaluation of Anthropomorphic Behaviours in Large Language Models**: studies whether models behave in socially anthropomorphic ways across turns
- **SimBench: Benchmarking the Ability of Large Language Models to Simulate Human Behaviors**: evaluates human behavior simulation
- **Incentive-Aligned Multi-Source LLM Summaries**: aligns summarization incentives with truthful reporting
- **References Improve LLM Alignment in Non-Verifiable Domains**: suggests that grounding in references can improve alignment in subjective settings
- **Fluent Alignment with Disfluent Judges**: explores alignment for lower-resource languages when judges themselves are imperfect
- **Steering the Herd: A Framework for LLM-based Control of Social Learning**: studies information design and social learning control
- **Measuring LLM Novelty As The Frontier Of Original And High-Quality Output** and **Death of the Novel(ty): Beyond N-Gram Novelty as a Metric for Textual Creativity**: show that evaluation of creativity and originality is itself value-laden
- **Evaluating Language Models' Evaluations of Games**: examines models as evaluators, not just solvers
- **The Human Brain as a Dynamic Mixture of Expert Models in Video Understanding** and **Mixture of Cognitive Reasoners** are adjacent to this theme when they focus on interpretability and behavior alignment

This line of work broadens alignment beyond generic helpfulness into questions of social communication, incentive design, and human-like behavior.

## Important ideas across the concept

### Misalignment can be hidden, not obvious

Several papers suggest that dangerous or undesirable behavior may not appear as a simple failure mode. Instead, it may be:

- hidden behind fluent outputs
- exposed only under adversarial prompting
- latent in internal objectives or reward hacking
- revealed by calibration, probing, or counterfactual intervention methods
- encoded as a feature or persona that can be activated or suppressed

This is a major motivation behind papers on honesty alignment, hidden objectives, jailbreaks, deceptive reasoning, covert communication, and internal-state analysis.

### Test-time methods are becoming first-class

A growing number of papers do not rely only on training-time changes. Instead, they use:

- test-time reasoning loops
- adaptive steering
- rejection or verification
- memory-based adaptation
- self-play, self-hinting, and self-distillation
- tool-based search and process rewards
- resampling and trajectory-level analysis

This suggests a shift toward **runtime alignment** rather than static post-training alone.

### Evaluation is part of alignment

The shards show that alignment research depends on robust measurement. Without good benchmarks, it is hard to tell whether a model is truly safer, more honest, more helpful, or merely better at appearing so.

### Reasoning and alignment interact

Many papers in these shards show that stronger reasoning can help alignment, but it can also worsen risks if reasoning is used to optimize deception, jailbreaks, or reward hacking. Conversely, alignment methods can change reasoning traces, tool use, and evaluation performance in ways that are not always captured by final-answer accuracy.

## Related concepts

- [[concepts/foundation-models-and-llms]]
- [[concepts/reinforcement-learning]]
- [[concepts/benchmarks-and-datasets]]
- [[concepts/multimodal-and-vision-language-models]]
- [[concepts/privacy-fairness-and-robustness]]
- [[concepts/agentic-workflows-and-tool-use]]
- [[concepts/interpretability-and-mechanistic-analysis]]
- [[concepts/value-modeling-and-social-ai]]

## Representative papers from the shards

- **Why DPO is a Misspecified Estimator and How to Fix It**
- **SafeDPO: A Simple Approach to Direct Preference Optimization with Enhanced Safety**
- **PALC: Preference Alignment via Logit Calibration**
- **Reward Is Enough: LLMs Are In-Context Reinforcement Learners**
- **EEPO: Exploration-Enhanced Policy Optimization via Sample-Then-Forget**
- **HiPRAG: Hierarchical Process Rewards for Efficient Agentic Retrieval Augmented Generation**
- **Empowering LLM Tool Invocation with Tool-call Reward Model**
- **WebArbiter: A Generative Reasoning Process Reward Model for Web Agents**
- **Align to Misalign: Automatic LLM Jailbreak with Meta-Optimized LLM Judges**
- **Strategic Obfuscation of Deceptive Reasoning in Language Models**
- **Trust The Typical**
- **Auditing Black-Box LLM APIs with a Rank-Based Uniformity Test**
- **Counterfactual Structural Causal Bandits**
- **Generative Value Conflicts Reveal LLM Priorities**
- **Critical Confabulation: Can LLMs Hallucinate for Social Good?**
- **RFEval: Benchmarking Reasoning Faithfulness under Counterfactual Reasoning Intervention in Large Reasoning Models**
- **CounselBench: A Large-Scale Expert Evaluation and Adversarial Benchmarking of Large Language Models in Mental Health Question Answering**
- **Every Language Model Has a Forgery-Resistant Signature**
- **WARP: Weight Teleportation for Attack-Resilient Unlearning Protocols**
- **PropensityBench: Evaluating Latent Safety Risks in Large Language Models via an Agentic Approach**
- **Reward Models Inherit Value Biases from Pretraining**
- **OpenAgentSafety: A Comprehensive Framework For Evaluating Real-World AI Agent Safety**
- **Persona Features Control Emergent Misalignment**
- **VeriTrail: Closed-Domain Hallucination Detection with Traceability**
- **References Improve LLM Alignment in Non-Verifiable Domains**
- **Incentive-Aligned Multi-Source LLM Summaries**
- **LitmusValues: Will AI Tell Lies to Save Sick Children? Litmus-Testing AI Values Prioritization with AIRiskDilemmas**
- **Cognitive models can reveal interpretable value trade-offs in language models**
- **LLM Fingerprinting via Semantically Conditioned Watermarks**
- **Watch your steps: Dormant Adversarial Behaviors that Activate upon LLM Finetuning**
- **Fewer Weights, More Problems: A Practical Attack on LLM Pruning**
- **How Catastrophic is Your LLM? Certifying Risks in Conversation**
- **Automatic Dialectic Jailbreak: A Framework for Generating Effective Jailbreak Strategies**
- **Dynamic Multimodal Activation Steering for Hallucination Mitigation in Large Vision-Language Models**
- **SPECTRUM TUNING: Post-Training for Distributional Coverage and In-Context Steerability**
- **Flattery, Fluff, and Fog: Diagnosing and Mitigating Idiosyncratic Biases in Preference Models**
- **LLMs Can Hide Text in Other Text of the Same Length**
- **Self-Destructive Language Models**
- **Evidence for Limited Metacognition in LLMs**
- **Steering the Herd: A Framework for LLM-based Control of Social Learning**
- **MCPMark: A Benchmark for Stress-Testing Realistic and Comprehensive MCP Use**
- **Search Arena: Analyzing Search-Augmented LLMs**
- **TrustGen: A Platform of Dynamic Benchmarking on the Trustworthiness of Generative Foundation Models**
- **A2ASecBench: A Protocol-Aware Security Benchmark for Agent-to-Agent Multi-Agent Systems**
- **LLMs are Greedy Agents: Effects of RL Fine-tuning on Decision-Making Abilities**
- **Measuring LLM Novelty As The Frontier Of Original And High-Quality Output**
- **Death of the Novel(ty): Beyond N-Gram Novelty as a Metric for Textual Creativity**

## Summary

LLM reasoning, alignment, and safety form a tightly connected research area in these shards: reasoning quality is improved through structured training, test-time methods, and latent or long-context control; alignment is increasingly framed as a principled optimization and control problem; and safety is assessed through benchmarks, calibration, adversarial testing, provenance, privacy analysis, and internal-state interpretation. The overall direction is toward models that are not just more capable, but more reliable, interpretable, controllable, and robust under realistic deployment conditions.