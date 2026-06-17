---
doc_type: source
venue: CVPR 2026
paper_index: 2578
---

# 2578. Multimodal Causality-Driven Representation Learning for Generalizable Medical Image Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_Multimodal_Causality-Driven_Representation_Learning_for_Generalizable_Medical_Image_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_Multimodal_Causality-Driven_Representation_Learning_for_Generalizable_Medical_Image_Segmentation_CVPR_2026_paper.pdf
- Authors: Liang, Xusheng, Zhou, Lihua, Li, Nianxin, Xu, Miao, Song, Ziyang, Yi, Dong, Wu, Jinlin, Ma, Jiawei, Liu, Hongbin, Lei, Zhen, Luo, Jiebo
- Local PDF: not downloaded

## Linked summary

- [[summaries/2578 - Multimodal Causality-Driven Representation Learning for Generalizable Medical Image Segmentation]]

## Concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Vision-Language Models (VLMs), such as CLIP, have demonstrated remarkable zero-shot capabilities in
various computer vision tasks. However, their application to medical imaging remains challenging due
to the high variability and complexity of medical data. Specifically, medical images often exhibit
significant domain shifts caused by various confounders, including equipment differences, procedure
artifacts, and imaging modes, which can lead to poor generalization when models are applied to
unseen domains. To address this limitation, we propose Multimodal Causal-Driven Representation
Learning (MCDRL), a novel framework that integrates causal inference with the VLM to tackle domain
generalization in medical image segmentation. MCDRL is implemented in two steps: first, it leverages
CLIP's cross-modal capabilities to identify candidate lesion regions and construct a confounder
dictionary through text prompts, specifically designed to represent domain-specific variations;
second, it trains a causal intervention network that utilizes this dictionary to identify and
eliminate the influence of these domain-specific variations while preserving the anatomical
structural information critical for segmentation tasks. Extensive experiments demonstrate that MCDRL
consistently outperforms competing methods, yielding superior segmentation accuracy and exhibiting
robust generalizability.

