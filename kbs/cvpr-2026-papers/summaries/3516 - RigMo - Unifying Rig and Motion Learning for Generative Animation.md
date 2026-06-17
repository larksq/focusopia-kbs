---
doc_type: short
full_text: sources/3516 - RigMo - Unifying Rig and Motion Learning for Generative Animation.md
---

# 3516. RigMo: Unifying Rig and Motion Learning for Generative Animation

**Source type:** CVPR 2026 accepted paper
**Paper title:** RigMo: Unifying Rig and Motion Learning for Generative Animation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_RigMo_Unifying_Rig_and_Motion_Learning_for_Generative_Animation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_RigMo_Unifying_Rig_and_Motion_Learning_for_Generative_Animation_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/3516 - RigMo - Unifying Rig and Motion Learning for Generative Animation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Hao, Luo, Jiahao, Wan, Bohui, Zhao, Yizhou, Li, Zongrui, Vasilkovsky, Michael, Wang, Chaoyang, Wang, Jian, Ahuja, Narendra, Zhou, Bing

