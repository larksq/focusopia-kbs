---
doc_type: short
full_text: sources/1267 - GEM-TFL - Bridging Weak and Full Supervision for Forgery Localization through EM-Guided Decomposition and Temporal Refinement.md
---

# 1267. GEM-TFL: Bridging Weak and Full Supervision for Forgery Localization through EM-Guided Decomposition and Temporal Refinement

**Source type:** CVPR 2026 accepted paper
**Paper title:** GEM-TFL: Bridging Weak and Full Supervision for Forgery Localization through EM-Guided Decomposition and Temporal Refinement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_GEM-TFL_Bridging_Weak_and_Full_Supervision_for_Forgery_Localization_through_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_GEM-TFL_Bridging_Weak_and_Full_Supervision_for_Forgery_Localization_through_CVPR_2026_paper.pdf

## Abstract-backed summary

Temporal Forgery Localization (TFL) aims to precisely identify manipulated segments within videos or
audio streams, providing interpretable evidence for multimedia forensics and security. While most
existing TFL methods rely on dense frame-level labels in a fully supervised manner, Weakly
Supervised TFL (WS-TFL) reduces labeling cost by learning only from binary video-level labels.
However, current WS-TFL approaches suffer from mismatched training and inference objectives, limited
supervision from binary labels, gradient blockage caused by non-differentiable top-k aggregation,
and the absence of explicit modeling of inter-proposal relationships. To address these issues, we
propose GEM-TFL (Graph-based EM-powered Temporal Forgery Localization), a two-phase
classification-regression framework that effectively bridges the supervision gap between training
and inference. Built upon this foundation, (1) we enhance weak supervision by reformulating binary
labels into multi-dimensional latent attributes through an EM-based optimization process; (2) we
introduce a training-free temporal consistency refinement that realigns frame-level predictions for
smoother temporal dynamics; and (3) we design a graph-based proposal refinement module that models
temporal-semantic relationships among proposals for globally consistent confidence estimation.
Extensive experiments on benchmark datasets demonstrate that GEM-TFL achieves more accurate and
robust temporal forgery localization, substantially narrowing the gap with fully supervised methods.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/media-forensics|Media Forensics]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1267 - GEM-TFL - Bridging Weak and Full Supervision for Forgery Localization through EM-Guided Decomposition and Temporal Refinement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Xiaodong, Zheng, Yuanming, Wang, Suting, Yang, Junqi, Yang, Yuhong, Tu, Weiping, Wang, Zhongyuan

