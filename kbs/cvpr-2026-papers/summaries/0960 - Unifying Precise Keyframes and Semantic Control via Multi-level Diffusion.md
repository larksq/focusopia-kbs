---
doc_type: short
full_text: sources/0960 - Unifying Precise Keyframes and Semantic Control via Multi-level Diffusion.md
---

# 0960. Unifying Precise Keyframes and Semantic Control via Multi-level Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unifying Precise Keyframes and Semantic Control via Multi-level Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Unifying_Precise_Keyframes_and_Semantic_Control_via_Multi-level_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Unifying_Precise_Keyframes_and_Semantic_Control_via_Multi-level_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-conditioned human motion in-betweening leverages keyframes for spatio-temporal control, with
text providing high-level semantic guidance for the transitions. However, existing methods are
unable to establish a coherent alignment between textual semantics and the spatio-temporal
constraints provided by keyframes, often resulting in insufficiently constrained motions with
unintended behavior. Moreover, they struggle with precise spatial control, often generating motions
that deviate from keyframe constraints. To address these issues, we propose a multi-level diffusion
framework that integrates textual semantics with implicit cues from keyframe sequences to modulate
global motion dynamics, while leveraging individual keyframes to guide local transitions around
them. During inference, to ensure strict keyframe adherence, we propose a novel trajectory
refinement strategy that adjusts the root positions of the generated motion, followed by diffusion
imputation to refine the poses of the generated keyframes. Additionally, our framework enables
semantics-preserving motion editing, allowing for plausible modifications while retaining the
original motion semantics. Extensive experiments demonstrate that our method generates high-quality
motions that strictly satisfy keyframe constraints while achieving precise semantic alignment.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0960 - Unifying Precise Keyframes and Semantic Control via Multi-level Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Linjun, Yu, Jiejia, Jin, Leyang, Wang, He, Zheng, Bowen, Yang, Xu, Jiang, Hao, Xia, Fei, Ling, Fei, Deng, Jun, Jin, Xiaogang

