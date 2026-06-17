---
doc_type: source
venue: ICRA 2026
paper_index: 422
---

# 0422. UDON: Uncertainty-Weighted Distributed Optimization for Multi-Robot Neural Implicit Mapping under Extreme Communication Constraints

## Provenance

- arXiv: http://arxiv.org/abs/2509.12702v2
- PDF: https://arxiv.org/pdf/2509.12702v2
- Authors: Hongrui Zhao, Xunlan Zhou, Boris Ivanovic, Negar Mehr
- Local PDF: not downloaded

## Linked summary

- [[summaries/0422 - UDON - Uncertainty-Weighted Distributed Optimization for Multi-Robot Neural Implicit Mapping under Extreme Communication Constraints]]

## Concepts

- [[concepts/complex-environments|Complex Environments]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]

## Abstract

Multi-robot mapping with neural implicit representations enables the compact reconstruction of
complex environments. However, it demands robustness against communication challenges like packet
loss and limited bandwidth. While prior works have introduced various mechanisms to mitigate
communication disruptions, performance degradation still occurs under extremely low communication
success rates. This paper presents UDON, a real-time multi-agent neural implicit mapping framework
that introduces a novel uncertainty-weighted distributed optimization to achieve high-quality
mapping under severe communication deterioration. The uncertainty weighting prioritizes more
reliable portions of the map, while the distributed optimization isolates and penalizes mapping
disagreement between individual pairs of communicating agents. We conduct extensive experiments on
standard benchmark datasets and real-world robot hardware. We demonstrate that UDON significantly
outperforms existing baselines, maintaining high-fidelity reconstructions and consistent scene
representations even under extreme communication degradation (as low as 1% success rate).

