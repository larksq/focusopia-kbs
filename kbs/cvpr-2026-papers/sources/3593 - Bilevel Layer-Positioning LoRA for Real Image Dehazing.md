---
doc_type: source
venue: CVPR 2026
paper_index: 3593
---

# 3593. Bilevel Layer-Positioning LoRA for Real Image Dehazing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Bilevel_Layer-Positioning_LoRA_for_Real_Image_Dehazing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Bilevel_Layer-Positioning_LoRA_for_Real_Image_Dehazing_CVPR_2026_paper.pdf
- Authors: Zhang, Yan, Ma, Long, Feng, Yuxin, Huang, Zhe, Zhou, Fan, Su, Zhuo
- Local PDF: not downloaded

## Linked summary

- [[summaries/3593 - Bilevel Layer-Positioning LoRA for Real Image Dehazing]]

## Concepts

- [[concepts/image-restoration|Image Restoration]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]

## Abstract

Learning-based real image dehazing methods have achieved notable progress, yet they still face
adaptation challenges in diverse real haze scenes. These challenges mainly stem from the lack of
effective unsupervised mechanisms for unlabeled data and the heavy cost of full model fine-tuning.
To address these challenges, we propose the haze-to-clear text-directed loss that leverages CLIP's
cross-modal capabilities to reformulate real image dehazing as a semantic alignment problem in
latent space, thereby providing explicit unsupervised cross-modal guidance in the absence of
reference images. Furthermore, we introduce the Bilevel Layer-positioning LoRA (BiLaLoRA) strategy,
which learns both the LoRA parameters and automatically search the injection layers, enabling
targeted adaptation of critical network layers. Extensive experiments demonstrate our superiority
against state-of-the-art methods on multiple real-world dehazing benchmarks.

