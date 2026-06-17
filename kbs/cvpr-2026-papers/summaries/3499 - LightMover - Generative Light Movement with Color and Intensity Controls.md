---
doc_type: short
full_text: sources/3499 - LightMover - Generative Light Movement with Color and Intensity Controls.md
---

# 3499. LightMover: Generative Light Movement with Color and Intensity Controls

**Source type:** CVPR 2026 accepted paper
**Paper title:** LightMover: Generative Light Movement with Color and Intensity Controls
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_LightMover_Generative_Light_Movement_with_Color_and_Intensity_Controls_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_LightMover_Generative_Light_Movement_with_Color_and_Intensity_Controls_CVPR_2026_paper.pdf

## Abstract-backed summary

We present LightMover, a framework for controllable light manipulation in single images that
leverages video diffusion priors to produce physically plausible illumination changes without
re-rendering the scene. We formulate light editing as a sequence-to-sequence prediction problem in
visual token space: given an image and light-control tokens, the model adjusts light position,
color, and intensity together with resulting reflections, shadows, and falloff from a single view.
This unified treatment of spatial (movement) and appearance (color, intensity) controls improves
both manipulation and illumination understanding. We further introduce an adaptive token-pruning
mechanism that preserves spatially informative tokens while compactly encoding non-spatial
attributes, reducing control sequence length by 41% while maintaining editing fidelity. To train our
framework, we construct a scalable rendering pipeline that generates large numbers of image pairs
across varied light positions, colors, and intensities while keeping the scene content consistent
with the original image. LightMover enables precise, independent control over light position, color,
and intensity, and achieves high PSNR and strong semantic consistency (DINO, CLIP) across different
tasks.

## Key concepts

- [[concepts/token-compression|Token Compression]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/3499 - LightMover - Generative Light Movement with Color and Intensity Controls]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Gengze, Wang, Tianyu, Kim, Soo Ye, Shu, Zhixin, Yu, Xin, Hold-Geoffroy, Yannick, Chaturvedi, Sumit, Wu, Qi, Lin, Zhe, Cohen, Scott

