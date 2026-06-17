---
doc_type: short
full_text: sources/3515 - VDFE - Difference-Aware 3D Scene Editing with Non-Intrusive Video Diffusion Priors for Multi-View Consistency and Efficiency.md
---

# 3515. VDFE: Difference-Aware 3D Scene Editing with Non-Intrusive Video Diffusion Priors for Multi-View Consistency and Efficiency

**Source type:** CVPR 2026 accepted paper
**Paper title:** VDFE: Difference-Aware 3D Scene Editing with Non-Intrusive Video Diffusion Priors for Multi-View Consistency and Efficiency
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_VDFE_Difference-Aware_3D_Scene_Editing_with_Non-Intrusive_Video_Diffusion_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_VDFE_Difference-Aware_3D_Scene_Editing_with_Non-Intrusive_Video_Diffusion_Priors_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-driven 3D editing, enabled by advancements in 3D reconstruction techniques such as NeRF and 3D
Gaussian Splatting, aims to provide intuitive scene customization. However, existing methods
frequently exhibit limitations in controllability and consistency. To address these shortcomings, we
propose VDFE, a difference-aware 3D scene editing method based on non-intrusive utilization of
pre-trained video diffusion priors, which integrates Optimal Control Guided Flow Editing (FlowOCE),
Decoupled Flow Difference (DFD), and Difference-Aware Gaussians Editing (DAGE) modules.
Specifically, FlowOCE treats the editing process as an optimal control problem, optimizing a
noise-free editing trajectory to minimize unintended modifications in non-target regions and
generating results with multi-view consistency and smooth transitions; DFD innovatively achieves
more precise localization of editing regions compared to cross-attention mechanisms by analyzing
flow differences, which supplies priors for the subsequent optimization process; and DAGE leverages
precise localization to selectively update 3D Gaussians for efficient and precise refinement.
Extensive experiments demonstrate that our method significantly outperforms existing methods in both
qualitative and quantitative evaluations, achieving state-of-the-art (SOTA) performance.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3515 - VDFE - Difference-Aware 3D Scene Editing with Non-Intrusive Video Diffusion Priors for Multi-View Consistency and Efficiency]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Chao, Liu, Fang, Li, Shuo, Liu, Yang, Wang, Jiahao, Huang, Xinyan, Li, Lingling, Chen, Puhua, Liu, Xu, Ma, Wenping, Yu, Siqi

