---
doc_type: short
full_text: sources/0041 - Why We Need New Benchmarks for Local Intrinsic Dimension Estimation.md
---

# Why We Need New Benchmarks for Local Intrinsic Dimension Estimation

## Overview
This paper argues that the [[concepts/local-intrinsic-dimension-estimation|local intrinsic dimension (LID) estimation]] field needs better benchmarks to evaluate methods fairly and reveal real failure modes. The authors show that current evaluations are often misleading because they rely either on overly simple synthetic manifolds with known dimension or on real datasets whose true LID is unknown.

## Source and metadata
- **Paper title:** Why We Need New Benchmarks for Local Intrinsic Dimension Estimation
- **Venue:** ICLR 2026 Poster
- **OpenReview:** https://openreview.net/forum?id=ZEf03Uunvk
- **PDF:** https://openreview.net/pdf/88bbda820d2f79b397171d3dca3bb65cc8637253.pdf
- **Code/data:** https://github.com/DominikFilipiak/LID-Benchmarks
- **Authors:** Piotr Tempczyk, Dominik Filipiak, Łukasz Garncarek, Ksawery Smoczyński, Adam Kurpisz

## Main contribution
The paper introduces a **principled benchmarking framework** for LID estimation that tests methods in three complementary ways:

1. **Same manifold, multiple representations**  
   The authors map a single manifold into different domains while preserving its structure. This enables direct cross-architecture comparisons and tests whether methods agree when the underlying geometry is unchanged.

2. **Harder variants of popular datasets**  
   They construct challenging dataset variants that target specific manifold properties, making it harder for methods to rely on superficial cues.

3. **Controlled transformations with known LID shifts**  
   They apply transformations whose effect on LID is known, allowing stress tests even when the absolute LID of the original data is unknown.

## Findings
The benchmark suite reveals several important conclusions:

- Performance on simple synthetic manifolds does **not transfer reliably across domains**.
- Methods that look strong on standard benchmarks can fail under targeted stressors.
- State-of-the-art LID estimators exhibit clear failure modes when representations, dataset difficulty, or manifold structure change.
- Architectural inductive biases can lead to **inconsistent LID estimates for the same underlying manifold**.

## Why it matters
This work highlights a gap in the evaluation culture around [[concepts/benchmark-design|benchmark design]] for geometric representation learning. It suggests that progress in LID estimation cannot be judged fairly without tests that separate:

- algorithm quality from dataset simplicity,
- domain dependence from true geometric recovery, and
- apparent accuracy from robustness under controlled perturbations.

## Key concepts
- [[concepts/local-intrinsic-dimension-estimation|Local intrinsic dimension estimation]]
- [[concepts/benchmark-design|Benchmark design]]
- [[concepts/manifold-representation|Manifold representations]]
- [[concepts/robustness|Robustness under distribution or domain shifts]]
- [[concepts/synthetic-vs-real-data|Synthetic vs. real data evaluation]]

## Takeaway
The paper's core message is that the LID community needs **harder, more principled benchmarks** to measure whether estimators truly recover local geometry rather than exploiting dataset-specific shortcuts.

## Related Concepts
- [[concepts/local-intrinsic-dimension-estimation]]
- [[concepts/benchmark-stress-testing]]
- [[concepts/dataset-benchmarking]]
- [[concepts/vision-benchmarking]]
- [[concepts/data-provenance]]
- [[concepts/transfer-learning]]
- [[concepts/uncertainty-quantification]]
