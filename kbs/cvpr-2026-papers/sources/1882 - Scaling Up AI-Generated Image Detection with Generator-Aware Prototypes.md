---
doc_type: source
venue: CVPR 2026
paper_index: 1882
---

# 1882. Scaling Up AI-Generated Image Detection with Generator-Aware Prototypes

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qin_Scaling_Up_AI-Generated_Image_Detection_with_Generator-Aware_Prototypes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qin_Scaling_Up_AI-Generated_Image_Detection_with_Generator-Aware_Prototypes_CVPR_2026_paper.pdf
- Authors: Qin, Ziheng, Ji, Yuheng, Tao, Renshuai, Tian, Yuxuan, Liu, Yuyang, Wang, Yipu, Zheng, Xiaolong
- Local PDF: not downloaded

## Linked summary

- [[summaries/1882 - Scaling Up AI-Generated Image Detection with Generator-Aware Prototypes]]

## Concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Abstract

The pursuit of a universal AI-generated image (AIGI) detector often relies on aggregating data from
numerous generators to improve generalization. However, this paper identifies a paradoxical
phenomenon we term the "Benefit then Conflict" dilemma, where detector performance stagnates and
eventually degrades as source diversity expands. Our systematic analysis, diagnoses this failure by
identifying two core issues: severe data-level heterogeneity which causes the feature distributions
of real and synthetic images to increasingly overlap, and a critical model-level bottleneck from
fixed, pretrained encoders that cannot adapt to the rising complexity. To address these challenges,
we propose Generator-Aware Prototype Learning (GAPL) , a framework that constrain representation
with a structured learning paradigm. GAPL learns a compact set of canonical forgery prototypes to
create a unified, low-variance feature space, effectively countering data heterogeneity. To resolve
the model bottleneck, it employs a two-stage training scheme with Low-Rank Adaptation, enhancing its
discriminative power while preserving valuable pretrained knowledge. This approach establishes a
more robust and generalizable decision boundary. Through extensive experiments, we demonstrate that
GAPL achieves state-of-the-art performance, showing superior detection accuracy across a wide
variety of GAN and diffusion-based generators. Code is available at
https://github.com/UltraCapture/GAPL

