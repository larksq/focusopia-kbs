---
doc_type: source
venue: CVPR 2026
paper_index: 51
---

# 0051. Hierarchical Enhancement of Semantic Priors for Disentangled Text-Driven Motion Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lv_Hierarchical_Enhancement_of_Semantic_Priors_for_Disentangled_Text-Driven_Motion_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lv_Hierarchical_Enhancement_of_Semantic_Priors_for_Disentangled_Text-Driven_Motion_Generation_CVPR_2026_paper.pdf
- Authors: Lv, Wenhan, Wang, Shaopan, Wu, Xiangyu, Hang, Tianchu, Jian, Zhongquan, Wu, Qingqiang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0051 - Hierarchical Enhancement of Semantic Priors for Disentangled Text-Driven Motion Generation]]

## Concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Text-to-motion generation aims to synthesize realistic and semantically aligned 3D human motions
from natural language descriptions. Existing diffusion-based methods often rely on isotropic latent
priors and shallow cross-modal supervision, which lead to semantic entanglement, limited
controllability, and poor interpretability. We propose HESP, a unified diffusion framework that
hierarchically enhances semantic priors for disentangled text-driven motion generation. At its core,
HESP introduces an Adaptive Gaussian Variational Autoencoder (AG-VAE) that structures the latent
motion manifold into multiple semantically coherent submanifolds, enabling interpretable and
controllable motion representations. To further bridge linguistic and kinematic semantics, we design
a Dynamic Cross-Modal Memory (DCMM) module for adaptive semantic fusion and a Hierarchical
Cross-Modal Attention (HCA) mechanism to capture multi-level text-motion correspondences. Extensive
experiments on HumanML3D and KIT-ML demonstrate that HESP consistently outperforms state-of-the-art
baselines such as SALAD, MoMask, and MDM, achieving improvement while maintaining higher diversity
and physical plausibility. Moreover, the structured latent space of HESP provides interpretable
clusters that reveal clear semantic boundaries among different motion categories.

