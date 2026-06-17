---
doc_type: short
full_text: sources/0686 - DMTrack - Spatio-Temporal Multimodal Tracking Via Dual-Adapter.md
---

# 0686. DMTrack: Spatio-Temporal Multimodal Tracking Via Dual-Adapter

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DMTrack: Spatio-Temporal Multimodal Tracking Via Dual-Adapter
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.01592v2
- PDF: https://arxiv.org/pdf/2508.01592v2

## Abstract-backed summary

In this paper, we explore adapter tuning and introduce a novel dual-adapter architecture for
spatio-temporal multimodal tracking, dubbed DMTrack. The key of our DMTrack lies in two simple yet
effective modules, including a spatio-temporal modality adapter (STMA) and a progressive modality
complementary adapter (PMCA) module. The former, applied to each modality alone, aims to adjust
spatio-temporal features extracted from a frozen backbone by self-prompting, which to some extent
can bridge the gap between different modalities and thus allows better cross-modality fusion. The
latter seeks to facilitate cross-modality prompting progressively with two specially designed
pixel-wise shallow and deep adapters. The shallow adapter employs shared parameters between the two
modalities, aiming to bridge the information flow between the two modality branches, thereby laying
the foundation for following modality fusion, while the deep adapter modulates the preliminarily
fused information flow with pixel-wise inner-modal attention and further generates modality-aware
prompts through pixel-wise inter-modal attention. With such designs, DMTrack achieves promising
spatio-temporal multimodal tracking performance with merely 0.93M trainable parameters. Extensive
experiments on five benchmarks demonstrate that DMTrack achieves state-of-the-art results. Our code
and models will be available at https://github.com/Nightwatch-Fox11/DMTrack.

## Key concepts

- [[concepts/spatio-temporal|Spatio Temporal]]

## Source note

- [[sources/0686 - DMTrack - Spatio-Temporal Multimodal Tracking Via Dual-Adapter]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Weihong Li, Shaohua Dong, Haonan Lu, Yanhao Zhang, Heng Fan, Libo Zhang

