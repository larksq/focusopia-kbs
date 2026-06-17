---
doc_type: short
full_text: sources/0177 - RT-Splatting - Joint Reflection-Transmission Modeling with Gaussian Splatting.md
---

# 0177. RT-Splatting: Joint Reflection-Transmission Modeling with Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** RT-Splatting: Joint Reflection-Transmission Modeling with Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_RT-Splatting_Joint_Reflection-Transmission_Modeling_with_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_RT-Splatting_Joint_Reflection-Transmission_Modeling_with_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) enables real-time novel view synthesis with high visual quality.
However, existing methods struggle with semi-transparent specular surfaces that exhibit both complex
reflections and clear transmission, often producing blurry reflections or overly occluded
transmission. To address this, we present RT-Splatting, a framework that disentangles each
Gaussian's geometric occupancy from its optical opacity. This factorization yields a unified
surface-volume scene representation with a single set of Gaussian primitives. Our hybrid renderer
interprets this representation both as a surface to capture high-frequency reflections and as a
volume to preserve clear transmission. To mitigate the ambiguity in jointly optimizing reflection
and transmission, we introduce Specular-Aware Gradient Gating, which suppresses misleading gradients
from highly specular regions into the transmission branch, effectively reducing distracting
floaters. Experiments on challenging semi-transparent scenes show that RT-Splatting achieves
state-of-the-art performance, delivering high-fidelity reflections and clear transmission with
real-time rendering. Moreover, our factorization naturally enables flexible scene editing. The
project page is available at https://sjj118.github.io/RT-Splatting.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/0177 - RT-Splatting - Joint Reflection-Transmission Modeling with Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Ji, Ying, Xianghua, Xing, Bowei, Guo, Ruohao, Yue, Wenzhen

