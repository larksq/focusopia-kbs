---
doc_type: short
full_text: sources/1076 - $ - alpha$Matte4K & $ - mu$Matting - Dataset and Model for Ultra-Micro Precision Alpha Video Matting.md
---

# 1076. $\alpha$Matte4K & $\mu$Matting: Dataset and Model for Ultra-Micro Precision Alpha Video Matting

**Source type:** CVPR 2026 accepted paper
**Paper title:** $\alpha$Matte4K & $\mu$Matting: Dataset and Model for Ultra-Micro Precision Alpha Video Matting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_alphaMatte4K__muMatting_Dataset_and_Model_for_Ultra-Micro_Precision_Alpha_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_alphaMatte4K__muMatting_Dataset_and_Model_for_Ultra-Micro_Precision_Alpha_CVPR_2026_paper.pdf

## Abstract-backed summary

High-resolution human video matting aims to predict accurate alpha mattes for semi-transparent
regions while ensuring temporal consistency across frames. Despite notable progress, current methods
still fail to achieve a satisfactory trade-off between quality and efficiency, with limitations in
subject stability, temporal modeling, and computational cost. In this paper, we introduce
\muMatting, an innovative resolution-agnostic two-stage framework for video matting: (1) coarse
matte localization using a portrait-aware masked autoencoder; (2) refinement of critical regions via
sparse 3D convolution, augmented by a temporal modulator that injects global spatio-temporal cues
for enhanced consistency and contextual awareness. From data perspective, existing research remains
limited by the insufficient quality of datasets, including (1) inaccurate alpha fractional values
resulting from imperfect annotation, and (2) visual inconsistencies arising from arbitrary
foreground-background compositions that lack natural coherence. To address this, we introduce
\alphaMatte4K, a large-scale 4K-resolution human video matting dataset, which achieves accurate
annotations and physical consistency through physically based rendering (PBR). Extensive experiments
show that \muMatting surpasses state-of-the-art methods in accuracy and spatio-temporal consistency,
while \alphaMatte4K boosts baseline performance, driving applications in real-world scenarios. The
project is open-sourced at https://github.com/kadatec/mu-Matting.

## Key concepts

- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]

## Source note

- [[sources/1076 - $ - alpha$Matte4K & $ - mu$Matting - Dataset and Model for Ultra-Micro Precision Alpha Video Matting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Xinyi, Dong, Hang, Jiang, Baowei, Xu, Shenkun, Guan, Youqi, Shi, Kanle, Gai, Kun, Song, Haichuan

