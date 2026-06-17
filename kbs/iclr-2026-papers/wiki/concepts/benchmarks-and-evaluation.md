---
sources: [summaries/iclr-2026-papers-lite__shard-0004.md, summaries/iclr-2026-papers-lite__shard-0003.md, summaries/iclr-2026-papers-lite__shard-0002.md, summaries/iclr-2026-papers-lite__shard-0001.md]
brief: Benchmarks and protocols that measure AI capability, robustness, and trustworthiness
---

# Benchmarks and Evaluation for AI Systems

This concept covers datasets, benchmark suites, rubrics, protocols, and evaluation frameworks used to measure how AI systems perform in realistic, stress-test, or domain-specific settings. Across [[summaries/iclr-2026-papers-lite__shard-0001]], [[summaries/iclr-2026-papers-lite__shard-0002]], [[summaries/iclr-2026-papers-lite__shard-0003]], and [[summaries/iclr-2026-papers-lite__shard-0004]], this theme appears repeatedly in work on LLMs, agents, multimodal models, robotics, medical AI, scientific reasoning, graph learning, safety, and alignment.

## Why benchmarks matter

Benchmarks do more than report a score. They define the task, the failure mode, and the evaluation protocol. In these shards, benchmark papers often aim to:

- expose hidden weaknesses in current models
- evaluate systems on realistic workflows rather than toy tasks
- test safety, fairness, robustness, privacy, and calibration
- provide standardized comparisons across methods
- create domain-specific evaluation where generic leaderboards are insufficient
- separate superficial success from genuine reasoning, faithfulness, or controllability
- stress-test agentic systems under realistic tool, memory, and interaction constraints

## Major benchmark categories in these shards

### 1. Agent and tool-use evaluation

A large cluster of papers evaluates whether LLM agents can actually operate in real workflows, including browsing, software engineering, scientific research, and UI interaction:

- **Computer Agent Arena** for human-centric evaluation of computer-use agents
- **WebDevJudge** for judging web development quality
- **WebDS** for web-based data science
- **DevOps-Gym** for software DevOps cycles
- **FlowSearcher** and **ToolTree** for agentic planning and tool use
- **SMAN-Bench** for mobile agents under ambiguous and noisy tasks
- **FingerTip 20K** for proactive and personalized mobile LLM agents
- **AstaBench** for rigorous benchmarking of AI agents with a scientific research suite
- **EXP-Bench** for whether AI can conduct AI research experiments
- **WebArbiter** for process reward modeling in web agents
- **RedTeamCUA** for adversarial testing of computer-use agents
- **OpenApps** for simulating environment variations to measure UI agent reliability
- **Ambig-SWE** for interactive agents handling underspecified software engineering tasks
- **Agent Data Protocol** for standardizing agent datasets across fine-tuning pipelines
- **Webscale-RL** for scaling RL data to pretraining levels
- **Graph-of-Agents** for multi-agent collaboration settings
- **ReasoningBank** for agent self-evolution via memory
- **MCPMark** for stress-testing realistic and comprehensive Model Context Protocol use
- **A2ASecBench** for protocol-aware security testing in agent-to-agent systems
- **KRAMABENCH** for data-to-insight pipelines over data lakes
- **WARC-Bench** for GUI subtask execution over web archives
- **GEM** for generalist LLM environments
- **Search Arena** for search-augmented LLMs
- **TrustGen** for dynamic trustworthiness benchmarking of generative foundation models
- **DeepRAG** for stepwise retrieval behavior in LLMs
- **R-WoM** for retrieval-augmented world models for computer-use agents

These works emphasize end-to-end competence, not just isolated subskills.

### 2. Scientific and domain-specific benchmarks

Many benchmarks are designed for specialized domains where off-the-shelf evaluation is weak:

- **THEMIS** for scientific paper fraud forensics
- **MolecularIQ** for chemically verifiable reasoning on molecular graphs
- **Fetal-Gauge** for fetal ultrasound vision-language evaluation
- **MedAgentGym** for biomedical code-centric reasoning
- **HeurekaBench** for AI co-scientists in single-cell biology
- **Reliable Evaluation of MRI Motion Correction** for medical imaging
- **Common Corpus** as a large-scale ethical pretraining dataset benchmark-adjacent resource
- **CounselBench** for mental-health question answering
- **SoSBench** for safety alignment across scientific domains
- **CMPhysBench** for condensed-matter physics QA
- **RoboCasa365** for generalist robot benchmarking
- **VLSU** for joint multimodal understanding in AI safety
- **AirQA** for AI research QA with instance-level evaluation
- **CIMemories** for contextual integrity in persistent memory settings
- **TSM-Bench** for detecting LLM-generated text in Wikipedia editing workflows
- **MoReBench** for procedural and pluralistic moral reasoning
- **PrefDisco** for proactive personalized reasoning
- **RFEval** for reasoning faithfulness under counterfactual intervention
- **ResearchRubrics** for deep research agents
- **GDPval** for economically valuable real-world digital tasks
- **CMT-Benchmark** for condensed matter theory built by expert researchers
- **OpenEstimate** for reasoning under uncertainty with real-world data
- **Cancer-Myth** for patient questions with false presuppositions
- **RefineBench** for refinement capability via checklists
- **SealQA** for search-augmented language models under noisy web search
- **TimeSeriesExamAgent** for creating time-series reasoning benchmarks at scale
- **ACPBench Hard** for unrestrained action-change-planning reasoning
- **CitySeeker** for embodied urban navigation with implicit human needs
- **SimBench** for simulating human behaviors
- **ProfBench** for professional-knowledge rubrics
- **HUME** for the human-model performance gap in text embeddings
- **EgoDex** for dexterous manipulation from egocentric video
- **Zebra-CoT** for interleaved vision-language reasoning
- **RewardBench 2** for reward model evaluation
- **OpenAgentSafety** for real-world AI agent safety evaluation
- **FHE-Coder** for secure agentic code generation
- **SportR** for multimodal reasoning in sports
- **Kaleidoscope** for multilingual vision evaluation
- **CircuitSense** for hierarchical multimodal reasoning in engineering design
- **BAH Dataset** for ambivalence/hesitancy recognition in videos
- **Bongard-RWR+** for fine-grained concept representations in Bongard problems
- **Beyond a Million Tokens** for long-term memory evaluation in LLMs
- **BEAM** and **LIGHT** for memory-focused evaluation and improvement

These datasets make evaluation more representative of real-world deployment.

### 3. Reasoning and problem-solving benchmarks

Some papers focus on whether models can reason robustly under difficult conditions:

- **HardcoreLogic** for long-tail logic puzzle reasoning
- **AetherCode** for premier programming competitions
- **Not Search, But Scan** for scan-oriented academic paper reasoning
- **A Fano-Style Accuracy Upper Bound** for multi-hop QA reasoning
- **Neural Theorem Proving for Verification Conditions** for formal verification tasks
- **CodeSense** for code semantic reasoning
- **VERIFY** for grounding linear temporal logic in natural language
- **Learning from Synthetic Data Improves Multi-hop Reasoning** as a reasoning stress test
- **What's the plan?** for implicit planning in LLMs
- **Math-oriented benchmarks** such as HARDTESTGEN, ProofOptimizer, and Mathematica-like reasoning tasks
- **SPARTA** for tree-structured multi-hop QA over text and tables
- **Learning to Reason over Continuous Tokens with Reinforcement Learning** as a reasoning-capability stress case
- **LLMs Can Hide Text in Other Text of the Same Length** as an evaluation challenge for hidden-message and reasoning-aware safety
- **Evaluating Language Models' Evaluations of Games** for meta-evaluation and problem selection
- **LINGOLY-TOO** for disentangling reasoning from knowledge under orthographic obfuscation
- **A Benchmark for Deep Information Synthesis** for deep research-style synthesis tasks
- **LLMs are Greedy Agents** for studying decision-making under RL fine-tuning

These benchmarks test reasoning depth, evidence use, and robustness to complexity.

### 4. Safety, fairness, privacy, and alignment evaluation

Evaluation is also used to expose alignment and privacy risks:

- **Spilling the Beans** for hidden objective reporting
- **Information-Theoretic Membership Inference** for memorization leakage
- **Be Careful When Fine-tuning On Open-Source LLMs** for data stealing risk
- **Auto-RT** for jailbreak strategy exploration
- **JailNewsBench** for fake news generation under jailbreak attacks
- **MENTAT** for fairness in mental-health tasks
- **Fair Conformal Classification** and **Benchmarking Stochastic Approximation Algorithms for Fairness-Constrained Training** for fair learning evaluation
- **Generative Value Conflicts Reveal LLM Priorities** for measuring how models prioritize values in conflict scenarios
- **What Do Large Language Models Know About Opinions?** for probing implicit opinion representations
- **How Dark Patterns Manipulate Web Agents** for adversarial evaluation of agent susceptibility
- **Auditing Black-Box LLM APIs with a Rank-Based Uniformity Test** for API-level auditing
- **PropensityBench** for latent safety risks in large language models via an agentic approach
- **EigenBench** as a comparative behavioral measure of value alignment
- **When Machine Learning Gets Personal** for prediction and explanation under personalization and fairness concerns
- **Persona Features Control Emergent Misalignment** for identifying misaligned internal features
- **All Code, No Thought** for ciphered-language reasoning failure
- **Winter Soldier** for pre-training backdoors via indirect data poisoning
- **Searching for Privacy Risks in LLM Agents via Simulation** for privacy-risk discovery
- **Is Your Paper Being Reviewed by an LLM?** for AI-generated peer-review detection
- **Flattery, Fluff, and Fog** for preference-model bias diagnosis
- **Spectrum Tuning** for post-training coverage and steerability evaluation
- **Self-Destructive Language Models** and **Watch your steps** for unlearning and hidden adversarial behavior
- **Fewer Weights, More Problems** for pruning-related attack surfaces
- **How Catastrophic is Your LLM?** for certified conversational risk evaluation
- **LLM Fingerprinting via Semantically Conditioned Watermarks** for robust model identification

These works highlight that benchmark design is itself part of AI safety infrastructure.

### 5. Uncertainty, robustness, calibration, and decision quality

Several papers evaluate how trustworthy predictions are under uncertainty or noise:

- **Efficient Credal Prediction through Decalibration**
- **Epistemic Uncertainty Quantification To Improve Decisions From Black-Box Models**
- **Robustness of Probabilistic Models to Low-Quality Data**
- **Online Conformal Prediction with Adversarial Semi-bandit Feedback**
- **When to Retrain after Drift** for post-drift sufficiency testing
- **Practical estimation of the optimal classification error with soft labels and calibration**
- **Conformalized Decision Risk Assessment** for decision suboptimality estimation
- **Robust Decision-Making with Partially Calibrated Forecasters**
- **Multiple-Prediction-Powered Inference** for combining expensive labels and cheap proxies
- **Calibrating Verbalized Confidence with Self-Generated Distractors**
- **Estimating Semantic Alphabet Size for LLM Uncertainty Quantification**
- **Predictive Differential Training Guided by Training Dynamics** as a model-dynamics lens on reliability
- **Test-time Verification via Optimal Transport** for coverage and ROC-style analysis
- **Uncertainty-Aware Diagnostics for Physics-Informed Machine Learning**
- **ConfHit** for oracle-free conformal guarantees in generative design

These benchmarks and evaluation methods focus on reliability, not just accuracy.

### 6. Graph, retrieval, and structured data evaluation

Graph learning and structured retrieval also appear prominently:

- **Is Graph Unlearning Ready for Practice?**
- **Learning Posterior Predictive Distributions for Node Classification from Synthetic Graph Priors**
- **Query-Aware Flow Diffusion for Graph-Based RAG with Retrieval Guarantees**
- **Exchangeability of GNN Representations with Applications to Graph Retrieval**
- **A Dense Subset Index for Collective Query Coverage**
- **Relational Graph Transformer** as a graph/database-oriented architecture with structured evaluation implications
- **Topological Anomaly Quantification for Semi-supervised Graph Anomaly Detection**
- **Diverse and Sparse Mixture-of-Experts for Causal Subgraph–Based Out-of-Distribution Graph Learning**
- **Learning from Historical Activations in Graph Neural Networks**
- **EvA: Evolutionary Attacks on Graphs** as adversarial evaluation
- **Canonical Tree Cover Neural Networks** for expressive and invariant graph learning
- **Better Learning-Augmented Spanning Tree Algorithms** as structured algorithmic evaluation
- **Low-Rank Few-Shot Node Classification by Node-Level Graph Diffusion**
- **GraphPlanner** for multi-agent routing over memory graphs
- **A Graph Meta-Network for Learning on Kolmogorov–Arnold Networks** as a weight-space structured model
- **LRIM** as a physics-based benchmark for long-range graph learning

These papers often evaluate retrieval, unlearning, coverage, anomaly detection, and generalization under structure-specific constraints.

### 7. Benchmarking in multimodal and embodied settings

The shards add many multimodal and embodied benchmarks that test spatial, visual, audio, and action-oriented understanding:

- **Culture In a Frame: C$^3$B** for multimodal cultural awareness
- **Spatial Reasoning with Vision-Language Models in Ego-Centric Multi-View Scenes**
- **VGR: Visual Grounded Reasoning** for fine-grained visual perception
- **VideoJudge** for MLLM-as-a-judge supervision in video understanding
- **PTNET** for 3D object detection
- **IncVGGT** for memory-bounded long-range 3D reconstruction
- **PAT3D** for physics-augmented text-to-3D generation
- **A^2TG** for 3D scene representation
- **OmniMouse** for multimodal, multitask brain models
- **Building spatial world models from sparse transitional episodic memories**
- **Hippoformer** for hippocampus-inspired spatial memory
- **Emergent Dexterity Via Diverse Resets and Large-Scale Reinforcement Learning** and **BFM-Zero** for robotic control evaluation
- **Densemarks** for canonical embeddings of human heads via point tracks
- **DiffuDETR** for detection transformers with denoising diffusion
- **UALM** for unified audio language understanding, generation, and reasoning
- **Learnable Fractional Superlets** for speech emotion recognition
- **Unified Multi-Modal Interactive and Reactive 3D Motion Generation** for multimodal motion generation
- **PoSh** for scene graphs guiding LLM-as-a-judge image description evaluation
- **Modeling the Density of Pixel-level Self-supervised Embeddings** for unsupervised pathology segmentation
- **Musculoskeletal simulation of limb movement biomechanics in Drosophila melanogaster** for neuroscience-linked embodiment evaluation
- **Avey-B** as a bidirectional attention-free encoder relevant to representation evaluation
- **Adaptive Conformal Anomaly Detection with Time Series Foundation Models** for signal monitoring
- **HiMAE** for wearable time-series benchmarking and interpretability
- **PYRREGULAR** for irregular time-series classification benchmarks
- **FlowCast** for precipitation nowcasting
- **Understanding Transformers for Time Series Forecasting** via MOIRAI
- **Test-Time Efficient Pretrained Model Portfolios for Time Series Forecasting**

These works show that evaluation increasingly spans perception, grounding, memory, and action.

## Common evaluation patterns

Across the shards, benchmark papers often use one or more of the following patterns:

- real-world task settings rather than synthetic-only tasks
- human annotation or expert judgment for high-stakes domains
- multi-metric evaluation including utility, robustness, cost, and fairness
- failure-mode analysis instead of single aggregate scores
- cross-dataset and cross-model testing to measure transfer and generalization
- task-specific metrics that better reflect user goals
- adversarial, counterfactual, or intervention-based probing
- benchmark suites that combine data, environment, and scoring protocol in one package
- rubrics and preference-based judgments instead of direct labels alone
- protocol-aware or action-aware testing for agentic systems

## What this concept reveals about the field

The shards show that evaluation is becoming a first-class research area. Instead of treating benchmarks as auxiliary artifacts, many papers use them to:

- define the scientific question
- diagnose capability gaps
- compare agentic systems under realistic constraints
- study safety and misuse risks
- measure robustness under distribution shift
- study faithfulness, not just surface accuracy
- drive progress toward trustworthy deployment

In other words, benchmarks are not just scoreboards; they are instruments for shaping what AI systems are trained to do.

## Related concepts

- [[concepts/foundation-models-and-llms]]
- [[concepts/agentic-workflows-and-tool-use]]
- [[concepts/multimodal-and-vision-language-models]]
- [[concepts/privacy-fairness-and-robustness]]
- [[concepts/reinforcement-learning]]
- [[concepts/interpretability-and-mechanistic-analysis]]
- [[concepts/time-series-and-dynamical-systems]]
- [[concepts/causal-reasoning]]
- [[concepts/graph-learning]]
- [[summaries/iclr-2026-papers-lite__shard-0001]]
- [[summaries/iclr-2026-papers-lite__shard-0002]]
- [[summaries/iclr-2026-papers-lite__shard-0003]]
- [[summaries/iclr-2026-papers-lite__shard-0004]]

## Representative papers from the shards

- **AstaBench** — rigorous benchmarking of AI agents with a scientific research suite
- **EXP-Bench** — can AI conduct AI research experiments?
- **CounselBench** — large-scale expert evaluation and adversarial benchmarking for mental health QA
- **SoSBench** — safety alignment across six scientific domains
- **RoboCasa365** — large-scale simulation benchmark for generalist robots
- **VLSU** — limits of joint multimodal understanding for AI safety
- **AirQA** — comprehensive QA dataset for AI research with instance-level evaluation
- **MoReBench** — procedural and pluralistic moral reasoning beyond outcomes
- **RFEval** — reasoning faithfulness under counterfactual intervention
- **CodeSense** — real-world benchmark and dataset for code semantic reasoning
- **CIMemories** — compositional benchmark for contextual integrity in LLMs
- **TSM-Bench** — LLM-generated text detection in Wikipedia editing
- **LLMs as Rules Oracles** — multimodal reasoning in tabletop strategy games
- **Culture In a Frame** — comic-based benchmark for culturally aware multimodal models
- **ResearchRubrics** — prompt-and-rubric benchmark for deep research agents
- **GDPval** — economically valuable real-world work tasks
- **OpenApps** — UI agent reliability under simulated environment variation
- **CitySeeker** — embodied urban navigation benchmark
- **RefineBench** — refinement capability via checklist-based evaluation
- **SealQA** — search-augmented reasoning under noisy web results
- **ProfBench** — professional-knowledge rubrics across expert domains
- **SimBench** — human behavior simulation benchmark
- **EigenBench** — comparative behavioral measure of value alignment
- **OpenAgentSafety** — real-world agent safety framework
- **UALM** — unified audio-language modeling evaluation and capability benchmark
- **HUME** — human-model performance gap in embedding tasks
- **MCPMark** — comprehensive MCP stress test
- **A2ASecBench** — protocol-aware security benchmark for agent-to-agent systems
- **KRAMABENCH** — data-to-insight pipelines over data lakes
- **WARC-Bench** — GUI subtasks over web archives
- **SportR** — sports reasoning benchmark for multimodal LLMs
- **Kaleidoscope** — multilingual vision evaluation
- **TrustGen** — dynamic benchmarking of generative foundation models
- **BEAM** — long-term memory benchmark for LLMs
- **GEM** — generalist LLM gym
- **A Benchmark for Deep Information Synthesis** — deep research-style synthesis

## Summary

Benchmarks and evaluation for AI systems are the mechanisms by which the field measures capability, stress-tests reliability, and identifies unresolved risks. Across these shards, the theme spans agents, multimodal systems, scientific reasoning, fairness, privacy, calibration, and structured prediction, showing that evaluation is central to both progress and responsible deployment.