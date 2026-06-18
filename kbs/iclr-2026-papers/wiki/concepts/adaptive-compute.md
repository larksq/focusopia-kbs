---
sources: [summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit.md, summaries/0038 - DeepCompress - A Dual Reward Strategy for Dynamically Exploring and Compressing Reasoning Chains.md, summaries/0037 - StreamingThinker - Large Language Models Can Think While Reading.md, summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents.md, summaries/0032 - Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding.md, summaries/0031 - From Broad Exploration to Stable Synthesis - Entropy-Guided Optimization for Autoregressive Image Generation.md, summaries/0030 - Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation.md, summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering.md, summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training.md, summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training.md, summaries/0011 - High Probability Bounds for Non-Convex Stochastic Optimization with Momentum.md, summaries/0008 - CORDS - Continuous Representations of Discrete Structures.md, summaries/0007 - Test-Time Accuracy-Cost Control in Neural Simulators via Recurrent-Depth.md]
brief: Methods that flex compute to match input difficulty and budget
---

# Adaptive Compute

Adaptive compute refers to techniques that dynamically adjust how much computation a model uses, often at **test time**, to trade off **quality, speed, memory, retrieval cost, and accuracy** depending on the task, input difficulty, or budget.

## Core idea

Instead of committing to a fixed amount of inference work for every input, adaptive compute methods let a system spend:

- **less compute** for fast or exploratory use
- **more compute** for higher-fidelity or critical outputs

This makes them especially useful when workloads have changing requirements, such as real-time control, interactive analysis, offline high-accuracy simulation, retrieval-heavy question answering, streaming inputs, fast generative sampling, or multimodal processing where different parts of the input deserve different levels of effort.

A common theme is that computation is treated as a **flexible resource** rather than a fixed design constant. Depending on the method, the system may vary:

- the number of recurrent iterations
- the number of reasoning or refinement steps
- the amount of retrieval or search
- the number of denoising or sampling rounds
- the amount of per-token work during decoding
- the point at which reasoning begins in a streaming setting
- the length of reasoning chains produced for a given problem
- the amount of vision-token processing applied across multimodal layers

## Why it matters

Adaptive compute is valuable because many AI systems are not used in a single static setting. The right amount of compute may depend on:

- latency constraints
- memory limits
- desired output quality
- safety or reliability requirements
- whether the user is running a quick preview or a final result
- the difficulty of the current input
- the cost of intermediate steps such as retrieval, search, iterative denoising, or vision-token fusion

In scientific modeling, this mirrors classical numerical methods, where improved accuracy often requires more resolution, higher order, or more iterations. In language, retrieval, generative systems, and multimodal systems, the same principle appears as controlling how many reasoning steps, refinement rounds, retrieval hops, sampling steps, token-level updates, or vision-token transformations a model uses.

## Two main patterns

Adaptive compute shows up in at least two broad forms:

### 1. Scaling internal inference work

A model can spend more or fewer iterations, refinement steps, or depth at inference time.

The paper [[summaries/0007 - Test-Time Accuracy-Cost Control in Neural Simulators via Recurrent-Depth]] presents **Recurrent-Depth Simulator (RecurrSim)** as an example of this pattern. Its main mechanism is simple:

- the user sets the number of recurrent iterations **K**
- smaller **K** gives faster, cheaper, less accurate predictions
- larger **K** gives more accurate predictions at higher cost

This is adaptive compute because compute is controlled explicitly at inference time without retraining or architectural redesign.

The paper [[summaries/0030 - Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation]] extends this idea to generative modeling. Its proposed **N-th order Recursive Consistent velocity field estimation for Generative Modeling (RCGM)** unifies several few-step generation methods and shows that existing one-step approaches, including consistency models and MeanFlow models, can be viewed as special cases of **1st-order RCGM**. The method then extends to **higher-order recursion** (N \ge 2), which improves training stability and supports strong any-step or few-step generation performance.

RCGM is an adaptive compute example because it makes the number of sampling steps part of the method design:

- fewer steps for faster generation
- more structured recursive computation for better quality and stability
- explicit control over the quality-speed trade-off in generative inference

This expands adaptive compute beyond simulators and reasoning systems into modern diffusion and velocity-field generation.

A newer example appears in [[summaries/0037 - StreamingThinker - Large Language Models Can Think While Reading]], which introduces **streaming thinking** for LLMs. Instead of waiting for the full prompt, the model begins reasoning while input is still arriving, then adjusts reasoning depth after reading completes. This is an adaptive compute pattern because the system changes **when** and **how much** reasoning work it performs based on the state of the stream:

- early input can trigger lightweight incremental reasoning
- later input can refine or deepen that reasoning
- the model preserves final quality while reducing waiting time before reasoning starts

StreamingThinker is especially relevant because it treats compute as a function of **input arrival order** and **stream progress**, not only of final task difficulty.

### 2. Scaling search, retrieval, token-level work, or reasoning length

A model can adapt how much external search, retrieval, or per-position decoding work it performs based on the input.

The paper [[summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering]] extends the adaptive-compute idea to [[concepts/retrieval-augmented-generation]] and multi-hop QA. Instead of using reinforcement learning to increase reasoning steps, FrugalRAG uses RL to **reduce unnecessary retrieval depth** when a question is easier, while preserving accuracy on harder questions.

Its two-stage framework combines:

- supervised finetuning on a **full-exploration policy** that generates broad sub-queries
- RL that **prunes search depth** according to question difficulty

This makes retrieval itself a controllable compute budget. The result is a difficulty-aware policy that explicitly balances correctness with frugality.

A closely related pattern appears in [[summaries/0032 - Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding]], which introduces **SureLock** for masked diffusion language model decoding. SureLock monitors whether an unmasked token's posterior has stabilized across steps, and once it has, the token is **locked** so the model can stop recomputing its query projection and feed-forward sublayers for that position.

This is adaptive compute at the **token level**:

- converged positions stop consuming full per-step compute
- cached keys and values are kept so other tokens can still attend to them
- the amount of work per iteration shrinks as more tokens become stable

SureLock shows that adaptive compute can be applied not only to global step counts, but also to **fine-grained decoding work allocation** inside a generative model.

StreamingThinker adds a complementary token- and stream-oriented perspective. Its streaming attention masks, position encoding, and parallel KV caches are all aimed at making reasoning and reading coexist efficiently. That makes it a useful bridge between adaptive compute and [[concepts/streaming-reasoning]]: the model can spend compute incrementally as input arrives, rather than postponing all reasoning until the end.

The paper [[summaries/0038 - DeepCompress - A Dual Reward Strategy for Dynamically Exploring and Compressing Reasoning Chains]] extends the idea directly to reasoning-chain length in large reasoning models. DeepCompress argues that always preferring shorter responses can be counterproductive: easy problems benefit from compression, but hard problems may require longer, more exploratory chains. Its dual-reward strategy dynamically classifies problems as **Simple** or **Hard** and then adjusts chain length accordingly:

- **Simple** problems are encouraged to use shorter, more efficient reasoning
- **Hard** problems are encouraged to explore with longer chains
- the model learns to compress reasoning for mastered cases and expand it for challenging ones

This is an especially important adaptive-compute example because it treats reasoning length itself as a controllable resource, not just retrieval depth, token decoding, or iteration count. It also shows that compute adaptation can be **bidirectional**: the best policy is sometimes to use less computation, and sometimes to use more.

A multimodal variant of this same principle appears in [[summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit]]. HiDrop focuses on the quadratic cost of vision tokens in [[concepts/multimodal-large-language-models|MLLMs]] and adapts compute to the hierarchy of multimodal fusion:

- **Late Injection** skips passive shallow layers and inserts visual tokens only where active fusion begins
- **Concave Pyramid Pruning** applies a non-uniform pruning schedule across middle and deep layers
- **Early Exit** stops pruning further once the remaining vision tokens are sufficiently refined

HiDrop is a strong adaptive-compute example because it allocates vision processing according to layer function and token utility, rather than applying a fixed pruning rule everywhere. It also adds practical efficiency mechanisms such as persistent positional encoding, FlashAttention-compatible token selection, and parallel decoupling of vision computation to avoid hidden overhead.

## Why RCGM is an adaptive compute example

RCGM is important because it shows that adaptive compute is not limited to iterative reasoning or retrieval. It can also mean **adaptive generative sampling**:

- fewer sampling steps for fast outputs
- higher-order recursion for more stable training
- improved quality at a low step budget
- a unified framework that connects one-step and multi-step generators

This broadens the concept from "compute as internal FLOPs" to "compute as the total effort required to solve the task," including denoising, recursion, and generation dynamics.

## Why SureLock is an adaptive compute example

SureLock extends the adaptive compute idea to **partial decoding reuse**. Rather than deciding only how many total steps to run, it decides which token positions still deserve full computation.

Its key contribution is to observe that many tokens in masked diffusion decoding become sufficiently stable before the full process ends, yet standard decoding still recomputes them at every step. By locking these tokens and reusing their cached attention states, SureLock reduces wasted work while preserving the ability of the remaining tokens to interact with them.

This makes adaptive compute more granular:

- compute can vary across **positions** as well as across **steps**
- the system can stop spending effort on local subproblems that have already converged
- efficiency improves naturally over time as the number of unlocked tokens falls

## Why StreamingThinker matters for this concept

StreamingThinker broadens adaptive compute from static test-time budgeting to **stream-aware reasoning**. Its main insight is that the model should not wait for all input to arrive before starting to think. Instead, it can:

- generate reasoning incrementally while reading
- enforce order-preserving reasoning through streaming constraints
- use parallel KV caches to decouple reading from thinking
- reduce token waiting and end-to-end latency without sacrificing accuracy

This is an important form of adaptive compute because the compute schedule is responsive to the **progress of reading**, not just the nominal difficulty of the final task. In practical terms, it means the model can allocate effort more continuously across the lifecycle of an interaction.

## Why DeepCompress matters for this concept

DeepCompress is a particularly direct fit for adaptive compute because it treats reasoning length as a **dynamic policy** rather than a fixed budget. Its main insight is that difficult problems may require more exploratory computation, while easy problems benefit from compression. That means the same system should be able to:

- shorten reasoning on well-mastered tasks
- lengthen reasoning on hard tasks
- adjust the chain-of-thought budget as the model's capability changes

This connects adaptive compute to [[concepts/chain-of-thought]] and [[concepts/reasoning-efficiency]] in a more explicit way than fixed-step methods. Instead of simply reducing tokens, DeepCompress learns when longer thinking is justified and when it is wasteful.

## Why HiDrop matters for this concept

HiDrop shows that adaptive compute applies not only to reasoning depth or retrieval depth, but also to **vision-token flow inside MLLMs**. Its core insight is that the vision stream should not be treated uniformly across layers:

- shallow layers can be bypassed when they are mostly passive
- middle and deep layers can receive a more aggressive pruning schedule
- pruning can stop early once the remaining tokens are sufficient

That makes HiDrop a multimodal form of adaptive compute: the system dynamically adjusts how much vision processing to keep based on the hierarchical function of the network. In contrast to fixed token pruning, HiDrop aligns compute allocation with the model's internal structure.

## Key properties

Adaptive compute methods often have one or more of the following traits:

- **test-time control** over runtime effort
- **compute-depth scaling** through iterations, steps, or refinement rounds
- **budget-aware deployment** for different operating modes
- **architecture compatibility** across multiple model families
- **quality-efficiency trade-offs** that can be tuned per use case
- **difficulty-aware allocation** of effort
- **reduction of unnecessary work** as a first-class goal
- **variable-step generation** for generative models
- **partial-state reuse** when intermediate results have already converged
- **token-level compute skipping** in iterative decoding
- **stream-aware reasoning** for inputs that arrive over time
- **adaptive reasoning length** for chain-of-thought generation
- **dual behavior** that can either compress or expand compute depending on task hardness
- **hierarchy-aware multimodal pruning** that follows layer function rather than a fixed schedule

In the RecurrSim paper, these ideas appear in results such as:

- better accuracy-cost trade-offs than competing adaptive-compute models
- strong performance on fluid dynamics benchmarks
- broad compatibility with different architectures such as FNO, ViT, and UPT variants

In the FrugalRAG paper, the same adaptive-compute logic appears in a retrieval setting:

- competitive performance with only about 1,000 examples
- state-of-the-art efficiency–accuracy tradeoffs on HotPotQA and related benchmarks
- roughly half the retrieval cost compared with prior approaches
- zero-shot generalization on BrowseCompPlus

In the RCGM paper, adaptive compute appears in a generative setting:

- strong few-step performance on ImageNet 256×256 with a 675M-parameter diffusion transformer
- stable scaling to a 20B unified multimodal model
- strong results with just 2 sampling steps
- a recursive framework that unifies and generalizes prior consistency-style methods

In the SureLock paper, adaptive compute appears in masked diffusion decoding:

- 30–50% reduction in algorithmic FLOPs on LLaDA-8B
- comparable generation quality to the baseline sampler
- local KL-based reasoning about when a token can be safely locked
- efficient caching of attention keys and values for locked positions

In StreamingThinker, adaptive compute appears in streaming LLM reasoning:

- reasoning begins before the full input is available
- streaming CoT generation is aligned with input order
- streaming constraints keep reasoning consistent with the arriving context
- parallel KV caches support concurrency between reading and thinking
- token waiting and latency are substantially reduced while preserving performance

In DeepCompress, adaptive compute appears in reasoning-chain control:

- improved accuracy while also improving token efficiency
- dynamic short-vs-long reasoning selection based on problem difficulty
- better handling of hard problems without imposing a universal short-chain bias
- a dual-reward framework that aligns efficiency with reasoning adequacy

In HiDrop, adaptive compute appears in multimodal vision processing:

- about 90% visual-token compression
- matching the original performance
- 1.72× training acceleration
- late injection, concave pruning, and early exit that respect the hierarchy of multimodal fusion

## Design principle

Adaptive compute is not just about making models smaller. It is about making inference **elastic**:

- quick when speed matters
- deeper when fidelity matters
- cheaper when the answer is easy
- more expansive only when the task demands it
- more selective when some intermediate states have already stabilized
- more responsive when input arrives incrementally
- more exploratory when difficult reasoning requires it
- more compressed when the model has already mastered the problem
- more hierarchical when different layers or modalities contribute unevenly

That makes it a useful design pattern for systems where a single fixed inference budget is too rigid for real-world use.

## Related concepts

- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/recurrent-depth]]
- [[concepts/neural-simulators]]
- [[concepts/scientific-simulation]]
- [[concepts/test-time-control]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/multi-hop-question-answering]]
- [[concepts/efficient-ai]]
- [[concepts/consistency-models]]
- [[concepts/velocity-fields]]
- [[concepts/fast-sampling]]
- [[concepts/generative-model-training]]
- [[concepts/multimodal-generation]]
- [[concepts/masked-diffusion-language-models]]
- [[concepts/attention-caching]]
- [[concepts/token-convergence]]
- [[concepts/adaptive-decoding]]
- [[concepts/streaming-reasoning]]
- [[concepts/chain-of-thought]]
- [[concepts/large-language-models]]
- [[concepts/reasoning-efficiency]]
- [[concepts/large-reasoning-models]]
- [[concepts/reinforcement-learning]]
- [[concepts/vision-token-pruning]]
- [[concepts/multimodal-large-language-models]]
- [[concepts/early-exit]]
- [[concepts/model-efficiency]]
- [[concepts/attention-computation]]

## See also

- [[summaries/0008 - CORDS - Continuous Representations of Discrete Structures]]
- [[summaries/0011 - High Probability Bounds for Non-Convex Stochastic Optimization with Momentum]]
- [[summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training]]
- [[summaries/0027 - From Text to Talk - Audio-Language Model Needs Non-Autoregressive Joint Training]]
- [[summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering]]
- [[summaries/0030 - Any-step Generation via N-th Order Recursive Consistent Velocity Field Estimation]]
- [[summaries/0032 - Stopping Computation for Converged Tokens in Masked Diffusion-LM Decoding]]
- [[summaries/0037 - StreamingThinker - Large Language Models Can Think While Reading]]
- [[summaries/0038 - DeepCompress - A Dual Reward Strategy for Dynamically Exploring and Compressing Reasoning Chains]]
- [[summaries/0040 - HiDrop - Hierarchical Vision Token Reduction in MLLMs via Late Injection, Concave Pyramid Pruning, and Early Exit]]

See also: [[summaries/0031 - From Broad Exploration to Stable Synthesis - Entropy-Guided Optimization for Autoregressive Image Generation]]

See also: [[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]]