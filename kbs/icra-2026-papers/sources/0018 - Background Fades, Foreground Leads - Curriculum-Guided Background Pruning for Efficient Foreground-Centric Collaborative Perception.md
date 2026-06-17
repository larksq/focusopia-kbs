---
doc_type: source
venue: ICRA 2026
paper_index: 18
---

# 0018. Background Fades, Foreground Leads: Curriculum-Guided Background Pruning for Efficient Foreground-Centric Collaborative Perception

## Provenance

- arXiv: http://arxiv.org/abs/2510.19250v2
- PDF: https://arxiv.org/pdf/2510.19250v2
- Authors: Yuheng Wu, Xiangbo Gao, Quang Tau, Zhengzhong Tu, Dongman Lee
- Local PDF: not downloaded

## Linked summary

- [[summaries/0018 - Background Fades, Foreground Leads - Curriculum-Guided Background Pruning for Efficient Foreground-Centric Collaborative Perception]]

## Concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/autonomous-vehicles|Autonomous Vehicles]]
- [[concepts/perception-control|Perception Control]]
- [[concepts/that-leverages|That Leverages]]

## Abstract

Collaborative perception enhances the reliability and spatial coverage of autonomous vehicles by
sharing complementary information across vehicles, offering a promising solution to long-tail
scenarios that challenge single-vehicle perception. However, the bandwidth constraints of vehicular
networks make transmitting the entire feature map impractical. Recent methods, therefore, adopt a
foreground-centric paradigm, transmitting only predicted foreground-region features while discarding
the background, which encodes essential context. We propose FadeLead, a foreground-centric framework
that overcomes this limitation by learning to encapsulate background context into compact foreground
features during training. At the core of our design is a curricular learning strategy that leverages
background cues early on but progressively prunes them away, forcing the model to internalize
context into foreground representations without transmitting background itself. Extensive
experiments on both simulated and real-world benchmarks show that FadeLead outperforms prior methods
under different bandwidth settings, underscoring the effectiveness of context-enriched foreground
sharing.

