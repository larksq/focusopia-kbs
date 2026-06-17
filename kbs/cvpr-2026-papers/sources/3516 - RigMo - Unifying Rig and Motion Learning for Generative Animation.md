---
doc_type: source
venue: CVPR 2026
paper_index: 3516
---

# 3516. RigMo: Unifying Rig and Motion Learning for Generative Animation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_RigMo_Unifying_Rig_and_Motion_Learning_for_Generative_Animation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_RigMo_Unifying_Rig_and_Motion_Learning_for_Generative_Animation_CVPR_2026_paper.pdf
- Authors: Zhang, Hao, Luo, Jiahao, Wan, Bohui, Zhao, Yizhou, Li, Zongrui, Vasilkovsky, Michael, Wang, Chaoyang, Wang, Jian, Ahuja, Narendra, Zhou, Bing
- Local PDF: not downloaded

## Linked summary

- [[summaries/3516 - RigMo - Unifying Rig and Motion Learning for Generative Animation]]

## Concepts

- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Despite significant progress in 4D generation, rig and motion--the core structural and dynamic
components of animation--are typically modeled as separate problems. Existing pipelines rely on
ground-truth skeletons and skinning weights for motion generation and treat auto-rigging as an
independent process, undermining scalability and interpretability. We present RigMo, a unified
generative framework that jointly learns rig and motion directly from raw mesh sequences, without
any human-provided rig annotations. RigMo encodes per-vertex deformations into two compact latent
spaces: a rig latent that decodes into explicit Gaussian bones and skinning weights, and a motion
latent that produces time-varying SE(3) transformations. Together, these outputs define an
animatable mesh with explicit structure and coherent motion, enabling feed-forward rig and motion
inference for deformable objects. Beyond unified rig-motion discovery, we introduce a Motion-DiT
model operating in RigMo's latent space and demonstrate that these structure-aware latents can
naturally support downstream motion generation tasks. Experiments on DeformingThings4D,
Objaverse-XL, and TrueBones demonstrate that RigMo learns smooth, interpretable, and physically
plausible rigs, while achieving superior reconstruction and category-level generalization compared
to existing auto-rigging and deformation baselines. RigMo establishes a new paradigm for unified,
structure-aware, and scalable dynamic 3D modeling

