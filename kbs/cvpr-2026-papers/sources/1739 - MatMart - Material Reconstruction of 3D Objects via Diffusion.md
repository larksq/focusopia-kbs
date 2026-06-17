---
doc_type: source
venue: CVPR 2026
paper_index: 1739
---

# 1739. MatMart: Material Reconstruction of 3D Objects via Diffusion

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_MatMart_Material_Reconstruction_of_3D_Objects_via_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_MatMart_Material_Reconstruction_of_3D_Objects_via_Diffusion_CVPR_2026_paper.pdf
- Authors: Wu, Xiuchao, Zhu, Pengfei, Lyu, Jiangjing, Liu, Xinguo, Guo, Jie, Guo, Yanwen, Xu, Weiwei, Lyu, Chengfei
- Local PDF: not downloaded

## Linked summary

- [[summaries/1739 - MatMart - Material Reconstruction of 3D Objects via Diffusion]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/material-generation|Material Generation]]
- [[concepts/material-reconstruction|Material Reconstruction]]

## Abstract

Applying diffusion models to physically-based material estimation and generation has recently gained
prominence. In this paper, we propose MatMart, a novel material reconstruction framework for 3D
objects, offering the following advantages. First, MatMart adopts a two-stage reconstruction,
starting with accurate material prediction from inputs and followed by prior-guided material
generation for unobserved views, yielding high-fidelity results. Second, by utilizing progressive
inference alongside the proposed view-material cross-attention (VMCA), MatMart enables
reconstruction from an arbitrary number of input images, demonstrating strong scalability and
flexibility. Finally, MatMart achieves both material prediction and generation capabilities through
end-to-end optimization of a single diffusion model, without relying on additional pre-trained
models, thereby exhibiting enhanced stability across various types of objects. Extensive experiments
demonstrate that MatMart achieves superior performance in material reconstruction compared to
existing methods.

