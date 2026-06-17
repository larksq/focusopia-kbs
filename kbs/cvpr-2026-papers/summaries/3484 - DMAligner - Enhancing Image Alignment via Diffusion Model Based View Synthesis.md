---
doc_type: short
full_text: sources/3484 - DMAligner - Enhancing Image Alignment via Diffusion Model Based View Synthesis.md
---

# 3484. DMAligner: Enhancing Image Alignment via Diffusion Model Based View Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** DMAligner: Enhancing Image Alignment via Diffusion Model Based View Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_DMAligner_Enhancing_Image_Alignment_via_Diffusion_Model_Based_View_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_DMAligner_Enhancing_Image_Alignment_via_Diffusion_Model_Based_View_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Image alignment is a fundamental task in computer vision with broad applications. Existing methods
predominantly employ optical flow-based image warping. However, this technique is susceptible to
common challenges such as occlusions and illumination variations, leading to degraded alignment
visual quality and compromised accuracy in downstream tasks. In this paper, we present DMAligner, a
diffusion-based framework for image alignment through alignment-oriented view synthesis. DMAligner
is crafted to tackle the challenges in image alignment from a new perspective, employing a
generation-based solution that showcases strong capabilities and avoids the problems associated with
flow-based image warping. Specifically, we propose a Dynamics-aware Diffusion Training approach for
learning conditional image generation, synthesizing a novel view for image alignment. This
incorporates a Dynamics-aware Mask Producing (DMP) module to adaptively distinguish dynamic
foreground regions from static backgrounds, enabling the diffusion model to more effectively handle
challenges that classical methods struggle to solve. Furthermore, we develop the Dynamic Scene Image
Alignment (DSIA) dataset using Blender, which includes 1,033 indoor and outdoor scenes with over 30K
image pairs tailored for image alignment. Extensive experimental results demonstrate the superiority
of the proposed approach on DSIA benchmarks, as well as on a series of widely-used video datasets
for qualitative comparisons. Our code is available at https://github.com/boomluo02/DMAligner.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3484 - DMAligner - Enhancing Image Alignment via Diffusion Model Based View Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Xinglong, Luo, Ao, Wang, Zhengning, Yang, Yueqi, Feng, Chaoyu, Lei, Lei, Zeng, Bing, Liu, Shuaicheng

