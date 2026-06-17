---
sources: [summaries/superinvesting-ai-benchmark-67b35c1e.md, summaries/pjb-retrieval-benchmark-1b394c96.md]
brief: Benchmarks that diagnose not just correctness, but why reasoning succeeds or fails.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Reasoning-Aware Benchmarks

## Definition
Reasoning-aware benchmarks are evaluation datasets designed to measure not only whether a model retrieves or predicts the correct answer, but also **why** it succeeds or fails. They usually include diagnostic labels, structured relevance criteria, task decomposition, or rubric dimensions that expose distinct reasoning bottlenecks.

## Core idea
Traditional benchmarks often collapse performance into a single aggregate score. Reasoning-aware benchmarks instead ask:
- What kind of reasoning is required?
- Which subskill failed?
- Does performance differ by domain, topic, or reasoning type?
- Are some model modules helping while others hurt?
- Which kinds of failures are most common, and under what conditions?

This makes them especially useful for **diagnostic evaluation** and for guiding model improvement rather than leaderboard chasing.

## Key properties
A reasoning-aware benchmark often includes:
- **Structured inputs** that preserve task realism
- **Explicit relevance or correctness criteria** tied to reasoning
- **Diagnostic labels** such as domain family, reasoning type, or error category
- **Comparative analysis support** across models, modules, or settings
- **Failure-mode visibility** beyond average metrics
- **Multi-dimensional scoring** that separates accuracy, completeness, consistency, recency, robustness, and calibration

## Why it matters
Reasoning-aware benchmarks help reveal when strong aggregate performance hides weak generalization. They are valuable when tasks require more than surface matching, such as:
- skill transfer inference
- constraint checking
- ranking under ambiguous evidence
- domain-sensitive judgment
- multi-step matching or retrieval decisions
- synthesis from partially overlapping evidence
- sustained reasoning across long trajectories
- premise validation before action

This is closely related to [[concepts/retrieval-diagnostics]], [[concepts/diagnostic-evaluation]], and [[concepts/domain-shift]].

## How they differ from ordinary benchmarks
Ordinary benchmarks often ask, “Did the model get the right answer?” Reasoning-aware benchmarks also ask:
- Was the answer correct for the right reason?
- Did the model rely on retrieval, inference, or memorization?
- Did it remain stable across paraphrases, domains, or evidence sets?
- Did it fail due to missing facts, weak synthesis, poor calibration, long-horizon drift, or incorrect premises?

That extra structure makes them useful for understanding **system behavior**, not just final scores.

## Reliability in high-stakes settings
A newer extension of this idea is that benchmarks and evaluation protocols should also reflect how models behave under **operational pressure**. The paper [[summaries/systematic-investing-trading-and-market-analysis__0109__making-llms-reliable-when-it-matters-most-a-five-layer-architecture-for-high-sta]] argues that for high-stakes decisions, the key question is not only whether a model answers correctly, but whether it can sustain a trustworthy partnership state over time.

That work adds several evaluation-relevant ideas:
- **initial alignment is fragile** under pressure
- reliability depends on **ordered calibration**, not one-shot prompting
- performance can degrade through **architectural drift** and **context exhaustion**
- good systems need **partnership-state verification** and **performance degradation detection**
- evaluation should consider whether the system knows when to stop, reset, or dissolve a weak line of reasoning

This broadens the notion of a reasoning-aware benchmark from “does the model reason well?” to “does the model remain dependable when reasoning is costly, prolonged, or consequential?” That connects directly to [[concepts/risk-management]], [[concepts/decision-making-under-uncertainty]], [[concepts/human-ai-collaboration]], [[concepts/failure-modes]], and [[concepts/verification]].

## Reasoning-aware benchmarks for multi-agent systems
Reasoning-aware evaluation becomes even more important in **structured multi-agent systems**, where the question is not just whether any single model can solve the task, but how well distinct roles contribute to the final judgment.

The paper [[summaries/systematic-investing-trading-and-market-analysis__0113__partnermas-an-llm-hierarchical-multi-agent-framework-for-business-partner-select]] introduces **PartnerMAS**, a hierarchical multi-agent framework for business partner selection on high-dimensional features. Instead of relying on a single agent or an unstructured debate, PartnerMAS separates reasoning into:
- a **Planner Agent** that designs the evaluation strategy
- **Specialized Agents** that assess different feature subsets
- a **Supervisor Agent** that aggregates the outputs

To evaluate this setup, the authors build a curated benchmark of **venture capital co-investments** with diverse firm attributes and ground-truth syndicates. Across 140 cases, the hierarchical system outperforms single-agent and debate-based baselines by **10–15% higher match rates**.

This is important for reasoning-aware benchmarking because it shows that evaluation can diagnose:
- whether a planner responds to domain-informed prompts,
- whether specialists provide complementary feature coverage,
- whether supervision improves aggregation quality.

In other words, the benchmark does not just score the final match; it helps reveal **which reasoning layer contributes what**. That makes it a strong example of [[concepts/hierarchical-reasoning]], [[concepts/multi-agent-systems]], and [[concepts/high-dimensional-decision-making]].

## Reasoning-aware benchmarks for long-horizon agents
UltraHorizon expands the concept from static diagnostic tasks to **ultra long-horizon agent evaluation**. The paper [[summaries/systematic-investing-trading-and-market-analysis__0123__ultrahorizon-benchmarking-agent-capabilities-in-ultra-long-horizon-scenarios]] proposes a benchmark for environments where agents must iteratively uncover hidden rules through sustained reasoning, planning, memory management, and tool use.

UltraHorizon matters for this concept because it shows that reasoning-aware evaluation is not only about answering a question correctly, but about **maintaining reasoning quality over time**. The benchmark stresses:
- long-term planning
- memory retention and state management
- tool coordination
- interaction with partially observable environments
- resistance to context drift and premature commitment

The scale of these tasks is extreme: trajectories can exceed **200k tokens** and **400+ tool calls** in the heaviest setting, while standard configurations still exceed **35k tokens** and **60+ tool calls** on average. The authors report that LLM agents underperform humans, and that simple scaling does not eliminate the gap.

UltraHorizon also identifies two root causes of failure:
- **in-context locking**, where agents become stuck on an early hypothesis or trajectory
- **functional fundamental capability gaps**, where the model lacks the underlying skill to recover, plan, or adapt

This extends reasoning-aware benchmarking in two important ways. First, it adds a **temporal dimension**: a model must reason well not just once, but continuously. Second, it reveals that some failures are not just wrong answers but **trajectory-level breakdowns**, which are particularly relevant for [[concepts/agentic-research-workflows]], [[concepts/decision-making-under-uncertainty]], and [[concepts/risk-management]].

## Reasoning-aware benchmarks for premise validation in code generation
A related but distinct evaluation challenge appears in code generation, where a model may receive a prompt built on a **faulty premise**. The paper [[summaries/systematic-investing-trading-and-market-analysis__0138__refining-critical-thinking-in-llm-code-generation-a-faulty-premise-based-evaluat]] proposes **Faulty Premises Bench (FPBench)**, an evaluation framework specifically designed to test whether LLMs can detect and resist bad assumptions before generating code.

FPBench is notable because it turns premise checking into a benchmarkable reasoning skill. The authors construct three categories of faulty premises and evaluate 15 representative LLMs with multi-dimensional metrics. Their findings suggest that:
- many models rely heavily on explicit prompting to notice errors
- self-scrutiny remains weak when the user premise is wrong
- simply increasing response length can hit a **diminishing returns** wall
- different faulty-premise categories activate different defect patterns

This makes FPBench a strong example of reasoning-aware evaluation beyond retrieval or ranking. It isolates whether a model can:
- detect invalid assumptions,
- challenge user framing,
- and avoid confidently coding from a broken premise.

For this concept, FPBench adds an important layer: reasoning-aware benchmarks should test not just whether a model can reason over given evidence, but whether it can **question the evidence setup itself**. That connects directly to [[concepts/self-scrutiny]], [[concepts/hallucination-risk]], [[concepts/reasoning-models]], and [[concepts/verification]].

## Example from the source document
The paper [[summaries/pjb-retrieval-benchmark-1b394c96]] introduces **PJB**, a reasoning-aware benchmark for person-job retrieval. PJB uses:
- full job descriptions as queries
- full resumes as documents
- relevance defined by job-competency judgment
- labels for **domain family** and **reasoning type**

Its results show that:
- performance varies more across industry domains than across some module upgrades
- reranking improves retrieval reliably
- query understanding can degrade performance when combined with reranking

This demonstrates the central value of a reasoning-aware benchmark: it exposes **where systems differ and why**, not just who scores highest.

## Example from financial analysis evaluation
The paper [[summaries/superinvesting-ai-benchmark-67b35c1e]] extends this idea into investment research with the **AI Financial Intelligence Benchmark (AFIB)**. AFIB evaluates five systems across five dimensions:
- factual accuracy
- analytical completeness
- data recency
- model consistency
- failure patterns

Its results show that financial LLM performance is inherently multi-dimensional. For example:
- **SuperInvesting** scores highest overall on factual accuracy and completeness, with the lowest hallucination rate
- **Perplexity** performs strongly on recency because of live information access, but is weaker on synthesis and consistency

This is a strong illustration of reasoning-aware evaluation because the benchmark distinguishes between **retrieval freshness**, **analytical depth**, and **robustness**. In other words, a model can be good at finding current facts without being good at integrating them into a reliable investment thesis.

## Relationship to related evaluation styles
Reasoning-aware benchmarks overlap with several adjacent ideas:
- **[[concepts/retrieval-benchmarks]]** when retrieval quality is part of the task
- **[[concepts/retrieval-diagnostics]]** when the benchmark identifies retrieval-specific failure modes
- **[[concepts/diagnostic-evaluation]]** when the goal is to explain performance rather than summarize it
- **[[concepts/ranking-systems]]** when the task requires ordering candidates under uncertainty
- **[[concepts/domain-shift]]** when performance is measured across heterogeneous domains
- **[[concepts/similarity-vs-reasoning]]** when the benchmark separates pattern matching from inference
- **[[concepts/risk-management]]** when benchmark design must capture the cost of wrong answers
- **[[concepts/failure-modes]]** when evaluation focuses on how systems break rather than only how they score
- **[[concepts/hierarchical-reasoning]]** when reasoning is decomposed across planner, specialist, and supervisor layers
- **[[concepts/multi-agent-systems]]** when evaluation must attribute performance to collaboration structure rather than a single model
- **[[concepts/long-horizon-agent-evaluation]]** when performance depends on sustained reasoning over many steps
- **[[concepts/agentic-research-workflows]]** when the benchmark reflects extended tool-driven investigation
- **[[concepts/self-scrutiny]]** when the benchmark measures whether the model can challenge faulty assumptions
- **[[concepts/hallucination-risk]]** when incorrect premises increase the chance of fabricated output
- **[[concepts/verification]]** when the benchmark evaluates premise checking or error detection

## Practical use
Reasoning-aware benchmarks are most useful when building or comparing systems for:
- research assistants
- retrieval-augmented generation
- enterprise decision support
- financial analysis tools
- matching, ranking, or triage systems
- high-dimensional selection tasks
- long-horizon agents
- code generation under uncertain or faulty premises
- any workflow where factuality alone is not enough
- any workflow where trust must persist under pressure, not just at first answer

They help answer not only “Which model is best?” but also “Best at what, under which conditions, and with what failure profile?”

## Takeaway
Reasoning-aware benchmarks make evaluation more informative by decomposing performance into subskills, failure modes, domain-sensitive behavior, and trajectory-level robustness. Newer work suggests they should also evaluate whether a system can sustain reliable collaboration over time, detect degradation, and use structured multi-agent roles effectively. UltraHorizon adds an important extension: reasoning quality must sometimes be measured across extremely long, tool-heavy trajectories where agents can lock onto bad hypotheses, lose state, or fail to adapt. FPBench further shows that reasoning-aware evaluation should include **premise scrutiny**: in code generation, a model must be able to notice when the question itself is built on a false assumption. Together, these benchmarks are especially valuable in complex tasks like person-job retrieval, financial analysis, venture syndicate selection, code generation, and other decision settings where the difference between knowing facts and producing sound judgment is the whole point.

See also: [[summaries/systematic-investing-trading-and-market-analysis__0106__poeta-v2-toward-more-robust-evaluation-of-large-language-models-in-portuguese]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0121__the-measurement-imbalance-in-agentic-ai-evaluation-undermines-industry-productiv]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0133__don-t-think-twice-over-reasoning-impairs-confidence-calibration]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0167__mathematical-language-models-a-survey]]