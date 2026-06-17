---
doc_type: source
venue: CVPR 2026
paper_index: 3399
---

# 3399. SARMAE: Masked Autoencoder for SAR Representation Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_SARMAE_Masked_Autoencoder_for_SAR_Representation_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_SARMAE_Masked_Autoencoder_for_SAR_Representation_Learning_CVPR_2026_paper.pdf
- Authors: Liu, Danxu, Wang, Di, Wang, Hebaixu, Chen, Haoyang, Jiang, Wentao, Cheng, Yilin, Guo, Haonan, Cui, Wei, Zhang, Jing
- Local PDF: not downloaded

## Linked summary

- [[summaries/3399 - SARMAE - Masked Autoencoder for SAR Representation Learning]]

## Concepts

- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Abstract

Synthetic Aperture Radar (SAR) imagery plays a critical role in all-weather, day-and-night remote
sensing applications. However, existing SAR-oriented deep learning is constrained by data scarcity,
while the physically grounded speckle noise in SAR imagery further hampers fine-grained semantic
representation learning. To address these challenges, we propose SARMAE, a Noise-Aware Masked
Autoencoder for self-supervised SAR representation learning. Specifically, we construct SAR-1M, the
first million-scale SAR dataset, with additional paired optical images, to enable large-scale
pre-training. Building upon this, we design Speckle-Aware Representation Enhancement (SARE), which
injects SAR-specific speckle noise into Masked Autoencoder to facilitate noise-aware and robust
representation learning. Furthermore, we introduce Semantic Anchor Representation Constraint (SARC),
which leverages paired optical priors to align SAR features and ensure semantic consistency.
Extensive experiments across multiple SAR datasets demonstrate that SARMAE achieves state-of-the-art
performance on classification, detection, and segmentation tasks. Code, data, and models are
available at https://github.com/MiliLab/SARMAE.

