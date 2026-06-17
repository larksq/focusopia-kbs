---
doc_type: short
full_text: sources/0648 - DreamStereo - Towards Real-Time Stereo Inpainting for HD Videos.md
---

# 0648. DreamStereo: Towards Real-Time Stereo Inpainting for HD Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** DreamStereo: Towards Real-Time Stereo Inpainting for HD Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_DreamStereo_Towards_Real-Time_Stereo_Inpainting_for_HD_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_DreamStereo_Towards_Real-Time_Stereo_Inpainting_for_HD_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

Stereo video inpainting, which aims to fill the occluded regions of warped videos with visually
coherent content while maintaining temporal consistency, remains a challenging open problem. The
regions to be filled are scattered along object boundaries and occupy only a small fraction of each
frame, leading to two key challenges. First, existing approaches perform poorly on such tasks due to
the scarcity of high-quality stereo inpainting datasets, which limits their ability to learn
effective inpainting priors. Second, these methods apply equal processing to all regions of the
frame, even though most pixels require no modification, resulting in substantial redundant
computation. To address these issues, we introduce three interconnected components. We first propose
Gradient-Aware Parallax Warping (GAPW), which leverages backward warping and the gradient of the
coordinate mapping function to obtain continuous edges and smooth occlusion regions. Then, a
Parallax-Based Dual Projection (PBDP) strategy is introduced, which incorporates GAPW to produce
geometrically consistent stereo inpainting pairs and accurate occlusion masks without requiring
stereo videos. Finally, we present Sparsity-Aware Stereo Inpainting (SASI), which reduces over 70%
of redundant tokens, achieving a 10.7xspeedup during diffusion inference and delivering results
comparable to its full-computation counterpart, enabling real-time processing of HD (768x1280)
videos at 25\,FPS on a single A100 GPU.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]

## Source note

- [[sources/0648 - DreamStereo - Towards Real-Time Stereo Inpainting for HD Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Yuan, Zhao, Sijie, Cheng, Jing, Xu, Hao, Jiao, Shaohui

