---
doc_type: source
venue: CVPR 2026
paper_index: 1493
---

# 1493. GLINT: Modeling Scene-Scale Transparency via Gaussian Radiance Transport

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Na_GLINT_Modeling_Scene-Scale_Transparency_via_Gaussian_Radiance_Transport_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Na_GLINT_Modeling_Scene-Scale_Transparency_via_Gaussian_Radiance_Transport_CVPR_2026_paper.pdf
- Authors: Na, Youngju, Yun, Jaeseong, Ryu, Soohyun, Kim, Hyunsu, Yoon, Sung-Eui, Yeon, Suyong
- Local PDF: not downloaded

## Linked summary

- [[summaries/1493 - GLINT - Modeling Scene-Scale Transparency via Gaussian Radiance Transport]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]

## Abstract

While 3D Gaussian splatting has emerged as a powerful paradigm, it fundamentally fails to model
transparency such as glass panels. The core challenge lies in decoupling the intertwined radiance
contributions from transparent interfaces and the transmitted geometry observed through the glass.
We present GLINT, a framework that models scene-scale transparency through explicit decomposed
Gaussian representation. GLINT reconstructs the primary interface and models reflected and
transmitted radiance separately, enabling consistent radiance transport. During optimization, GLINT
bootstraps transparency localization from geometry-separation cues induced by the decomposition,
together with geometry and material priors from a pre-trained video relighting model. Extensive
experiments demonstrate consistent improvements over prior methods for reconstructing complex
transparent scenes.

