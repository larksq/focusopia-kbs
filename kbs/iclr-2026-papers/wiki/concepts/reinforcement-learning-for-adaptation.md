---
sources: [summaries/iclr-2026-papers-lite__shard-0004.md, summaries/iclr-2026-papers-lite__shard-0003.md, summaries/iclr-2026-papers-lite__shard-0002.md, summaries/iclr-2026-papers-lite__shard-0001.md]
brief: RL methods that adapt agents, policies, and reasoning under changing conditions
---

# Reinforcement Learning for Adaptation and Control

[[summaries/iclr-2026-papers-lite__shard-0001]]  
[[summaries/iclr-2026-papers-lite__shard-0002]]  
[[summaries/iclr-2026-papers-lite__shard-0003]]  
[[summaries/iclr-2026-papers-lite__shard-0004]]

## Overview

This concept covers reinforcement learning methods that improve how agents adapt to new tasks, changing environments, long-horizon demands, and shifting objectives. Across the ICLR 2026 shards, RL appears not only as a standard decision-making framework, but as a general mechanism for flexibility: learning when to explore, how to infer hidden goals, how to regulate behavior under constraints, how to improve reasoning or search, and how to control adaptation at test time or online.

The newest shard strengthens a pattern already visible in the earlier shards: RL is increasingly used alongside [[concepts/foundation-models-and-llms|foundation models and LLMs]] as a policy-shaping and inference-time optimization tool. That includes reinforcement learning for reasoning traces, tool use, agentic search, long-context reasoning, and safety-aware behavior. It also broadens the scope of adaptation beyond language models into robotics, generative modeling, offline control, scientific simulation, and behavioral foundation models.

A second major pattern in the newer shard is that adaptation is often framed through structure: latent task variables, memory, skill abstractions, hierarchical planning, goal-conditioned distances, and reward design. RL is repeatedly used to turn structure into fast adaptation, stable learning, and more controllable behavior.

## Key subthemes

### 1) Task inference and fast adaptation

A recurring pattern is adaptation through inference of the current task, preference, or context rather than relearning from scratch.

- **Task Tokens** and **Optimistic Task Inference for Behavior Foundation Models** use latent task structure to specialize behavior quickly.
- **Masked Skill Token Training for Hierarchical Off-Dynamics Transfer** relies on skill abstractions to support transfer across settings.
- **ContextIF** improves instruction following by generating helpful contexts with reinforcement learning.
- In the newer shard, this theme extends to agentic and language-model settings through **GPS: Graph-guided Proactive Information Seeking in Large Language Models**, **PrefDisco: Benchmarking Proactive Personalized Reasoning**, and **Following the Navigation: Enhancing Small Language Models Contextual Reasoning with LLM Guidance**.
- It also appears in **Self-Improving Skill Learning for Robust Skill-based Meta-Reinforcement Learning**, where skill refinement supports robust transfer, and **In-Context Compositional Q-Learning for Offline Reinforcement Learning**, which uses in-context structure to adapt value learning.
- New additions such as **VITA: Zero-Shot Value Functions via Test-Time Adaptation of Vision–Language Models** and **Learning to Adapt: In-Context Learning Beyond Stationarity** show that adaptation can also be treated as test-time inference over nonstationary dynamics.

The shared idea is that adaptation comes from identifying what matters in context and then steering behavior accordingly.

### 2) Memory and long-horizon control

Many RL papers treat memory as essential for control over extended time scales.

- **Recurrent Action Transformer with Memory** adds recurrent memory for offline RL.
- **ELMUR** introduces external layer memory for long-horizon RL.
- **MEM1** links memory and reasoning for efficient long-horizon agents.
- **Memory, Benchmark & Robots** and **Unraveling the Complexity of Memory in RL Agents** emphasize memory as both a capability and an evaluation target.
- In the newer shard, long-horizon control also shows up in **SLAP: Shortcut Learning for Abstract Planning**, **Compositional Diffusion with Guided Search for Long-Horizon Planning**, **LoongRL: Reinforcement Learning for Advanced Reasoning over Long Contexts**, and **When Does Divide and Conquer Work for Long Context LLM? A Noise Decomposition Framework**.
- Related adaptation problems appear in **WorldGym: World Model as an Environment for Policy Evaluation**, which turns a learned world model into a controllable testing ground for policy assessment.
- The new shard also adds **Cache What Lasts: Token Retention for Memory-Bounded KV Cache in LLMs**, which is not an RL paper per se but fits the same adaptation lens: preserve useful state under resource constraints.

This suggests a broader view of RL as a means of preserving useful state, structure, and intentions over time.

### 3) Offline-to-online and stable learning

A major practical concern is whether RL remains stable when moving from static data to interaction.

- **Use the Online Network If You Can** proposes target bootstrapping for faster, more stable RL.
- **Tackling Heavy-Tailed Q-Value Bias in Offline-to-Online Reinforcement Learning** addresses instability from biased value estimates.
- **Adaptive Scaling of Policy Constraints for Offline Reinforcement Learning** automatically tunes constraints across datasets.
- **Flow Matching with Injected Noise for Offline-to-Online Reinforcement Learning** uses noise to encourage exploration.
- The newer shards expand this line with **Beyond Penalization: Diffusion-based Out-of-Distribution Detection and Selective Regularization in Offline Reinforcement Learning**, **Offline Preference-Based Value Optimization**, **Trajectory Generation with Conservative Value Guidance for Offline Reinforcement Learning**, and **Offline Reinforcement Learning with Adaptive Feature Fusion**.
- It also adds **MOBODY: Model-Based Off-Dynamics Offline Reinforcement Learning**, which targets robustness under dynamics shift, and **Scaling Goal-conditioned Reinforcement Learning with Multistep Quasimetric Distances**, which improves goal-reaching under structured distance learning.
- Shard 0004 adds **Guided Flow Policy: Learning from High-Value Actions in Offline Reinforcement Learning**, **Local Reinforcement Learning with Action-Conditioned Root Mean Squared Q-Functions**, and **Statistical Guarantees for Offline Domain Randomization**, all of which reinforce the theme that adaptation is only useful if learning stays robust under distribution shift and imperfect data.

The common thread is that adaptation is only useful if learning stays robust under distribution shift and imperfect data.

### 4) Reward design, verification, and alignment

RL is often used as a control mechanism for desired behavior, not just raw task success.

- **RLVER** uses verifiable emotion rewards for empathetic agents.
- **Adaptive Rollout Allocation for Online Reinforcement Learning with Verifiable Rewards** improves reward-driven learning efficiency.
- **SafeDPO** and **PALC** connect policy optimization with safety constraints.
- In shard 0002, this expands into reasoning, safety, and auditing settings through **WebArbiter: A Generative Reasoning Process Reward Model for Web Agents**, **Empowering LLM Tool Invocation with Tool-call Reward Model**, **HiPRAG: Hierarchical Process Rewards for Efficient Agentic Retrieval Augmented Generation**, **SHAPO: Sharpness-Aware Policy Optimization for Safe Exploration**, and **Reward Is Enough: LLMs Are In-Context Reinforcement Learners**.
- Safety-centered RL also appears in **Inference-Time Personalized Safety Control via Paired Difference-in-Means Intervention** and **Steering Evaluation-Aware Language Models To Act Like They Are Deployed**, though these are adjacent to RL rather than pure RL.
- In shard 0003, this theme continues in **Causally Robust Reward Learning from Reason-Augmented Preference Feedback**, **Rubrics as Rewards: Reinforcement Learning Beyond Verifiable Domains**, and **Semantic-aware Wasserstein Policy Regularization for Large Language Model Alignment**, all of which treat reward design as a key part of adaptation.
- New shard 0004 additions include **BAPO: Stabilizing Off-Policy Reinforcement Learning for LLMs via Balanced Policy Optimization with Adaptive Clipping**, **Prompt Curriculum Learning for Efficient LLM Post-Training**, **ActiveDPO: Active Direct Preference Optimization for Sample-Efficient Alignment**, **RESTRAIN: From Spurious Votes to Signals — Self-Training RL with Self-Penalization**, and **Hybrid Reinforcement: when reward is sparse, better to be dense**. These reinforce the view that reward construction, clipping, curriculum, and active data selection are central to stable adaptation.

This reflects a move toward reward signals as structured supervision for reliability, safety, and process quality.

### 5) Multi-agent, agentic, and structured control

RL is increasingly used in structured or multi-agent environments.

- **Potentially Optimal Joint Actions Recognition for Cooperative Multi-Agent Reinforcement Learning** focuses on joint action selection.
- **STAIRS-Former** addresses offline multi-task multi-agent RL.
- **CARD** designs communication topologies for multi-agent coordination.
- **Adaptive Collaboration with Humans** uses policy optimization for human-agent interaction.
- In shard 0002, agentic RL appears in **Speculative Actions: A Lossless Framework for Faster AI Agents**, **DoVer: Intervention-Driven Auto Debugging for LLM Multi-Agent Systems**, **RedTeamCUA: Realistic Adversarial Testing of Computer-Use Agents in Hybrid Web-OS Environments**, and **How Dark Patterns Manipulate Web Agents**.
- Shard 0003 adds **Matching Multiple Experts: On the Exploitability of Multi-Agent Imitation Learning**, **Graph-of-Agents: A Graph-based Framework for Multi-Agent LLM Collaboration**, **OpenApps: Simulating Environment Variations to Measure UI Agent Reliability**, **Agent Data Protocol: Unifying Datasets for Diverse, Effective Fine-tuning of LLM Agents**, and **Webscale-RL: Automated Data Pipeline for Scaling RL Data to Pretraining Levels**.
- Shard 0004 further adds **GraphPlanner: Graph Memory-Augmented Agentic Routing for Multi-Agent LLMs**, **Inter-Agent Relative Representations for Multi-Agent Option Discovery**, **Bayesian Robust Cooperative Multi-Agent Reinforcement Learning Against Unknown Adversaries**, and **A2ASecBench: A Protocol-Aware Security Benchmark for Agent-to-Agent Multi-Agent Systems**.

Here, adaptation is not just individual learning but coordination across tools, teammates, environments, and agents.

### 6) RL for reasoning, search, and test-time compute

A striking theme in the newer shards is the use of RL to improve reasoning trajectories and search policies in LLM systems.

- **CyclicReflex** improves reasoning via cyclical reflection token scheduling.
- **Continuous Chain of Thought Enables Parallel Exploration and Reasoning** studies latent reasoning and parallel exploration.
- **Segment-Level Attribution for Selective Learning of Long Reasoning Traces** and **Sparse but Critical: A Token-Level Analysis of Distributional Shifts in RLVR Fine-Tuning of LLMs** examine how reasoning data should be filtered or weighted.
- **PEAR: Phase Entropy Aware Reward for Efficient Reasoning**, **Zero-Overhead Introspection for Adaptive Test-Time Compute**, and **Strategic Scaling of Test-Time Compute** show that RL-style control can reduce unnecessary reasoning cost.
- **GuidedSampling**, **Test-Time Matching**, **Scalable Attention Adaptation for Long Reasoning**, and **LaDiR** further connect RL-like adaptation with inference-time control.
- Shard 0003 adds **RL for Reasoning by Adaptively Revealing Rationales**, **Learning from Synthetic Data Improves Multi-hop Reasoning**, **Inpainting-Guided Policy Optimization for Diffusion Large Language Models**, and **Mode-conditioning unlocks superior test-time compute scaling**.
- Shard 0004 adds **Learning to Reason as Action Abstractions with Scalable Mid-Training RL**, **DRPO: Efficient Reasoning via Decoupled Reward Policy Optimization**, **SwiReasoning: Switch-Thinking in Latent and Explicit for Pareto-Superior Reasoning LLMs**, **A State-Transition Framework for Efficient LLM Reasoning**, **Training Large Language Models To Reason In Parallel With Global Forking Tokens**, **Latent-Guided Reasoning: Empowering Small LLMs with Large-Model Thinking**, **Getting Your LLMs Ready for Reinforcement Learning with Lightweight SFT**, and **LLMs are Greedy Agents: Effects of RL Fine-tuning on Decision-Making Abilities**.

This ties RL directly to [[concepts/large-language-models|LLMs]], search, and adaptive computation.

### 7) Robotics, planning, and embodied control

A large portion of the shards applies RL to robotics and planning.

- **BFM-Zero: A Promptable Behavioral Foundation Model for Humanoid Control Using Unsupervised Reinforcement Learning** uses RL to learn promptable humanoid behavior.
- **Self-Improving Vision-Language-Action Models with Data Generation via Residual RL** combines RL with data generation for robot foundation models.
- **Difference-Aware Retrieval Policies for Imitation Learning**, **RFS: Reinforcement learning with Residual flow steering for dexterous manipulation**, and **Emergent Dexterity Via Diverse Resets and Large-Scale Reinforcement Learning** show RL for skill acquisition and control robustness.
- Planning-oriented work such as **Natural Language PDDL (NL-PDDL)**, **Compositional Diffusion with Guided Search for Long-Horizon Planning**, and **SLAP** reinforces the idea that RL increasingly sits inside hybrid planning pipelines.
- Shard 0003 deepens this theme with **LeRobot: An Open-Source Library for End-to-End Robot Learning**, **VLMgineer: Vision-Language Models as Robotic Toolsmiths**, **DataMIL: Selecting Data for Robot Imitation Learning with Datamodels**, **RAVEN: End-to-end Equivariant Robot Learning with RGB Cameras**, **Much Ado About Noising: Dispelling the Myths of Generative Robotic Control**, **Accelerated co-design of robots through morphological pretraining**, and **Remotely Detectable Robot Policy Watermarking**.
- Shard 0004 adds **Verifier-free Test-Time Sampling for Vision-Language-Action Models**, **GRL-SNAM: Geometric Reinforcement Learning with Differential Hamiltonians for Navigation and Mapping in Unknown Environments**, **HWC-Loco: A Hierarchical Whole-Body Control Approach to Robust Humanoid Locomotion**, and **Statistical Guarantees for Offline Domain Randomization**.

These papers treat adaptation as a control problem in open-ended physical or simulated worlds.

### 8) Goal-conditioned control and structured distances

Some papers focus specifically on how to represent goals and distances so RL can adapt more effectively.

- **Occupancy Reward Shaping: Improving Credit Assignment for Offline Goal-Conditioned Reinforcement Learning** uses occupancy modeling and optimal transport to improve credit assignment.
- **Scaling Goal-conditioned Reinforcement Learning with Multistep Quasimetric Distances** extends this direction with stronger value backups and distance learning.
- This family is closely related to planning, but the adaptation mechanism is still RL-based: the model learns how to move toward goals using shaped signals rather than fixed supervision.

### 9) RL for scientific, biological, and physical systems

The newer shard expands RL-style adaptation into scientific and physical domains.

- **Zero-Shot Adaptation of Behavioral Foundation Models to Unseen Dynamics** studies adaptation to changing dynamics in control.
- **TusoAI: Agentic Optimization for Scientific Methods** uses agentic optimization to build or improve scientific methods.
- **Ads that Stick: Near-Optimal Ad Optimization through Psychological Behavior Models** applies control under a behavioral model.
- **Geometry of Uncertainty: Learning Metric Spaces for Multimodal State Estimation in RL** learns a metric latent space for robust state estimation.
- **Bayesian Robust Cooperative Multi-Agent Reinforcement Learning Against Unknown Adversaries** and **Lipschitz Bandits with Stochastic Delayed Feedback** further show RL as a framework for robust sequential decision-making under uncertainty.

## Representative ideas

### Behavior foundation models as adaptive controllers

Behavior foundation models appear repeatedly as systems that must infer task structure and adapt online. RL provides the mechanism for rapid specialization while preserving generality.

### Hierarchical skill, token, and reward abstractions

Skill tokens, memory tokens, hierarchical process rewards, rationale schedules, and latent behavior spaces suggest that modular abstractions make adaptation more sample-efficient and controllable.

### Exploration as a controlled resource

Several papers use RL to decide when to explore, how much to search, and how to spend test-time compute. This is a recurring bridge between RL, reasoning, and [[concepts/benchmarking-and-evaluation|evaluation]].

### RL for reasoning and agentic systems

A major thread is RL for agentic language-model systems: tool use, web navigation, RAG, process rewards, long reasoning traces, and adaptive compute. This connects RL to [[concepts/agentic-workflows-and-tool-use]] and [[concepts/foundation-models-and-llms]].

### Robustness under shift

Offline-to-online learning, off-dynamics control, goal-conditioned adaptation, and adaptive policy constraints show that adaptation must survive nonstationarity, imperfect data, and shifting environment dynamics.

## Why this concept matters

Reinforcement learning in these shards is not just about maximizing reward. It is increasingly used to:

- adapt models to new tasks quickly,
- retain useful memory over long horizons,
- stabilize learning under shifting data regimes,
- coordinate multi-agent behavior,
- shape reasoning and search in foundation-model systems,
- and control embodied agents in physical or simulated environments.

That makes RL a central substrate for controllable and adaptive intelligence, especially when paired with foundation models, planning, memory, and safety constraints.

## Related concepts

- [[concepts/foundation-models-and-llms]]
- [[concepts/agentic-workflows-and-tool-use]]
- [[concepts/memory-and-long-horizon-agents]]
- [[concepts/model-adaptation-and-transfer]]
- [[concepts/online-and-offline-rl]]
- [[concepts/safety-and-alignment]]
- [[concepts/benchmarking-and-evaluation]]
- [[concepts/large-language-models]]
- [[concepts/robotics-and-planning]]
- [[summaries/iclr-2026-papers-lite__shard-0001]]
- [[summaries/iclr-2026-papers-lite__shard-0002]]
- [[summaries/iclr-2026-papers-lite__shard-0003]]
- [[summaries/iclr-2026-papers-lite__shard-0004]]