---
doc_type: short
full_text: sources/0422 - UDON - Uncertainty-Weighted Distributed Optimization for Multi-Robot Neural Implicit Mapping under Extreme Communication Constraints.md
---

# 0422. UDON: Uncertainty-Weighted Distributed Optimization for Multi-Robot Neural Implicit Mapping under Extreme Communication Constraints

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UDON: Uncertainty-Weighted Distributed Optimization for Multi-Robot Neural Implicit Mapping under Extreme Communication Constraints
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.12702v2
- PDF: https://arxiv.org/pdf/2509.12702v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/complex-environments|Complex Environments]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]

## Source note

- [[sources/0422 - UDON - Uncertainty-Weighted Distributed Optimization for Multi-Robot Neural Implicit Mapping under Extreme Communication Constraints]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hongrui Zhao, Xunlan Zhou, Boris Ivanovic, Negar Mehr

