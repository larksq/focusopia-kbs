---
doc_type: short
full_text: sources/3333 - Mind the Discriminability Trap in Source-Free Cross-domain Few-shot Learning.md
---

# 3333. Mind the Discriminability Trap in Source-Free Cross-domain Few-shot Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mind the Discriminability Trap in Source-Free Cross-domain Few-shot Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Mind_the_Discriminability_Trap_in_Source-Free_Cross-domain_Few-shot_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Mind_the_Discriminability_Trap_in_Source-Free_Cross-domain_Few-shot_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Source-Free Cross-Domain Few-Shot Learning (SF-CDFSL) focuses on fine-tuning with limited training
data from target domains (e.g., medical or satellite images), where Vision-Language Models (VLMs)
such as CLIP and SigLIP have shown promising results. Current works in traditional visual models
suggest that improving visual discriminability enhances performance. However, in VLM-based SF-CDFSL
tasks, we find that strengthening visual-modal discriminability actually suppresses VLMs'
performance. In this paper, we aim to delve into this phenomenon for an interpretation and a
solution.By both theoretical and experimental proofs, our study reveals that fine-tuning with the
typical cross-entropy loss (L_ vlm ) inherently includes a visual learning part and a cross-modal
learning part, where the cross-modal part is crucial for rectifying the heavily disrupted modality
misalignment in SF-CDFSL.However, we find that the visual learning essentially acts as a shortcut
that encourages the model to reduce L_ vlm without considering the cross-modal part, therefore
hindering the cross-modal alignment and harming the performance.Based on this interpretation, we
further propose an approach to address this problem: first, we perturb the visual learning to guide
the model to focus on the cross-modal alignment. Then, we use the visual-text semantic relationships
to gradually align the visual and textual modalities during the fine-tuning. Extensive experiments
on various settings, backbones (CLIP, SigLip, PE-Core), and tasks (4 CDFSL datasets and 11 FSL
datasets) show that we consistently set new state-of-the-art results. We will release the code.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3333 - Mind the Discriminability Trap in Source-Free Cross-domain Few-shot Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zhenyu, Zou, Yixiong, Li, Yuhua, Li, Ruixuan, Chen, Guangyao

