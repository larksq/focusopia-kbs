---
doc_type: short
full_text: sources/1991 - WildRayZer - Self-supervised Large View Synthesis in Dynamic Environments.md
---

# 1991. WildRayZer: Self-supervised Large View Synthesis in Dynamic Environments

**Source type:** CVPR 2026 accepted paper
**Paper title:** WildRayZer: Self-supervised Large View Synthesis in Dynamic Environments
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_WildRayZer_Self-supervised_Large_View_Synthesis_in_Dynamic_Environments_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_WildRayZer_Self-supervised_Large_View_Synthesis_in_Dynamic_Environments_CVPR_2026_paper.pdf

## Abstract-backed summary

We present WildRayZer, a self-supervised framework for novel view synthesis (NVS) in dynamic
environments where both the camera and objects move. Dynamic content breaks the multi-view
consistency that static NVS models rely on, leading to ghosting, hallucinated geometry, and unstable
pose estimation. WildRayZer addresses this by performing an analysis-by-synthesis test: a
camera-only static renderer explains rigid structure, and its residuals reveal transient regions.
From these residuals, we construct pseudo motion masks, distill a motion estimator, and use it to
mask input tokens and gate loss gradients so supervision focuses on cross-view background
completion. To enable large-scale training and evaluation, we curate Dynamic RealEstate10K
(D-RE10K), a real-world dataset of 15K casually captured dynamic sequences, and D-RE10K-iPhone, a
paired transient and clean benchmark for sparse-view transient-aware NVS. Experiments show that
WildRayZer consistently outperforms optimization-based and feed-forward baselines in both
transient-region removal and full-frame NVS quality with a single feed-forward pass.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/1991 - WildRayZer - Self-supervised Large View Synthesis in Dynamic Environments]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Xuweiyi, Zhou, Wentao, Cheng, Zezhou

