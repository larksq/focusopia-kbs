---
doc_type: source
venue: CVPR 2026
paper_index: 3867
---

# 3867. CRFT: Consistent-Recurrent Feature Flow Transformer for Cross-Modal Image Registration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_CRFT_Consistent-Recurrent_Feature_Flow_Transformer_for_Cross-Modal_Image_Registration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_CRFT_Consistent-Recurrent_Feature_Flow_Transformer_for_Cross-Modal_Image_Registration_CVPR_2026_paper.pdf
- Authors: Liu, Xuecong, Ding, Mengzhu, Sun, Zixuan, Li, Zhang, Teng, Xichao
- Local PDF: not downloaded

## Linked summary

- [[summaries/3867 - CRFT - Consistent-Recurrent Feature Flow Transformer for Cross-Modal Image Registration]]

## Concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/multimodal-image-registration|Multimodal Image Registration]]

## Abstract

We present Consistent-Recurrent Feature Flow Transformer (CRFT), a unified coarse-to-fine framework
based on feature flow learning for robust cross-modal image registration. CRFT learns a
modality-independent feature flow representation within a transformer-based architecture that
jointly performs feature alignment and flow estimation. The coarse stage establishes global
correspondences through multi-scale feature correlation, while the fine stage refines local details
via hierarchical feature fusion and adaptive spatial reasoning. To enhance geometric adaptability,
an iterative discrepancy-guided attention mechanism with a Spatial Geometric Transform (SGT)
recurrently refines the flow field, progressively capturing subtle spatial inconsistencies and
enforcing feature-level consistency. This design enables accurate alignment under large affine and
scale variations while maintaining structural coherence across modalities. Extensive experiments on
diverse cross-modal datasets demonstrate that CRFT consistently outperforms state-of-the-art
registration methods in both accuracy and robustness. Beyond registration, CRFT provides a
generalizable paradigm for multimodal spatial correspondence, offering broad applicability to remote
sensing, autonomous navigation, and medical imaging. Code and datasets are publicly available at
https://github.com/NEU-Liuxuecong/CRFT.

