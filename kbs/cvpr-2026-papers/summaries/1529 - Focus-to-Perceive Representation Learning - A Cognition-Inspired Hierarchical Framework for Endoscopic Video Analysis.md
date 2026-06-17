---
doc_type: short
full_text: sources/1529 - Focus-to-Perceive Representation Learning - A Cognition-Inspired Hierarchical Framework for Endoscopic Video Analysis.md
---

# 1529. Focus-to-Perceive Representation Learning: A Cognition-Inspired Hierarchical Framework for Endoscopic Video Analysis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Focus-to-Perceive Representation Learning: A Cognition-Inspired Hierarchical Framework for Endoscopic Video Analysis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Focus-to-Perceive_Representation_Learning_A_Cognition-Inspired_Hierarchical_Framework_for_Endoscopic_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Focus-to-Perceive_Representation_Learning_A_Cognition-Inspired_Hierarchical_Framework_for_Endoscopic_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Endoscopic video analysis is essential for early gastrointestinal screening but remains hindered by
limited high-quality annotations. While self-supervised video pre-training shows promise, existing
methods developed for natural videos prioritize dense spatio-temporal modeling and exhibit motion
bias, overlooking the static, structured semantics critical to clinical decision-making. To address
this challenge, we propose Focus-to-Perceive Representation Learning (FPRL), a cognition-inspired
hierarchical framework that emulates clinical examination. FPRL first focuses on intra-frame
lesion-centric regions to learn static semantics, and then perceives their evolution across frames
to model contextual semantics. To achieve this, FPRL employs a hierarchical semantic modeling
mechanism that explicitly distinguishes and collaboratively learns both types of semantics.
Specifically, it begins by capturing static semantics via teacher-prior adaptive masking (TPAM)
combined with multi-view sparse sampling. This approach mitigates redundant temporal dependencies
and enables the model to concentrate on lesion-related local semantics. Following this, contextual
semantics are derived through cross-view masked feature completion (CVMFC) and attention-guided
temporal prediction (AGTP). These processes establish cross-view correspondences and effectively
model structured inter-frame evolution, thereby reinforcing temporal semantic continuity while
preserving global contextual integrity. Extensive experiments on 11 endoscopic video datasets show
that FPRL achieves superior performance across diverse downstream tasks, demonstrating its
effectiveness in endoscopic video representation learning. The code is available at
https://github.com/MLMIP/FPRL.

## Key concepts

- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-representation-learning|Video Representation Learning]]

## Source note

- [[sources/1529 - Focus-to-Perceive Representation Learning - A Cognition-Inspired Hierarchical Framework for Endoscopic Video Analysis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yuan, Dou, Sihao, Hu, Kai, Deng, Shuhua, Cao, Chunhong, Xiao, Fen, Gao, Xieping

