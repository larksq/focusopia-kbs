---
doc_type: short
full_text: sources/1379 - Exploring Adaptive Masked Reconstruction for Self-Supervised Skeleton-Based Action Recognition.md
---

# 1379. Exploring Adaptive Masked Reconstruction for Self-Supervised Skeleton-Based Action Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** Exploring Adaptive Masked Reconstruction for Self-Supervised Skeleton-Based Action Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Exploring_Adaptive_Masked_Reconstruction_for_Self-Supervised_Skeleton-Based_Action_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Exploring_Adaptive_Masked_Reconstruction_for_Self-Supervised_Skeleton-Based_Action_Recognition_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, masked skeleton reconstruction models have emerged as strong action representation
learners, driving significant progress in self-supervised skeleton-based action recognition.
However, existing state-of-the-art methods must predict an exceedingly large number of
spatiotemporal patches, significantly prolonging training time. Besides, by treating all
spatiotemporal regions equally during reconstruction, these models are distracted from learning the
critical motion patterns that underlie action semantics. To address these challenges, we propose
Adaptive Masked Reconstruction (AMR), a faster and stronger pre-training framework. We first
decouple the decoder from the encoder, enabling flexible prediction of larger spatiotemporal patches
and dramatically reducing reconstruction complexity. Given that larger patches contain more complex
information, which is challenging to predict and consequently degrades performance, we accordingly
introduce an adaptive guidance module. This module identifies regions of high motion
informativeness, guiding the model to focus on the most discriminative parts of each patch and
alleviating reconstruction difficulty. Experiments on NTU RGB+D 60, NTU RGB+D 120, and PKU-MMD
datasets demonstrate that AMR not only accelerates pre-training substantially but also improves
downstream recognition accuracy, surpassing current state-of-the-art approaches.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/structure-from-motion|Structure from Motion]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1379 - Exploring Adaptive Masked Reconstruction for Self-Supervised Skeleton-Based Action Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Shengkai, Cheng, Zhiyong, Zhang, Zefan, Dong, Jianfeng, Li, Zhihui, Wang, Meng

