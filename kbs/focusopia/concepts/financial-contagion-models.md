---
sources: [summaries/common-asset-interventions-36994b33.md]
brief: Models of how bank failures spread through financial networks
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

# Financial Contagion Models

Financial contagion models study how distress at one institution can propagate through a network of banks and other financial actors. They are used to analyze **default cascades**, **systemic risk**, and the effects of **interbank liabilities**, **asset commonality**, and **shock transmission** on financial stability.

## Core idea
In these models, each bank’s health depends not only on its own balance sheet, but also on exposures to other banks and to shared external assets. When a shock hits, losses can spread through:

- **Direct linkages** such as interbank lending and borrowing
- **Common asset exposures** that create correlated losses across institutions
- **Clearing and payment mechanisms** that determine how failures resolve

The central question is often: **how does an initial shock become a system-wide event?**

## Typical modeling elements
Common financial contagion models include:

- **Network structure:** nodes are banks, edges represent financial obligations or exposures
- **Balance-sheet constraints:** assets, liabilities, capital, and insolvency thresholds
- **Shock processes:** asset-price declines, funding shocks, or counterparty defaults
- **Clearing dynamics:** iterative or fixed-point models of obligation settlement
- **Contagion outcomes:** defaults, insolvencies, systemic loss, or reduced resilience

These ingredients allow researchers to study both **individual bank fragility** and **system-level vulnerability**.

## Why this concept matters
Financial contagion models are important because they provide a formal way to assess the amplification of risk in connected financial systems. They support questions such as:

- Which banks are most systemically important?
- How large can a shock be before contagion spreads?
- What interventions reduce the probability of cascade?
- How do network topology and asset correlations affect stability?

## Connection to the source document
The document [[summaries/common-asset-interventions-36994b33]] applies a contagion model to design **budgeted interventions** that reduce default propagation in a network with both interbank liabilities and common asset exposures.

Key ideas from that paper that belong to this concept:

- A regulator allocates **pre-shock capital or liquidity buffers** across banks
- The model combines **network contagion** with **asset-price shock uncertainty**
- The goal is to enlarge the region where no defaults or insolvencies occur
- The paper studies how interventions affect **worst-case clearing losses**
- Exact solutions are derived using [[concepts/robust-optimization]] and [[concepts/linear-programming]]

This makes the paper a concrete example of using contagion models for **systemic-risk mitigation** rather than just diagnosis.

## Related ideas
- [[concepts/financial-stability]]
- [[concepts/systemic-risk]]
- [[concepts/robust-optimization]]
- [[concepts/linear-programming]]
- [[concepts/optimization-for-systemic-risk]]
- [[concepts/robust-control]]

## Summary
Financial contagion models explain how local financial distress can spread through interconnected balance sheets and shared exposures. They are a foundation for analyzing systemic risk and for designing interventions that make financial networks more resilient.