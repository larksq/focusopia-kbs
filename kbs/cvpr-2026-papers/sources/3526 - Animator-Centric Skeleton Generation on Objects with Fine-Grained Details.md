---
doc_type: source
venue: CVPR 2026
paper_index: 3526
---

# 3526. Animator-Centric Skeleton Generation on Objects with Fine-Grained Details

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Animator-Centric_Skeleton_Generation_on_Objects_with_Fine-Grained_Details_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Animator-Centric_Skeleton_Generation_on_Objects_with_Fine-Grained_Details_CVPR_2026_paper.pdf
- Authors: Sun, Mingze, Zeng, Cheng, Pei, Jiansong, Chen, Junhao, Song, Chaoyue, Wang, Shaohui, Chang, Tianyuan, Huang, Bin, Zeng, Zijiao, Huang, Ruqi
- Local PDF: not downloaded

## Linked summary

- [[summaries/3526 - Animator-Centric Skeleton Generation on Objects with Fine-Grained Details]]

## Concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Skeleton generation is essential for animating 3D assets, but current deep learning methods remain
limited: they cannot handle the growing structural complexity of modern models and offer minimal
controllability, creating a major bottleneck for real-world animation workflows. To address this, we
propose an animator-centric SG framework that achieves high-quality skeleton prediction on complex
inputs while providing intuitive control handles. Our contributions are threefold. First, we curate
a large-scale dataset of 82,633 rigged meshes with diverse and complicated structures. Second, we
introduce a novel semantic-aware tokenization scheme for auto-regressive modeling. This scheme
effectively complements purely geometric prior methods by subdividing bones into semantically
meaningful groups, thereby enhancing robustness to structural complexity and enabling a key control
mechanism. Third, we design a learnable density interval module that allows animators to exert soft,
direct control over bone density. Extensive experiments demonstrate that our framework not only
generates high-quality skeletons for challenging inputs but also successfully fulfills two critical
requirements from professional animators. Our work paves the way for more flexible and efficient
animation pipelines.

