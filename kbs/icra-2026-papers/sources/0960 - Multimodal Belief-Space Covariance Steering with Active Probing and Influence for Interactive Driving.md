---
doc_type: source
venue: ICRA 2026
paper_index: 960
---

# 0960. Multimodal Belief-Space Covariance Steering with Active Probing and Influence for Interactive Driving

## Provenance

- arXiv: http://arxiv.org/abs/2602.14540v2
- PDF: https://arxiv.org/pdf/2602.14540v2
- Authors: Devodita Chakravarty, John Dolan, Yiwei Lyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0960 - Multimodal Belief-Space Covariance Steering with Active Probing and Influence for Interactive Driving]]

## Concepts

- [[concepts/action-space|Action Space]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/aware-control|Aware Control]]

## Abstract

Autonomous driving in complex traffic requires reasoning under uncertainty. Common approaches rely
on prediction-based planning or risk-aware control, but these are typically treated in isolation,
limiting their ability to capture the coupled nature of action and inference in interactive
settings. This gap becomes especially critical in uncertain scenarios, where simply reacting to
predictions can lead to unsafe maneuvers or overly conservative behavior. Our central insight is
that safe interaction requires not only estimating human behavior but also shaping it when ambiguity
poses risks. To this end, we introduce a hierarchical belief model that structures human behavior
across coarse discrete intents and fine motion modes, updated via Bayesian inference for
interpretable multi-resolution reasoning. On top of this, we develop an active probing strategy that
identifies when multimodal ambiguity in human predictions may compromise safety and plans
disambiguating actions that both reveal intent and gently steer human decisions toward safer
outcomes. Finally, a runtime risk-evaluation layer based on Conditional Value-at-Risk (CVaR) ensures
that all probing actions remain within human risk tolerance during influence. Our simulations in
lane-merging and unsignaled intersection scenarios demonstrate that our approach achieves higher
success rates and shorter completion times compared to existing methods. These results highlight the
benefit of coupling belief inference, probing, and risk monitoring, yielding a principled and
interpretable framework for planning under uncertainty.

