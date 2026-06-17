---
doc_type: short
full_text: sources/1493 - GLINT - Modeling Scene-Scale Transparency via Gaussian Radiance Transport.md
---

# 1493. GLINT: Modeling Scene-Scale Transparency via Gaussian Radiance Transport

**Source type:** CVPR 2026 accepted paper
**Paper title:** GLINT: Modeling Scene-Scale Transparency via Gaussian Radiance Transport
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Na_GLINT_Modeling_Scene-Scale_Transparency_via_Gaussian_Radiance_Transport_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Na_GLINT_Modeling_Scene-Scale_Transparency_via_Gaussian_Radiance_Transport_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/layered-image-decomposition|Layered Image Decomposition]]

## Source note

- [[sources/1493 - GLINT - Modeling Scene-Scale Transparency via Gaussian Radiance Transport]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Na, Youngju, Yun, Jaeseong, Ryu, Soohyun, Kim, Hyunsu, Yoon, Sung-Eui, Yeon, Suyong

