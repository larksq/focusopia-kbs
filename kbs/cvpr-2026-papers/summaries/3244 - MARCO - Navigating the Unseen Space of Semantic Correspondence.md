---
doc_type: short
full_text: sources/3244 - MARCO - Navigating the Unseen Space of Semantic Correspondence.md
---

# 3244. MARCO: Navigating the Unseen Space of Semantic Correspondence

**Source type:** CVPR 2026 accepted paper
**Paper title:** MARCO: Navigating the Unseen Space of Semantic Correspondence
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cuttano_MARCO_Navigating_the_Unseen_Space_of_Semantic_Correspondence_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cuttano_MARCO_Navigating_the_Unseen_Space_of_Semantic_Correspondence_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in semantic correspondence rely on dual-encoder architectures, combining DINOv2 with
diffusion backbones. While accurate, these billion-parameter models generalize poorly beyond
training keypoints, revealing a gap between benchmark performance and real-world usability, where
queried points rarely match those seen during training. Building upon DINOv2, we introduce MARCO, a
unified model for generalizable correspondence driven by a novel training framework that enhances
both fine-grained localization and semantic generalization. By coupling a coarse-to-fine objective
that refines spatial precision with a self-distillation framework, which expands sparse supervision
beyond annotated regions, our approach transforms a handful of keypoints into dense, semantically
coherent correspondences. MARCO sets a new state of the art on SPair-71k, AP-10K, and PF-PASCAL,
with gains that amplify at fine-grained localization thresholds (+8.9 PCK@0.01), strongest
generalization to unseen keypoints (+5.1, SPair-U) and categories (+4.7, MP-100), while remaining 3x
smaller and 10x faster than diffusion-based approaches.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-tracking|Point Tracking]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Source note

- [[sources/3244 - MARCO - Navigating the Unseen Space of Semantic Correspondence]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cuttano, Claudia, Trivigno, Gabriele, Masone, Carlo, Roth, Stefan

