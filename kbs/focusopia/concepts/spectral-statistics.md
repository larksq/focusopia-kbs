---
sources: [summaries/spectral-compression-degradation-4887d60f.md]
brief: Spectral statistics summarize matrix structure via eigen/singular-value properties.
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

# Spectral Statistics

Spectral statistics are numerical summaries of a matrix’s singular-value or eigenvalue structure. They capture how much energy, rank structure, and concentration are present in the weights or activations of a model, making them useful for understanding compression, redundancy, and sensitivity.

## What They Describe

In practice, spectral statistics often include measures such as:

- singular-value decay
- effective rank
- [[concepts/stable-rank]]
- information density
- spectral energy concentration

These summaries reduce a high-dimensional matrix into a small set of interpretable quantities that describe how structured or compressible it is.

## Why They Matter

Spectral statistics are especially useful when a system needs to estimate behavior from parameters alone, without running expensive downstream tests. They can help answer questions like:

- How compressible is this layer?
- How much information is retained after low-rank approximation?
- Which matrices are likely to degrade under compression?
- Where should compute be spent first?

This makes them important in [[concepts/low-rank-compression]], model analysis, and [[concepts/predict-then-compress]] workflows.

## Connection to the Source Document

The summary page [[summaries/spectral-compression-degradation-4887d60f]] describes a paper that uses spectral statistics to predict the accuracy degradation caused by LLM compression.

The paper’s key point is that spectral properties of the weights can predict compression loss before actually compressing and evaluating the model. In particular, the study finds that:

- stable rank is highly informative
- information density also matters
- the interaction term **γ · \barρ_s** is a strong predictor of degradation

This is a concrete example of spectral statistics being used as a cheap proxy for expensive model evaluation.

## Intuition

A matrix with a sharply decaying spectrum is often easier to approximate with low rank, because most of its energy lies in a small number of dominant directions. By contrast, a flatter spectrum suggests that information is spread across many components, making compression more likely to remove useful structure.

In LLMs, this means spectral statistics can help estimate whether attention or MLP layers will tolerate compression well.

## Related Concepts

- [[concepts/low-rank-compression]]
- [[concepts/model-compression-degradation]]
- [[concepts/stable-rank]]
- [[concepts/llm-optimization]]
- [[concepts/predict-then-compress]]
- [[concepts/svd-truncation-bounds]]

## Example Use

A practitioner can compute spectral statistics directly from model weights, rank candidate compression settings, and only run full evaluation on the most promising ones. This reduces wasted compute and helps guide compression decisions with simple structural signals.

## In One Line

Spectral statistics are compact matrix summaries that reveal structure, compressibility, and likely performance sensitivity.