---
doc_type: short
full_text: sources/0018 - Background Fades, Foreground Leads - Curriculum-Guided Background Pruning for Efficient Foreground-Centric Collaborative Perception.md
---

# 0018. Background Fades, Foreground Leads: Curriculum-Guided Background Pruning for Efficient Foreground-Centric Collaborative Perception

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Background Fades, Foreground Leads: Curriculum-Guided Background Pruning for Efficient Foreground-Centric Collaborative Perception
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.19250v2
- PDF: https://arxiv.org/pdf/2510.19250v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/active-perception|Active Perception]]
- [[concepts/autonomous-vehicles|Autonomous Vehicles]]
- [[concepts/perception-control|Perception Control]]
- [[concepts/that-leverages|That Leverages]]

## Source note

- [[sources/0018 - Background Fades, Foreground Leads - Curriculum-Guided Background Pruning for Efficient Foreground-Centric Collaborative Perception]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuheng Wu, Xiangbo Gao, Quang Tau, Zhengzhong Tu, Dongman Lee

