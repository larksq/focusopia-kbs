---
doc_type: short
full_text: sources/2613 - Role-SynthCLIP - A Role-Play Driven Diverse Synthetic Data Approach.md
---

# 2613. Role-SynthCLIP: A Role-Play Driven Diverse Synthetic Data Approach

**Source type:** CVPR 2026 accepted paper
**Paper title:** Role-SynthCLIP: A Role-Play Driven Diverse Synthetic Data Approach
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huangfu_Role-SynthCLIP_A_Role-Play_Driven_Diverse_Synthetic_Data_Approach_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huangfu_Role-SynthCLIP_A_Role-Play_Driven_Diverse_Synthetic_Data_Approach_CVPR_2026_paper.pdf

## Abstract-backed summary

The effectiveness of Contrastive Language-Image Pre-training (CLIP) models critically depends on the
semantic diversity and quality of their training data. However, while existing synthetic data
generation methods primarily focus on increasing data volume, such emphasis often leads to limited
semantic diversity and redundant or shallow captions. To address this limitation, we propose
Role-SynthCLIP, a novel data synthesis framework that leverages multi-perspective role-playing
prompts (e.g., a compositional analyst, an interpreter of image context) to guide Multimodal Large
Language Models (MLLMs) in generating semantically diverse captions from distinct viewpoints. This
mechanism enhances the semantic diversity and fine-grained image-text alignment of synthetic pairs
by enriching each image with multiple complementary captions, while keeping the number of training
images fixed. Experimental results demonstrate the effectiveness and efficiency of our method. A
CLIP-B/16 model trained on only 1 million images achieves a Recall@1 of 64.1% on the MS COCO
validation set, surpassing the best existing synthetic data baseline (trained on 5M pairs) by 2.8
percentage points. The code and trained models can be found at
https://github.com/huangfu170/Role-SynthCLIP.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2613 - Role-SynthCLIP - A Role-Play Driven Diverse Synthetic Data Approach]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huangfu, Yuanxiang, Wang, Chaochao, Wang, Weilei

