---
doc_type: short
full_text: sources/0151 - AniMimic - Imitating 3D Animation from Video Priors.md
---

# 0151. AniMimic: Imitating 3D Animation from Video Priors

**Source type:** CVPR 2026 accepted paper
**Paper title:** AniMimic: Imitating 3D Animation from Video Priors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_AniMimic_Imitating_3D_Animation_from_Video_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_AniMimic_Imitating_3D_Animation_from_Video_Priors_CVPR_2026_paper.pdf

## Abstract-backed summary

Creating realistic 3D animation remains a time-consuming and expertise-dependent process, requiring
manual rigging, keyframing, and fine-tuning of complex motions. Meanwhile, video diffusion models
have recently demonstrated remarkable 2D motion imagination, generating dynamic and visually
coherent motion from text or image prompts. However, their outputs lack explicit 3D structure and
cannot be directly used for animation or simulation. We present AniMimic, a framework that animates
static 3D meshes using motion priors learned from video diffusion models. Starting from an input
mesh, AniMimic synthesizes a monocular animation video, automatically constructs a skeleton with
skinning weights, and refines its joint parameters through differentiable rendering and video-based
supervision. To further enhance realism, we integrate a differentiable simulation module that
refines mesh deformation through physically grounded soft-tissue dynamics. Our method bridges the
creativity of video diffusion and the structural control of 3D rigged animation, producing
physically plausible, temporally coherent, and artist-editable motion sequences that integrate
seamlessly into standard animation pipelines.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/0151 - AniMimic - Imitating 3D Animation from Video Priors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Tianyi, Chen, Yunuo, Guo, Yaowei, Yang, Yin, Zhou, Bolei, Terzopoulos, Demetri, Jiang, Ying, Jiang, Chenfanfu

