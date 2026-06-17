---
doc_type: source
venue: CVPR 2026
paper_index: 4052
---

# 4052. UniRain: Unified Image Deraining with RAG-based Dataset Distillation and Multi-objective Reweighted Optimization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_UniRain_Unified_Image_Deraining_with_RAG-based_Dataset_Distillation_and_Multi-objective_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_UniRain_Unified_Image_Deraining_with_RAG-based_Dataset_Distillation_and_Multi-objective_CVPR_2026_paper.pdf
- Authors: Yang, Qianfeng, Guan, Qiyuan, Chen, Xiang, Jin, Jiyu, Jin, Guiyue, Dong, Jiangxin
- Local PDF: not downloaded

## Linked summary

- [[summaries/4052 - UniRain - Unified Image Deraining with RAG-based Dataset Distillation and Multi-objective Reweighted Optimization]]

## Concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]

## Abstract

Despite significant progress has been made in image deraining, we note that most existing methods
are often developed for only specific types of rain degradation and fail to generalize across
diverse real-world rainy scenes. How to effectively model different rain degradations within a
universal framework is important for real-world image deraining. In this paper, we propose UniRain,
an effective unified image deraining framework capable of restoring images degraded by rain streak
and raindrop under both daytime and nighttime conditions. To better enhance unified model
generalization, we construct an intelligent retrieval augmented generation (RAG)-based dataset
distillation pipeline that selects high-quality training samples from all public deraining datasets
for better mixed training. Furthermore, we incorporate a simple yet effective multi-objective
reweighted optimization strategy into the asymmetric mixture-of-experts (MoE) architecture to
facilitate consistent performance and improve robustness across diverse scenes. Extensive
experiments show that our framework performs favorably against the state-of-the-art models on our
proposed benchmarks and multiple public datasets.

