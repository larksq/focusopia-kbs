---
sources: [summaries/vladrivebench-cot-action.md, summaries/view-level-evidence-id.md]
brief: Identifying the specific evidence a model used to reach an answer.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2054
focusopia_cluster_tags:
  - focusopia/cluster/evidence-source-identification-2054
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/evidence-source-identification-2054
---

# Evidence Source Identification

## Definition
Evidence source identification is the task of determining **which input source, view, passage, or modality actually supported a model's answer**. It goes beyond answer correctness by asking whether the model grounded its response in the right evidence.

## Why It Matters
A model can give a plausible or even correct answer while relying on the wrong evidence. This is especially important in [[concepts/visual-grounding]] and [[concepts/multimodal-reasoning]], where the model may mix signals from multiple inputs or choose an irrelevant source that happens to lead to the right output.

In safety-critical settings such as [[concepts/autonomous-driving-ai]], evidence source identification is important because incorrect grounding can hide serious reasoning failures.

## Core Idea
Traditional evaluation often checks only the final answer. Evidence source identification adds a second question:

1. **Was the answer correct?**
2. **Did the model use the correct source of evidence?**

This distinction matters because answer-only evaluation can miss grounding errors.

## Example from the Source Document
The paper summarized in [[summaries/view-level-evidence-id]] studies this problem in multi-view driving scenes. It introduces a benchmark where a model must:

- inspect six synchronized camera views,
- identify the **supporting camera view**, and
- answer the question using that view.

This setup makes evidence attribution explicit and exposes failures that would be invisible under answer-only scoring.

## Typical Evaluation Settings
Evidence source identification can be evaluated in several ways:

- **Source selection only** — choose the evidence view, passage, or modality
- **Oracle answer generation** — answer given the gold evidence source
- **Joint prediction** — select evidence and answer in one pass

The source document uses this general structure to separate view selection from answer quality.

## Common Failure Modes
Evidence source identification helps reveal issues such as:

- **spurious grounding** — the model uses irrelevant but correlated evidence
- **view confusion** — the model selects the wrong camera or source
- **plausible hallucination** — the answer sounds right but lacks proper support
- **answer-evidence mismatch** — the output is correct, but for the wrong reason

## Related Concepts
- [[concepts/grounding]]
- [[concepts/visual-grounding]]
- [[concepts/multimodal-reasoning]]
- [[concepts/autonomous-driving-ai]]
- [[summaries/view-level-evidence-id]]

## Takeaway
Evidence source identification is a diagnostic evaluation concept that checks not just **what** a model answered, but **where that answer came from**.

See also: [[summaries/vladrivebench-cot-action]]