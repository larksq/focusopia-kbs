---
doc_type: short
full_text: sources/2692 - Self-supervised Dynamic Heterogeneous Degradation Modeling for Unified Zero-Shot Image Restoration.md
---

# 2692. Self-supervised Dynamic Heterogeneous Degradation Modeling for Unified Zero-Shot Image Restoration

**Source type:** CVPR 2026 accepted paper
**Paper title:** Self-supervised Dynamic Heterogeneous Degradation Modeling for Unified Zero-Shot Image Restoration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_Self-supervised_Dynamic_Heterogeneous_Degradation_Modeling_for_Unified_Zero-Shot_Image_Restoration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_Self-supervised_Dynamic_Heterogeneous_Degradation_Modeling_for_Unified_Zero-Shot_Image_Restoration_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-shot image restoration provides a flexible way to handle diverse degradations without
task-specific training. However, existing methods typically rely on stacked layers or pre-trained
features to enhance degradation expression, while overlooking physically consistent priors. The
insufficient degradation prompts impose the heavy training burden and high sampling costs during
zero-shot diffusion. Moreover, the fixed inference trajectory often collapses to suboptimal
solutions under complex corruptions. We observe that heterogeneous degradations can be
reparameterized into a minimal set of physically coherent parameters for compact representation.
Based on this insight, we first propose a unified physical zero-shot image restoration (UP-ZeroIR)
framework that explicitly models heterogeneous degradations into a homogeneous all-in-one
distribution. The distribution can be optimized directly in the latent space, enabling principled
solution exploration and effective prompt adaptation. Besides, we introduce a dynamic
quality-refinement strategy that adaptively adjusts the diffusion trajectory for robust globally
optimal convergence. Extensive experiments demonstrate that our method achieves state-of-the-art
performance across both single and mixed degradations. Our code is available at
https://github.com/yangjinglyy/UP-ZeroIR.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2692 - Self-supervised Dynamic Heterogeneous Degradation Modeling for Unified Zero-Shot Image Restoration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, XiaoWan, Yang, Jing, Liu, HeNan, Li, HuaQiu, Xu, Mai

