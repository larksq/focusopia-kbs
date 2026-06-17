---
doc_type: short
full_text: sources/3312 - IntrinsicWeather - Controllable Weather Editing in Intrinsic Space.md
---

# 3312. IntrinsicWeather: Controllable Weather Editing in Intrinsic Space

**Source type:** CVPR 2026 accepted paper
**Paper title:** IntrinsicWeather: Controllable Weather Editing in Intrinsic Space
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_IntrinsicWeather_Controllable_Weather_Editing_in_Intrinsic_Space_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_IntrinsicWeather_Controllable_Weather_Editing_in_Intrinsic_Space_CVPR_2026_paper.pdf

## Abstract-backed summary

We present IntrinsicWeather, a diffusion-based framework for controllable weather editing in
intrinsic space. Our framework includes two components based on diffusion priors: an inverse
renderer that estimates material properties, scene geometry, and lighting as intrinsic maps from an
input image, and a forward renderer that utilizes these geometry and material maps along with a text
prompt that describes specific weather conditions to generate a final image. The intrinsic maps
enhance controllability compared to traditional pixel-space editing approaches. We propose an
intrinsic map-aware attention mechanism that improves spatial correspondence and decomposition
quality in large outdoor scenes. For forward rendering, we leverage CLIP-space interpolation of
weather prompts to achieve fine-grained weather control. We also introduce a synthetic and a
real-world dataset, containing 38k and 18k images under various weather conditions, each with
intrinsic map annotations. IntrisicWeather outperforms state-of-the-art pixel-space editing
approaches, weather restoration methods, and rendering-based methods, showing promise for downstream
tasks such as autonomous driving, enhancing the robustness of detection and segmentation in
challenging weather scenarios.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/3312 - IntrinsicWeather - Controllable Weather Editing in Intrinsic Space]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Yixin, Zhu, Zuo-Liang, Yang, Jian, Hašan, Miloš, Xie, Jin, Wang, Beibei

