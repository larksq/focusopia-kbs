---
doc_type: short
full_text: sources/2391 - A Mixed Diet Makes DINO An Omnivorous Vision Encoder.md
---

# 2391. A Mixed Diet Makes DINO An Omnivorous Vision Encoder

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Mixed Diet Makes DINO An Omnivorous Vision Encoder
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kabra_A_Mixed_Diet_Makes_DINO_An_Omnivorous_Vision_Encoder_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kabra_A_Mixed_Diet_Makes_DINO_An_Omnivorous_Vision_Encoder_CVPR_2026_paper.pdf

## Abstract-backed summary

Pre-trained vision encoders like DINOv2 have demonstrated exceptional performance on unimodal tasks.
However, we observe that their features are poorly aligned across different modalities. For
instance, the feature embedding for an RGB image and its corresponding depth map of the same scene
exhibit a cosine similarity that is nearly identical to that of two random, unrelated images. To
address this, we propose the Omnivorous Vision Encoder, a novel framework that learns a
modality-agnostic feature space. We train the encoder with a dual objective: first, to maximize the
feature alignment between different modalities of the same scene; and second, a distillation
objective that anchors the learned representations to a fully frozen teacher such as DINOv2. The
resulting student encoder becomes "omnivorous" by producing a consistent, unified embedding for a
given scene, regardless of the input modality (RGB, Depth, Segmentation, etc.). This approach
enables robust cross-modal understanding while retaining the discriminative semantics of the
original foundation model.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/2391 - A Mixed Diet Makes DINO An Omnivorous Vision Encoder]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kabra, Rishabh, Ovsjanikov, Maks, Hudson, Drew A., Xia, Ye, Koppula, Skanda, Araujo, Andre, Carreira, Joao, Mitra, Niloy J.

