---
sources: [summaries/0037 - StreamingThinker - Large Language Models Can Think While Reading.md, summaries/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning.md]
brief: Reasoning by inspecting an entire document for consistency and evidence.
---

# Scan-Oriented Reasoning

## Definition
Scan-oriented reasoning is a document understanding paradigm where a model inspects an entire source, cross-checks dispersed evidence, and detects consistency issues without relying on a pre-specified retrieval target.

In this setting, the goal is not simply to answer a query by searching for a matching passage. Instead, the model must **scan broadly**, assemble a paper-level or document-level view, and verify claims across multiple sections, figures, tables, and references.

## How It Differs from Search-Oriented Reasoning
Scan-oriented reasoning contrasts with [[concepts/search-oriented-reasoning]] in a few important ways:

- **Search-oriented** tasks begin with a known target or keyword-like signal.
- **Scan-oriented** tasks require open-ended inspection of the full document.
- **Search-oriented** reasoning often succeeds with localized retrieval.
- **Scan-oriented** reasoning demands global consistency checking and broader context integration.

This difference matters because a model may retrieve relevant text well yet still fail to notice contradictions, missing support, or subtle errors elsewhere in the document.

## Why It Matters
Scan-oriented reasoning is closer to how human researchers read academic papers when they:

- verify whether claims are supported by the evidence
- compare statements across sections
- detect contradictions between abstract, methods, results, and appendix
- look for hidden inconsistencies in tables, figures, or captions

It is therefore especially relevant to [[concepts/academic-paper-reasoning]], [[concepts/evidence-localization]], and [[concepts/multimodal-large-language-models]].

## Connection to ScholScan
The paper [[summaries/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning]] introduces **ScholScan**, a benchmark built specifically to evaluate scan-oriented academic paper reasoning.

Key aspects from that source include:

- **1,800 questions** drawn from **715 papers**
- coverage across **13 natural-science domains**
- **9 error categories**
- annotations for **evidence localization** and **reasoning traces**
- a unified evaluation protocol for assessing model behavior

The benchmark is designed to test whether models can build a **paper-level evidence view** rather than simply retrieve isolated snippets.

## Relationship to RAG and MLLMs
A major takeaway from the source paper is that **retrieval-augmented generation (RAG)** does not substantially improve performance on scan-oriented tasks.

That suggests scan-oriented reasoning is not solved by retrieval alone. Instead, it likely requires improvements in:

- long-document attention and organization
- cross-section consistency checking
- evidence aggregation across the whole document
- reasoning over incomplete, distributed, or conflicting signals

This makes scan-oriented reasoning a useful lens for evaluating the limits of current [[concepts/multimodal-large-language-models]].

## Practical Implications
If a system is meant to support research workflows, it should not only search well but also scan well. That means it should be able to:

- inspect full documents
- identify inconsistencies
- trace claims to supporting evidence
- reconcile information across multiple modalities and sections

In practice, scan-oriented reasoning is a stronger test of research assistant quality than question answering over narrow snippets.

## Related Concepts
- [[concepts/academic-paper-reasoning]]
- [[concepts/evidence-localization]]
- [[concepts/multimodal-large-language-models]]
- [[concepts/search-oriented-reasoning]]
- [[concepts/benchmarking]]

See also: [[summaries/0037 - StreamingThinker - Large Language Models Can Think While Reading]]