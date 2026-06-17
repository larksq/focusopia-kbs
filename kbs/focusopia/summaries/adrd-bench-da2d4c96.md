---
source_original_title: "ADRD-Bench: A Preliminary LLM Benchmark for Alzheimer's Disease and Related Dementias"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "adrd-bench-da2d4c96"
source_nickname: "ADRD Bench"
doc_type: short
full_text: sources/adrd-bench-da2d4c96.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2244
focusopia_cluster_tags:
  - focusopia/cluster/gamification-2244
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verification-1618
  - focusopia/cluster/gamification-1947
  - focusopia/cluster/active-learning-1982
  - focusopia/cluster/gamification-2218
  - focusopia/cluster/gamification-2244
---

# ADRD Bench

## Overview
ADRD-Bench is a new benchmark for evaluating large language models on Alzheimer’s Disease and Related Dementias (ADRD). It addresses a gap in existing medical evaluation suites by adding both broad clinical knowledge coverage and more realistic caregiving context.

## What the benchmark contains
ADRD-Bench has two parts:

1. **ADRD Unified QA**
   - A synthesis of **1,352 questions** consolidated from **seven established medical benchmarks**.
   - Designed to provide a unified assessment of ADRD-related clinical knowledge.

2. **ADRD Caregiving QA**
   - A novel set of **149 questions** derived from the **Aging Brain Care (ABC) program**.
   - Built to better reflect practical, evidence-based caregiving scenarios.
   - Designed with guidance from a program with national expertise in comprehensive ADRD care.

## Main findings
The authors evaluated **33 state-of-the-art LLMs** on ADRD-Bench and found:

- **Open-weight general models**: accuracy ranged from **0.63 to 0.93**
  - mean: **0.78**
  - std: **0.09**
- **Open-weight medical models**: accuracy ranged from **0.48 to 0.93**
  - mean: **0.82**
  - std: **0.13**
- **Closed-source general models**: accuracy ranged from **0.83 to 0.91**
  - mean: **0.89**
  - std: **0.03**

## Interpretation
Although top models achieved strong scores, the paper reports that performance was not always stable. Case studies suggest that inconsistent reasoning quality limits reliability, even when average accuracy is high. This points to a need for more domain-specific improvement in LLMs for ADRD use cases.

## Why it matters
This work contributes a healthcare benchmark that emphasizes both:

- **medical knowledge evaluation**, and
- **practical caregiving context**

It is especially relevant to discussions of [[concepts/symbolic-reasoning]], [[concepts/program-synthesis]], and [[concepts/llm-benchmarks]] because it shows how benchmark design can surface reasoning weaknesses beyond simple accuracy.

## Dataset access
The full dataset is available at:
- https://github.com/IIRL-ND/ADRD-Bench

## Key concepts
- Alzheimer’s Disease and Related Dementias (ADRD)
- LLM evaluation benchmarks
- Medical QA benchmarks
- Caregiving context
- Reasoning stability
- Domain-specific model reliability
- Evidence-based healthcare datasets

## Takeaway
ADRD-Bench expands medical LLM evaluation by combining clinical QA with realistic caregiving questions, revealing that high accuracy does not necessarily imply dependable reasoning.

## Related Concepts
- [[concepts/medical-llm-benchmarks]]
- [[concepts/caregiving-qa-evaluation]]
- [[concepts/verification-centric-evaluation]]
- [[concepts/llm-symbolic-hybrids]]
- [[concepts/automatically-verifiable-reasoning-tasks]]
- [[concepts/inference-time-planning]]
