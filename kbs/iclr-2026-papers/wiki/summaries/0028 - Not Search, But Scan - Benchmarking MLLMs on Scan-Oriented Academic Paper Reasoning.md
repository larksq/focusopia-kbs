---
doc_type: short
full_text: sources/0028 - Not Search, But Scan - Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning.md
---

# Not Search, But Scan: Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning

## Overview
This paper introduces **ScholScan**, a benchmark for **scan-oriented academic paper reasoning**. Unlike search-oriented tasks that start from a known target and retrieve relevant evidence, ScholScan asks models to **read, scan, and cross-check entire papers** the way human researchers do when looking for consistency issues and hidden errors.

## Source
- **Paper title:** Not Search, But Scan: Benchmarking MLLMs on Scan-Oriented Academic Paper Reasoning
- **OpenReview:** https://openreview.net/forum?id=GDA1yB6yDP
- **PDF:** https://openreview.net/pdf/d87d9d7464d60cba26df7c0f9f656f39c7b8ef42.pdf
- **Venue:** ICLR 2026 Poster
- **Primary area:** datasets and benchmarks

## What ScholScan Contains
ScholScan is a large benchmark built from:
- **1,800 questions**
- **715 papers**
- **13 natural-science domains**
- **9 error categories**

It also includes:
- detailed **evidence localization** annotations
- **reasoning traces**
- a **unified evaluation protocol**

## Core Idea
The benchmark is designed around a different reasoning setting than typical retrieval-based paper QA:

- **Search-oriented reasoning**: the model is given or retrieves a target and then answers from focused evidence.
- **Scan-oriented reasoning**: the model must inspect the broader paper, connect dispersed clues, and verify consistency across sections.

This makes ScholScan a test of [[concepts/academic-paper-reasoning]], [[concepts/multimodal-large-language-models]], and [[concepts/evidence-localization]] under realistic research-like conditions.

## Main Findings
The paper reports several important results:

- **Current MLLMs struggle on scan-oriented tasks.**
- **Retrieval-augmented generation (RAG)** does **not** produce meaningful gains in this setting.
- Performance gaps appear across the benchmark’s error categories, suggesting **systematic weaknesses** rather than isolated failures.

These results imply that improving retrieval alone is not enough for researcher-style paper understanding.

## Interpretation
ScholScan highlights a gap between what many models can do today and what real research workflows require:

- finding a specific fact is easier than **building a paper-level evidence view**
- robust reasoning requires **cross-checking**, not just retrieval
- academic document understanding needs better support for **global consistency checking** and **verification**

In that sense, the benchmark is positioned as a representative testbed for [[concepts/scan-oriented-reasoning]] and broader [[concepts/benchmarking]] of document intelligence systems.

## Why It Matters
This work is useful because it:
- defines a more realistic evaluation setting for scholarly AI assistants
- exposes limitations of current MLLMs beyond simple retrieval
- provides structured annotations that support future analysis and model development
- suggests that future progress will require stronger document-wide reasoning, not only better search

## Keywords
Multimodal Large Language Models; Academic Paper Reasoning; Scan-Oriented Reasoning; ScholScan; RAG; benchmark; evidence localization; reasoning traces

## Related Concepts
- [[concepts/dataset-benchmarking]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/multi-modal-learning]]
- [[concepts/long-context-retrieval]]
- [[concepts/vision-benchmarking]]
- [[concepts/interpretability]]
