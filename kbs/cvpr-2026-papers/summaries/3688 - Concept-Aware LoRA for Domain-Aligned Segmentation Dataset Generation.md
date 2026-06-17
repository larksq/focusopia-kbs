---
doc_type: short
full_text: sources/3688 - Concept-Aware LoRA for Domain-Aligned Segmentation Dataset Generation.md
---

# 3688. Concept-Aware LoRA for Domain-Aligned Segmentation Dataset Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Concept-Aware LoRA for Domain-Aligned Segmentation Dataset Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_Concept-Aware_LoRA_for_Domain-Aligned_Segmentation_Dataset_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Concept-Aware_LoRA_for_Domain-Aligned_Segmentation_Dataset_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper addresses the challenge of data scarcity in semantic segmentation by generating datasets
through text-to-image (T2I) generation models, reducing image acquisition and labeling costs.
Segmentation dataset generation faces two key challenges: 1) aligning generated samples with the
target domain and 2) producing informative samples beyond the training data. Fine-tuning T2I models
can help generate samples aligned with the target domain. However, it often overfits and memorizes
training data, limiting their ability to generate diverse and well-aligned samples. To overcome
these issues, we propose Concept-Aware LoRA (CA-LoRA), a novel fine-tuning approach that selectively
identifies and updates only the weights associated with necessary concepts (e.g., style or
viewpoint) for domain alignment while preserving the pretrained knowledge of the T2I model to
produce informative samples. We demonstrate its effectiveness in generating datasets for urban-scene
segmentation, outperforming baseline and state-of-the-art methods in in-domain (few-shot and
fully-supervised) settings, as well as in domain generalization tasks, especially under challenging
conditions such as adverse weather and varying illumination, further highlighting its superiority.

## Key concepts

- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3688 - Concept-Aware LoRA for Domain-Aligned Segmentation Dataset Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Park, Minho, Park, Sunghyun, Lee, Jungsoo, Park, Hyojin, Hwang, Kyuwoong, Porikli, Fatih, Choo, Jaegul, Choi, Sungha

