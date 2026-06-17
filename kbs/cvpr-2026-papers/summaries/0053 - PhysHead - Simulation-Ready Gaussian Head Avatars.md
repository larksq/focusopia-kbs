---
doc_type: short
full_text: sources/0053 - PhysHead - Simulation-Ready Gaussian Head Avatars.md
---

# 0053. PhysHead: Simulation-Ready Gaussian Head Avatars

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhysHead: Simulation-Ready Gaussian Head Avatars
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kabadayi_PhysHead_Simulation-Ready_Gaussian_Head_Avatars_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kabadayi_PhysHead_Simulation-Ready_Gaussian_Head_Avatars_CVPR_2026_paper.pdf

## Abstract-backed summary

Realistic digital avatars require expressive and dynamic hair motion; however, most existing head
avatar methods assume rigid hair movement. These methods often fail to disentangle hair from the
head, representing it as a simple outer shell and failing to capture its natural volumetric
behavior. In this paper, we address these limitations by introducing PhysHead, a hybrid
representation for animatable head avatars with realistic hair dynamics learned from multiview
video. At the core is a 3D Gaussian-based layered representation of the head. Our approach combines
a 3D parametric mesh for the head with strand-based hair, which can be directly simulated using
physics engines. For the appearance model, we employ Gaussian primitives attached to both the head
mesh and hair segments. This representation enables the creation of photorealistic head avatars with
dynamic hair behavior, such as wind-blown motion, overcoming the constraints of rigid hair in
existing methods. However, these animation capabilities also require new training schemes. In
particular, we propose the use of VLM-based models to generate appearance of regions that are
occluded in the dynamic training sequences. In quantitative and qualitative studies, we demonstrate
the capabilities of the proposed model and compare it with existing baselines. We show that our
method can synthesize physically plausible hair motion besides expression and camera control. For
additional results and code, please refer to https://physhead.github.io

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/0053 - PhysHead - Simulation-Ready Gaussian Head Avatars]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kabadayi, Berna, Sklyarova, Vanessa, Zielonka, Wojciech, Thies, Justus, Pons-Moll, Gerard

