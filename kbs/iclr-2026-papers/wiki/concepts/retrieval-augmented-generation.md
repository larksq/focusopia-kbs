---
sources: [summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG.md, summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents.md, summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering.md, summaries/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning.md, summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training.md]
brief: A framework that grounds generation in retrieved external evidence.
---

# Retrieval-Augmented Generation

Retrieval-Augmented Generation ([[concepts/retrieval-augmented-generation]]) is a pattern for improving large language model output by first retrieving relevant external information and then generating an answer conditioned on that evidence. It is widely used to reduce hallucinations, improve factual grounding, and lower inference cost compared with relying on the model’s parametric memory alone.

## Core idea

A typical RAG pipeline has two main stages:

1. **Retrieval** — search a corpus, index, or knowledge store for passages relevant to the user query.
2. **Generation** — feed the retrieved context into an LLM so it can answer using the selected evidence.

This architecture works especially well when the answer depends on up-to-date, domain-specific, or very large source collections that cannot be fully stored in the model’s context window.

## Why it matters

RAG helps systems:

- answer questions more faithfully,
- cite or ground responses in source material,
- scale to large document collections,
- reduce the need for expensive model fine-tuning,
- and support long-context workflows where not every token should be passed directly to the LLM.

In practice, RAG is often valued not just for retrieval accuracy, but for the extent to which it supports [[concepts/evidence-grounded reasoning]] and improves the trustworthiness of downstream generation.

## Where RAG works best

RAG is strongest when the task can be decomposed into:

- identifying a relevant target,
- retrieving a small set of supporting passages,
- and generating a response from those passages.

This makes it a natural fit for search-like workflows such as open-domain question answering, enterprise document lookup, and source-grounded assistants.

## Limitations

Standard RAG often performs only a single retrieval step. That can be insufficient for questions that require iterative evidence gathering, chain-like lookup, or reasoning across many documents. In such cases, retrieval may need to become multi-step rather than one-shot.

A second limitation is that retrieval quality does not automatically translate into broader reasoning quality. A model may retrieve useful passages yet still fail when it must synthesize evidence, compare distant sections, or verify consistency across an entire document.

Recent work on information-seeking agents adds another limitation: even when retrieval succeeds, the agent may still show weak **epistemic competence**. The paper [[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]] shows that answer-only metrics miss important process-level failures, including poor grounding, ineffective recovery from bad search results, and overconfident calibration. This broadens the RAG evaluation problem from "did the model answer correctly?" to "did the model search and reason well enough to justify the answer?"

## RAG versus scan-oriented reasoning

The paper [[summaries/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning]] adds an important nuance: some document tasks are not primarily search-oriented at all.

In its [[concepts/scan-oriented-reasoning|scan-oriented]] setting, the model must read and cross-check entire academic papers, building a paper-level evidence view rather than retrieving a known target. The benchmark shows that retrieval-augmented generation methods provide no significant improvement on these tasks, suggesting that RAG alone is not enough for researcher-style paper understanding.

This distinction is useful:

- **search-oriented tasks**: RAG is often a strong baseline;
- **scan-oriented tasks**: the bottleneck is global document understanding, not just retrieval.

## Multi-step retrieval in practice

The paper [[summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training]] highlights a key limitation of common RAG systems: single-step retrieval is often not enough for complex open-domain questions and long-context benchmarks. Q-RAG addresses this by training the embedder with reinforcement learning so the retrieval component itself can better support multi-step search.

This makes [[concepts/reinforcement-learning]] a useful tool for improving [[concepts/long-context-retrieval]] inside a RAG pipeline.

The newer paper [[summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering]] extends that idea in a different direction. Rather than using RL to increase retrieval depth, FrugalRAG uses RL to **reduce** unnecessary retrieval steps in multi-hop QA. It first trains a small language model with supervised finetuning on a broad full-exploration policy, then applies RL to adaptively prune search depth based on question difficulty.

That is an important refinement of RAG design:

- some tasks need more retrieval steps to gather evidence,
- while others benefit from learning when to stop early,
- and both behaviors can be learned with [[concepts/reinforcement-learning]].

FrugalRAG also shows that RAG can be optimized for the joint objective of **accuracy and frugality**, achieving strong efficiency–accuracy tradeoffs with relatively little training data.

## RAG as a control problem

Taken together, Q-RAG, FrugalRAG, MergePRAG, and SeekBench suggest that retrieval should be viewed less as a fixed preprocessing step and more as a controllable policy:

- decide **what** to retrieve,
- decide **how many** retrieval steps to take,
- decide **when** to stop,
- and decide whether the evidence is strong enough to justify an answer.

In this framing, retrieval becomes part of the model’s reasoning strategy rather than a static utility function. This is especially relevant for [[concepts/small-language-models]] working under limited compute budgets and for [[concepts/tool-using agents]] that must interact with external search systems.

The SeekBench framework from [[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]] makes this control perspective more concrete by evaluating three process-level competencies:

- **groundedness** — whether reasoning steps are supported by observed evidence,
- **recovery** — whether the agent can reformulate or adapt after poor search results,
- **calibration** — whether the agent can correctly judge whether evidence is sufficient.

These are useful subdimensions of [[concepts/epistemic competence]] for RAG-based agents.

## Parametric RAG and MergePRAG

A newer direction pushes RAG beyond in-context conditioning and into the model’s parameters. The paper [[summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG]] proposes **MergePRAG**, a multi-hop **parametric RAG** framework that translates retrieved passages into parameter updates rather than only supplying them as context tokens.

MergePRAG is important because it addresses a major weakness of earlier parametric RAG methods: most existing systems are limited to a single retrieval pass. For multi-hop problems, this is not enough. MergePRAG instead uses a **continual merging mechanism** that sequentially integrates retrieved passages as "passage experts".

Two design ideas distinguish the method:

- **Orthogonal merging** — it applies the Gram–Schmidt process to reduce conflict between passage experts and preserve distinct evidence signals.
- **Critical-layer parameterization** — it focuses parameter updates on the layers most useful for encoding in-context passages, improving efficiency.

This makes MergePRAG a bridge between classic RAG and parametric knowledge adaptation: instead of merely retrieving more context, it incrementally writes useful retrieval-derived knowledge into the model. The result is a stronger fit for multi-hop open-domain QA and reasoning-aware knowledge editing, where evidence must be accumulated across multiple steps.

From a conceptual perspective, MergePRAG expands RAG in two ways:

1. it treats retrieval as **iterative evidence accumulation** rather than a one-shot lookup;
2. it treats evidence as something that can be **merged into parameters** rather than only appended to context.

This suggests a broader family of retrieval systems in which retrieval, adaptation, and memory updates are more tightly integrated.

## Related concepts

- [[concepts/reinforcement-learning]]
- [[concepts/long-context-retrieval]]
- [[concepts/open-domain-question-answering]]
- [[concepts/embedding-models]]
- [[concepts/scan-oriented-reasoning]]
- [[concepts/small-language-models]]
- [[concepts/tool-using agents]]
- [[concepts/evidence-grounded reasoning]]
- [[concepts/epistemic competence]]
- [[concepts/search adaptation]]
- [[concepts/uncertainty calibration]]
- [[concepts/parametric-knowledge-adaptation]]
- [[concepts/multi-hop-reasoning]]
- [[concepts/orthogonal-parameter-merging]]
- [[summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training]]
- [[summaries/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning]]
- [[summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering]]
- [[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]]
- [[summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG]]

## In the context of Q-RAG

Q-RAG uses the RAG setting as the motivation for a more adaptive retrieval strategy. Instead of fine-tuning a small LLM to plan multiple retrieval actions, it trains the embedder with a value-based objective. This reframes RAG retrieval as a learnable policy problem and suggests a more resource-efficient path for complex retrieval tasks.

## In the context of FrugalRAG

FrugalRAG shows that adaptive retrieval is not only about expanding search depth. For multi-hop QA, the system can also learn to **reduce** retrieval when the question is easy enough to solve with fewer steps. The paper’s two-stage recipe—supervised full-exploration policy followed by RL-based pruning—demonstrates that RAG can be made both cheaper and more accurate by optimizing retrieval budget directly.

This is a useful complement to Q-RAG:

- Q-RAG emphasizes learning better multi-step retrieval behavior;
- FrugalRAG emphasizes learning better retrieval economy;
- both treat retrieval as something a model can optimize dynamically.

## In the context of MergePRAG

MergePRAG extends the RAG family from context-level evidence use to **parametric evidence integration**. Rather than using retrieved passages only at inference time, it transforms them into parameter updates and merges them across hops with reduced interference. This makes it especially relevant for multi-hop reasoning, where evidence arrives incrementally and must be reconciled across retrieval steps.

MergePRAG also suggests a third design axis beyond retrieval depth and retrieval budget:

- **where** the evidence is stored or applied.

Classic RAG stores evidence in the prompt, Q-RAG and FrugalRAG optimize retrieval policy, and MergePRAG pushes evidence into the model’s parameters through orthogonal merging.

## In the context of ScholScan

ScholScan is a counterexample to the assumption that better retrieval automatically solves document reasoning. Its results show that, for full-paper scholarly analysis, models need a stronger ability to scan, compare, and verify across the document as a whole.

That makes ScholScan a useful benchmark for understanding the boundary between:

- **retrieval-based assistance**, where RAG is helpful, and
- **document-wide reasoning**, where the system must go beyond retrieval and perform deeper [[concepts/evidence-localization]] and consistency checking.

## In the context of SeekBench

SeekBench extends the RAG conversation from "retrieve well" to "reason well with retrieved evidence." Its evaluation of groundedness, recovery, and calibration shows that a retrieval pipeline can still fail epistemically even when it appears to work at the answer level.

This matters for RAG system design because it implies that evaluation should include:

- evidence support for intermediate reasoning,
- the ability to revise search strategy after failure,
- and confidence judgments about whether more retrieval is needed.

For source-grounded assistants, this makes process-level evaluation as important as retrieval recall or final exact match.

## Summary

Retrieval-Augmented Generation combines search and generation so models can answer using external evidence. Its strengths are grounding, scalability, and efficiency. Its main weakness is that basic one-shot retrieval can fail on harder tasks, and newer benchmarks such as [[summaries/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning]] show that some problems require scan-oriented, document-wide reasoning rather than retrieval alone. Methods like [[summaries/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training]] extend the paradigm with multi-step retrieval and RL-trained embedders, while [[summaries/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering]] shows that RL can also make retrieval more frugal by learning when to stop early. [[summaries/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents]] further shows that retrieval pipelines should be judged by epistemic competence — groundedness, recovery, and calibration — not just answer correctness. [[summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG]] adds a parametric extension, showing that multi-hop retrieval can also be merged into model weights through orthogonal passage-expert updates.