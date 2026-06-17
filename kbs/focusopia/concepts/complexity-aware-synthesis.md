---
sources: [summaries/chartverse-synthesis-4c3d3d6e.md]
brief: A synthesis strategy that targets examples by estimated difficulty or diversity.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# Complexity-Aware Synthesis

**Complexity-aware synthesis** is a data-generation approach that intentionally controls the difficulty, variety, or structural richness of synthesized examples instead of producing samples uniformly at random. The goal is to create training data that better matches the reasoning demands of the target task.

## Core idea

Rather than generating many easy or repetitive examples, complexity-aware synthesis uses a scoring signal to guide generation toward samples that are more diverse, more challenging, or more informative for learning. This can improve downstream model performance by exposing the model to a broader range of reasoning patterns.

## In [[summaries/chartverse-synthesis-4c3d3d6e|ChartVerse]]

The ChartVerse paper applies this idea to chart reasoning data. It introduces **Rollout Posterior Entropy (RPE)** as a metric for chart complexity and uses it to guide a **complexity-aware chart coder**. This coder synthesizes charts via executable programs, with the complexity signal steering generation toward richer and less repetitive chart structures.

This matters because chart reasoning datasets often fail in two ways:

- synthetic charts are too simple and repetitive,
- QA pairs are shallow or hallucinated.

Complexity-aware synthesis addresses the first problem by making the chart generation process itself sensitive to structural difficulty.

## Key properties

- **Guided generation:** complexity is measured before or during synthesis and used to influence the next sample.
- **Diversity seeking:** the method favors examples with more varied structures, patterns, or reasoning demands.
- **Task alignment:** complexity is defined relative to what the downstream model needs to learn.
- **Composable with verification:** it works well when paired with truth-anchored or executable synthesis pipelines.

## Why it matters

Complexity-aware synthesis is useful when simple synthetic data is not enough to teach robust reasoning. It helps datasets cover harder cases that are more likely to reveal model weaknesses and improve generalization.

In broader terms, it connects to [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/truth-anchored-data-generation]] because it often appears in pipelines that generate structured examples from executable programs and then validate them carefully.

## Related concepts

- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/truth-anchored-data-generation]]
- [[concepts/chart-reasoning]]
- [[concepts/reasoning-data-curation]]

## Related Documents
- [[summaries/chartverse-synthesis-4c3d3d6e]]
