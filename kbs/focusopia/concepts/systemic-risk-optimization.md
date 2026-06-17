---
sources: [summaries/common-asset-interventions-36994b33.md]
brief: Optimization methods for limiting contagion and losses in financial networks
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/look-ahead-2221
  - focusopia/cluster/look-ahead-2242
---

# Systemic Risk Optimization

## Overview
Systemic risk optimization studies how to allocate limited regulatory, capital, or liquidity resources to reduce contagion, insolvency, and aggregate losses in interconnected financial systems. The central problem is to choose interventions that improve network stability under uncertainty while respecting budget constraints.

This concept connects network structure, shock uncertainty, and optimization-based policy design. A common goal is to make the system more resilient to asset-price shocks, default cascades, and clearing losses by solving a tractable optimization problem rather than relying on ad hoc allocations.

## Core ideas
- **Budgeted intervention design:** A regulator distributes a finite buffer across institutions before shocks occur.
- **Contagion containment:** The objective is to limit default propagation through interbank liabilities and shared asset exposures.
- **Robustness under uncertainty:** Policies are designed to work against worst-case shocks, often modeled with ℓ_∞ or ℓ_1 uncertainty sets.
- **Exact optimization formulations:** The design problems can often be written as linear programs, enabling efficient and exact computation.

## How it appears in the source document
The source document [[summaries/common-asset-interventions-36994b33]] provides a concrete instance of systemic risk optimization in which a regulator allocates pre-shock capital or liquidity buffers across banks connected by interbank liabilities and common external asset exposures.

Key results from that paper include:
- maximizing a **default resilience margin** via a linear program,
- maximizing an **insolvency resilience margin** via a linear program,
- minimizing **worst-case systemic loss** at a fixed stress radius,
- obtaining a **closed-form minimal-budget certificate** for a target resilience margin,
- showing that under ℓ_1 uncertainty, exact robustness adds only one LP block per asset, so complexity grows linearly with the number of assets.

The empirical findings suggest that:
- under diffuse ℓ_∞ shocks, resilience-maximizing and loss-minimizing interventions are often similar,
- under concentrated ℓ_1 shocks, these objectives can diverge substantially.

## Related concepts
- [[concepts/robust-optimization]]
- [[concepts/linear-programming]]
- [[concepts/robust-control]]
- [[concepts/financial-stability]]
- [[concepts/financial-contagion-models]]

## Why this matters
Systemic risk optimization turns a vague policy goal like "make the financial system safer" into a precise computational problem. That makes it useful for:
- stress testing,
- capital allocation,
- liquidity buffer design,
- regulatory planning,
- comparing robustness across shock models.

The broader lesson is that carefully structured optimization can yield interventions that are both interpretable and computationally scalable, even in large networked financial systems.

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0256__the-theory-of-strategic-evolution-games-with-endogenous-players-and-strategic-re]]