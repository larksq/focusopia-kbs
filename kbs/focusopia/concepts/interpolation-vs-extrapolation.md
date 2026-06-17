---
sources: [summaries/chirality-memory-nanotubes-5bc28c4e.md, summaries/program-verified-tabularmath-76e40c59.md]
brief: How well a model goes beyond seen data to unseen regimes
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2222
focusopia_cluster_tags:
  - focusopia/cluster/structural-memory-2222
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/gamification-1620
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/tree-automata-1979
  - focusopia/cluster/structural-memory-2222
---

# Interpolation vs Extrapolation

## Concept
Interpolation is the ability to make accurate predictions within the range of patterns seen during training. Extrapolation is the ability to remain correct when inputs fall outside that familiar range, especially when the task requires extending a rule, process, or relationship into a new regime.

In practice, many models perform well at interpolation because they can smooth over nearby examples and recover local patterns. Extrapolation is harder because it requires preserving the underlying mechanism rather than merely matching observed correlations.

## Why this distinction matters
This concept is central to evaluating whether a model has learned:

- a **surface-level statistical pattern**
- or a **deeper rule / process** that generalizes beyond the training distribution

A model can score very highly on common regression metrics and still fail at extrapolation if it only approximates the shape of the data rather than the generating computation.

## Key ideas
- **Interpolation** stays inside the support of the training distribution.
- **Extrapolation** asks the model to generalize beyond observed examples or ranges.
- Standard metrics like **R²** can hide failures when the true task requires exact outputs.
- For deterministic tasks, exact-match measures may reveal weaknesses that smooth error metrics miss.

## Relation to TabularMath
The paper summarized in [[summaries/program-verified-tabularmath-76e40c59]] is a clear example of this distinction.

It shows that:
- **TabPFN v2.5** achieves excellent in-distribution and shifted **R²** scores,
- yet its **rounded consistency** drops below 10% out of distribution,
- while **ICL** with GPT-OSS-120B achieves around 40% exact-match accuracy.

This suggests that high interpolation performance does not necessarily imply true computational extrapolation. In other words, a model may fit the function smoothly without recovering the exact program that generated the data.

## Related concepts
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/few-shot-in-context-learning]]
- [[concepts/compositional-reasoning]]
- [[concepts/arc-style-problem-solving]]

## Takeaway
Interpolation measures how well a model fills in familiar gaps; extrapolation measures whether it can carry the underlying rule into the unknown. The gap between the two is often where algorithmic understanding is most visible.

See also: [[summaries/chirality-memory-nanotubes-5bc28c4e]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0250__improving-cardiac-risk-prediction-using-data-generation-techniques]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0305__fractalbench-diagnosing-visual-mathematical-reasoning-through-recursive-program-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0338__distributionally-robust-control-with-end-to-end-statistically-guaranteed-metric-]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0448__from-code-to-play-benchmarking-program-search-for-games-using-large-language-mod]]