---
doc_type: short
full_text: sources/2894 - 3D-Aware Implicit Motion Control for View-Adaptive Human Video Generation.md
---

# 2894. 3D-Aware Implicit Motion Control for View-Adaptive Human Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** 3D-Aware Implicit Motion Control for View-Adaptive Human Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fang_3D-Aware_Implicit_Motion_Control_for_View-Adaptive_Human_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fang_3D-Aware_Implicit_Motion_Control_for_View-Adaptive_Human_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing methods for human motion control in video generation typically rely on either 2D poses or
explicit 3D parametric models (e.g., SMPL) as control signals. However, 2D poses rigidly bind motion
to the driving viewpoint, precluding novel-view synthesis. Explicit 3D models, though structurally
informative, suffer from inherent inaccuracies (e.g., depth ambiguity and inaccurate dynamics)
which, when used as a strong constraint, override the powerful intrinsic 3D awareness of large-scale
video generators. In this work, we revisit motion control from a 3D-aware perspective, advocating
for an implicit, view-agnostic motion representation that naturally aligns with the generator's
spatial priors rather than depending on externally reconstructed constraints. We introduce 3DiMo,
which jointly trains a motion encoder with a pretrained video generator to distill driving frames
into compact, view-agnostic motion tokens, injected semantically via cross-attention. To foster 3D
awareness, we train with view-rich supervision--single-view, multi-view, and moving-camera
videos--forcing motion consistency across diverse viewpoints. Additionally, we use auxiliary
geometric supervision that leverages SMPL only for early initialization and is annealed to zero,
enabling the model to transition from external 3D guidance to learning genuine 3D spatial motion
understanding from the data and the generator's priors. Experiments confirm that 3DiMo faithfully
reproduces driving motions with flexible, text-driven camera control, significantly surpassing
existing methods in both motion fidelity and visual quality.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2894 - 3D-Aware Implicit Motion Control for View-Adaptive Human Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fang, Zhixue, He, Xu, Tang, Songlin, Zhang, Haoxian, Li, Qingfeng, Liu, Xiaoqiang, Wan, Pengfei, Gai, Kun

