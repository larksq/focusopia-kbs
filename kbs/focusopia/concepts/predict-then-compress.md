---
sources: [summaries/spectral-compression-degradation-4887d60f.md]
brief: Use cheap signals to estimate compression loss before running full evaluation.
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

# Predict-Then-Compress

**Predict-then-compress** is a workflow for model compression in which you estimate the likely accuracy loss from a candidate compression setup **before** spending the compute to fully apply and evaluate it.

Instead of compressing many variants and benchmarking each one, the idea is to compute inexpensive proxy features from the original weights, predict degradation, and only proceed with the most promising configurations.

## Why it matters

Low-rank compression can make large language models cheaper to run, but the search space of methods, ratios, and layer choices can be large. Full evaluation is expensive, especially when many candidate settings are under consideration. Predict-then-compress reduces wasted compute by turning compression into a screening problem.

## How the concept appears in the source document

The source summary [[summaries/spectral-compression-degradation-4887d60f]] shows a concrete example of this workflow in LLM compression research.

That paper argues that degradation from low-rank compression can be predicted using spectral statistics of the weight matrices, especially:

- **stable rank**
- **information density** in bits per parameter
- the interaction term **γ · \barρ_s**, where γ is compression ratio and \barρ_s is stable rank

The proposed predictor achieved strong leave-one-out cross-validation correlations for both attention and MLP layers, suggesting that a simple pre-compression signal can be useful for ranking candidate compression settings.

## Core pattern

A typical predict-then-compress pipeline looks like this:

1. Extract lightweight structural statistics from model weights.
2. Use those statistics to estimate compression-induced degradation.
3. Rank or filter candidate compression configurations.
4. Spend full compression/evaluation compute only on desirable candidates.

## Benefits

- Saves compute during compression exploration
- Helps avoid low-value evaluations
- Supports faster iteration over compression ratios and methods
- Makes large-scale compression search more practical

## Related ideas

- [[concepts/low-rank-compression]]
- [[concepts/stable-rank]]
- [[concepts/spectral-statistics]]
- [[concepts/model-compression-degradation]]
- [[concepts/llm-optimization]]

## Distinction from similar workflows

Predict-then-compress is not the same as compress-then-test. In compress-then-test, you perform the expensive operation first and measure the result afterward. In predict-then-compress, the prediction step acts as a gatekeeper, helping decide whether the compression attempt is worth the cost.

## Takeaway

Predict-then-compress is a compute-saving decision framework: use cheap pre-compression signals to estimate loss, then allocate expensive evaluation only where the predicted tradeoff looks favorable.