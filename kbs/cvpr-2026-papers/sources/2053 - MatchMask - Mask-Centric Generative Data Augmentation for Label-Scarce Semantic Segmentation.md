---
doc_type: source
venue: CVPR 2026
paper_index: 2053
---

# 2053. MatchMask: Mask-Centric Generative Data Augmentation for Label-Scarce Semantic Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_MatchMask_Mask-Centric_Generative_Data_Augmentation_for_Label-Scarce_Semantic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_MatchMask_Mask-Centric_Generative_Data_Augmentation_for_Label-Scarce_Semantic_Segmentation_CVPR_2026_paper.pdf
- Authors: Lin, Yuqi, Zhang, Hao, Shao, Wenqi, Liu, Shiqu, Gu, Zhihong, Wang, Wenxiao, He, Xiaofei, Zhang, Kaipeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2053 - MatchMask - Mask-Centric Generative Data Augmentation for Label-Scarce Semantic Segmentation]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Current semantic segmentation models are very data-hungry and require massive costly pixel-wise
human annotations. Generative data augmentation, which scales the train set using generative models,
provides a potential remedy. In this paper, we propose MatchMask, a novel mask-centric generative
data augmentation approach tailored for label-scarce semantic segmentation. By leveraging a limited
set of labeled semantic masks, MatchMask generates diverse, realistic, and well-aligned image-mask
pairs, thereby enhancing the performance of semantic segmentation models. Specifically, to adapt
existing text-to-image models for semantic image synthesis in the few-shot setting, we first propose
a Gradient Probe Method to investigate the role of each layer in the diffusion model. On this basis,
a lightweight LoRA-style adapter is designed for critical layers to enable efficient adaptation,
coupled with a Layer-adaptive Cross-attention Fusion mechanism. Meanwhile, we present a robust
relative filtering principle to suppress incorrectly synthesized regions. Moreover, the proposed
approach is extended to MatchMask++ in the semi-supervised setting to take advantage of additional
unlabeled data. Experimental results on PASCAL VOC, COCO and ADE20K demonstrate that MatchMask
remarkably enhances the performance of segmentation models, surpassing prior data augmentation
techniques in various benchmarks, e.g., 67.5%->74.3% mIoU on PASCAL VOC.

