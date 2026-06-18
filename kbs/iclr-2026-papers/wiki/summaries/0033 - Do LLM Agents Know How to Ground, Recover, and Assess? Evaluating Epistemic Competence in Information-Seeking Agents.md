---
doc_type: short
full_text: sources/0033 - Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents.md
---

# Do LLM Agents Know How to Ground, Recover, and Assess? Evaluating Epistemic Competence in Information-Seeking Agents

## Overview
This paper introduces **SeekBench**, a process-level evaluation framework for LLM search agents that goes beyond final answer accuracy to measure **epistemic competence**: how well agents use external evidence while searching, reasoning, and deciding when they know enough.

It appears as an **ICLR 2026 Poster** and focuses on **datasets and benchmarks** for information-seeking agents.

## Source links
- [OpenReview](https://openreview.net/forum?id=r0L9GwlnzP)
- [PDF](https://openreview.net/pdf/fb7cbf60614e44ed5b14ce027f200c418de785a7.pdf)
- Code: https://github.com/SHAO-Jiaqi757/SeekBench

## Main contribution
The central contribution is a benchmark and annotation framework that measures whether search agents can:

1. **Ground** their reasoning in observed evidence
2. **Recover** from unhelpful search results by reformulating queries
3. **Assess** whether the evidence is sufficient to answer a question

These dimensions are presented as a more informative way to evaluate information-seeking agents than answer-only metrics.

## SeekBench framework
SeekBench operationalizes epistemic competence through an annotation schema and corresponding metrics.

### Annotation dataset
- The authors build and validate the schema using **190 expert-annotated traces**.
- These traces include **more than 1,800 steps**.
- The dataset supports analysis at the level of intermediate reasoning and search behavior, not just final outcomes.

### LLM-as-judge scaling
To evaluate larger numbers of traces, the paper introduces an **LLM-as-judge pipeline**.
This allows the process-level rubric to be applied at scale while preserving the structure of the expert annotations.

## Core dimensions of epistemic competence

### Groundedness
Groundedness measures whether an agent's reasoning steps are supported by evidence actually observed during search.
This relates to [[evidence-grounded reasoning]] and whether the model stays aligned with retrieved information rather than hallucinating unsupported claims.

### Recovery
Recovery measures whether an agent can adapt after poor search outcomes.
This includes reformulating queries, changing search strategy, and continuing productively when the initial evidence is low quality or insufficient.
It is closely related to [[search adaptation]] and robust agentic behavior.

### Calibration
Calibration measures whether an agent can judge when the current evidence is enough to answer a question.
This is a form of [[uncertainty calibration]] and helps distinguish confident but premature answers from well-supported conclusions.

## Findings
When applied to state-of-the-art search agents tuned on **Qwen2.5-7B**, the framework reveals important gaps that traditional accuracy metrics miss.

### Key observations
- Agents may produce the right final answer while still showing weak grounding or poor recovery behavior.
- Answer-only evaluation can hide failures in how agents search and reason.
- Some agents show specialized strengths, including **Search-R1's synthesis abilities**.

### Interpretation
The results suggest that search-agent competence is multidimensional.
A strong final answer does not necessarily imply strong epistemic behavior during the search process.
This makes process-level evaluation important for developing more trustworthy agents.

## Why it matters
This work is useful for understanding and improving LLM agents that rely on web search or external tools.
It provides a benchmark for studying:
- [[tool-using agents]]
- [[process-level evaluation]]
- [[trustworthy AI]]
- [[retrieval-augmented reasoning]]

By separating grounding, recovery, and calibration, the paper offers more actionable diagnostics for model training and evaluation.

## Takeaway
SeekBench reframes information-seeking agent evaluation around how well the agent reasons with evidence, responds to failure, and knows when to answer, offering a finer-grained view of [[epistemic competence]] in LLM agents.

## Related Concepts
- [[concepts/dataset-benchmarking]]
- [[concepts/multi-step-retrieval]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/uncertainty-quantification]]
- [[concepts/evidence-localization]]
- [[concepts/adaptive-compute]]
- [[concepts/honesty-finetuning]]
- [[concepts/interpretability]]
- [[concepts/proactive-agents]]
- [[concepts/prompt-chaining]]
