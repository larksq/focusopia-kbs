---
doc_type: source
venue: CVPR 2026
paper_index: 3597
---

# 3597. MoRE: 3D Visual Geometry Reconstruction Meets Mixture-of-Experts

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_MoRE_3D_Visual_Geometry_Reconstruction_Meets_Mixture-of-Experts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_MoRE_3D_Visual_Geometry_Reconstruction_Meets_Mixture-of-Experts_CVPR_2026_paper.pdf
- Authors: Gao, Jingnan, Wang, Zhe, Fang, Xianze, Ren, Xingyu, Chen, Zhuo, Liu, Shengqi, Cheng, Yuhao, Lyu, Jiangjing, Yang, Xiaokang, Yan, Yichao
- Local PDF: not downloaded

## Linked summary

- [[summaries/3597 - MoRE - 3D Visual Geometry Reconstruction Meets Mixture-of-Experts]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Recent advances in language and vision have demonstrated that scaling up model capacity consistently
improves performance across diverse tasks.In 3D visual geometry reconstruction, large-scale training
has likewise proven effective for learning versatile representations.However, further scaling of 3D
models is challenging due to the complexity of geometric supervision and the diversity of 3D data.
To overcome these limitations, we propose MoRE, a dense 3D visual foundation model based on a
Mixture-of-Experts (MoE) architecture that dynamically routes features to task-specific experts,
allowing them to specialize in complementary data aspects and enhance both scalability and
adaptability.Aiming to improve robustness under real-world conditions, MoRE incorporates a
confidence-based depth refinement module that stabilizes and refines geometric estimation.In
addition, it integrates dense semantic features with globally aligned 3D backbone representations
for high-fidelity surface normal prediction.MoRE is further optimized with tailored loss functions
to ensure robust learning across diverse inputs and multiple geometric tasks.Extensive experiments
demonstrate that MoRE achieves state-of-the-art performance across multiple benchmarks and supports
effective downstream applications without extra computation.

