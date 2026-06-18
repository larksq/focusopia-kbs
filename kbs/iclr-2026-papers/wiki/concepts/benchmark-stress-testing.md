---
sources: [summaries/0041 - Why We Need New Benchmarks for Local Intrinsic Dimension Estimation.md]
brief: Stress testing benchmarks expose hidden model failure modes under controlled shifts.
---

# Benchmark Stress Testing

## Overview
**Benchmark stress testing** is the practice of evaluating methods under deliberately harder conditions that expose hidden weaknesses, rather than only measuring performance on standard or easy test sets. The goal is to find out whether a method is genuinely robust, or whether it only performs well under narrow benchmark conditions.

This concept is central to [[summaries/0041 - Why We Need New Benchmarks for Local Intrinsic Dimension Estimation]], which argues that evaluation for [[concepts/local-intrinsic-dimension-estimation|local intrinsic dimension estimation]] is currently too weak to reveal true performance differences.

## Why it matters
Traditional benchmarks can be misleading when they are:
- too simple,
- too domain-specific,
- based on unknown ground truth,
- or easy to overfit through inductive bias.

Stress testing addresses this by creating conditions where methods must generalize across:
- different domain representations of the same underlying structure,
- harder dataset variants,
- and controlled transformations with known effects.

This makes benchmark results more diagnostic and helps separate real geometric understanding from incidental success.

## How the source paper uses stress testing
The paper proposes a benchmarking framework that stress tests LID estimators in three ways:

1. **Same manifold, different representations**  
   The same manifold is mapped into multiple domains while preserving structure. This checks whether estimators remain consistent when the underlying geometry is unchanged.

2. **Harder dataset variants**  
   Popular datasets are modified to emphasize difficult manifold properties. This tests whether a method depends on easy shortcuts.

3. **Controlled LID shifts**  
   Transformations with known effects on local intrinsic dimension are applied, allowing evaluation even when the original absolute LID is unknown.

## Key insight
A method that performs well on standard data may still fail when the evaluation is made more demanding. Stress testing reveals:
- sensitivity to representation changes,
- brittleness to dataset difficulty,
- and mismatches between apparent benchmark success and actual robustness.

In the source paper, this approach shows that current state-of-the-art methods can fail under targeted stressors, especially when the benchmark setup changes in ways that preserve the underlying manifold but alter the observed data.

## Related concepts
- [[concepts/local-intrinsic-dimension-estimation|Local intrinsic dimension estimation]]
- [[concepts/benchmark-design|Benchmark design]]
- [[concepts/robustness|Robustness]]
- [[concepts/synthetic-vs-real-data|Synthetic vs. real data evaluation]]
- [[concepts/manifold-representation|Manifold representation]]

## Takeaway
Benchmark stress testing is a way to make evaluation more honest: instead of asking only whether a method works on easy or familiar data, it asks whether the method still works when the benchmark is made intentionally harder and more revealing.