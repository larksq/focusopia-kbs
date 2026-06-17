---
doc_type: source
venue: CVPR 2026
paper_index: 901
---

# 0901. InvCoSS: Inversion-driven Continual Self-supervised Learning in Medical Multi-modal Image Pre-training

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_InvCoSS_Inversion-driven_Continual_Self-supervised_Learning_in_Medical_Multi-modal_Image_Pre-training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_InvCoSS_Inversion-driven_Continual_Self-supervised_Learning_in_Medical_Multi-modal_Image_Pre-training_CVPR_2026_paper.pdf
- Authors: Luo, Zihao, Rui, Shaohao, Tang, Zhenyu, Wang, Guotai, Wang, Xiaosong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0901 - InvCoSS - Inversion-driven Continual Self-supervised Learning in Medical Multi-modal Image Pre-training]]

## Concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Abstract

Continual self-supervised learning (CSSL) in medical imaging trains a foundation model sequentially,
alleviating the need for collecting multi-modal images for joint training and offering promising
improvements in downstream performance while preserving data privacy. However, most existing methods
still rely on replaying data from previous stages to prevent catastrophic forgetting, which
compromises privacy and limits their applicability in real-world scenarios where data transfer
across sites is often restricted. In this work, we propose InvCoSS, an inversion-driven continual
self-supervised learning framework for medical multi-modal image pre-training. Specifically, after
training on a previous task, InvCoSS inverts the pre-trained self-supervised model to generate
synthetic images that approximate the original training distribution. These synthetic images are
then combined with data from the new task for joint optimization, which effectively mitigates
catastrophic forgetting while strictly adhering to the constraint of no access to previous real
data. Furthermore, to improve the fidelity of synthetic images, we introduce a novel InvUNet with a
multi-scale fusion architecture to restore both high- and low-frequency components of the inverted
images. To enhance diversity and prevent mode collapse, we design a repulsive
representation-learning mechanism that encourages a diverse feature space for synthetic images
without class guidance. Extensive experiments across nine downstream tasks validate the
effectiveness of InvCoSS, achieving performance comparable to or even superior to prior data-replay
methods while significantly reducing storage requirements and eliminating data privacy constraints.

