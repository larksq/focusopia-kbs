---
doc_type: short
full_text: sources/0133 - OSA - Echocardiography Video Segmentation via Orthogonalized State Update and Anatomical Prior-aware Feature Enhancement.md
---

# 0133. OSA: Echocardiography Video Segmentation via Orthogonalized State Update and Anatomical Prior-aware Feature Enhancement

**Source type:** CVPR 2026 accepted paper
**Paper title:** OSA: Echocardiography Video Segmentation via Orthogonalized State Update and Anatomical Prior-aware Feature Enhancement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_OSA_Echocardiography_Video_Segmentation_via_Orthogonalized_State_Update_and_Anatomical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_OSA_Echocardiography_Video_Segmentation_via_Orthogonalized_State_Update_and_Anatomical_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate and temporally consistent segmentation of the left ventricle from echocardiography videos
is essential for estimating the ejection fraction and assessing cardiac function. However, modeling
spatiotemporal dynamics remains difficult due to severe speckle noise and rapid non-rigid
deformations. Existing linear recurrent models offer efficient in-context associative recall for
temporal tracking, but rely on unconstrained state updates, which cause progressive singular value
decay in the state matrix, a phenomenon known as rank collapse, resulting in anatomical details
being overwhelmed by noise. To address this, we propose OSA, a framework that constrains the state
evolution on the Stiefel manifold. We introduce the Orthogonalized State Update (OSU) mechanism,
which formulates the memory evolution as Euclidean projected gradient descent on the Stiefel
manifold to prevent rank collapse and maintain stable temporal transitions. Furthermore, an
Anatomical Prior-aware Feature Enhancement module explicitly separates anatomical structures from
speckle noise through a physics-driven process, providing the temporal tracker with noise-resilient
structural cues. Comprehensive experiments on the CAMUS and EchoNet-Dynamic datasets show that OSA
achieves state-of-the-art segmentation accuracy and temporal stability, while maintaining real-time
inference efficiency for clinical deployment. Codes are available at
https://github.com/wangrui2025/OSA.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/0133 - OSA - Echocardiography Video Segmentation via Orthogonalized State Update and Anatomical Prior-aware Feature Enhancement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Rui, Wu, Huisi, Qin, Jing

