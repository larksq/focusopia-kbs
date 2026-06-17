---
sources: [summaries/money-back-tontines-285c0b87.md]
brief: Guarantees that return the initial premium to protect bequest value.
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

# Money-Back Guarantees

Money-back guarantees (MBGs) are product features in pooled retirement income and insurance structures that ensure the original premium is returned either through lifetime payments, a death benefit, or both. Their main purpose is to reduce bequest concerns while preserving access to retirement income.

## What they do

An MBG changes the risk profile of a decumulation product by adding a floor on value returned to the participant or estate. In practice, this can mean:

- returning the initial premium over time through payments
- paying a death benefit if the retiree dies early
- buffering downside outcomes relative to a pure longevity pool

This makes MBGs especially relevant when retirees want income security but are unwilling to give up all residual value.

## Why they matter

MBGs sit at the intersection of:

- [[concepts/retirement-decumulation]]
- [[concepts/tontines]]
- [[concepts/longevity-risk]]
- [[concepts/actuarial-pricing]]
- [[concepts/risk-aware-portfolio-optimization]]

They are attractive because they address a common tension in retirement planning:

- maximizing lifetime withdrawals
- preserving wealth for heirs
- managing downside risk in uncertain markets and uncertain survival horizons

## Role in the source document

The linked study, [[summaries/money-back-tontines-285c0b87]], examines an individual tontine account with an MBG overlay. The paper shows how MBGs interact with systematic longevity risk, withdrawal decisions, and asset allocation under a joint objective based on expected withdrawals and CVaR.

Key takeaways from that study include:

- MBGs can be priced ex post using a simulation-based actuarial rule
- guarantee loads are driven mainly by tail outcomes, not mean payouts
- the guarantee interacts with international diversification and longevity pooling
- the presence of an MBG does not eliminate the need for active dynamic control

## Key design tradeoffs

MBGs typically involve tradeoffs among:

- **income level**: stronger guarantees may reduce expected payouts
- **bequest protection**: higher residual value to the estate
- **pricing complexity**: actuarial and simulation-based valuation is often required
- **tail risk**: guarantees are sensitive to adverse market and mortality outcomes

Because of these tradeoffs, MBGs are often analyzed as part of a broader retirement product design problem rather than as a standalone feature.

## Related concepts

- [[concepts/retirement-income-products]]
- [[concepts/retirement-decumulation]]
- [[concepts/systematic-longevity-risk]]
- [[concepts/cvar]]
- [[concepts/international-diversification]]
- [[concepts/neural-network-optimization]]

## Summary

Money-back guarantees are protective overlays that return principal value to retirees or their estates, making pooled retirement products more attractive to people with bequest motives or strong downside concerns. In modern decumulation design, they are evaluated jointly with portfolio choice, withdrawal policy, and longevity pooling rather than in isolation.