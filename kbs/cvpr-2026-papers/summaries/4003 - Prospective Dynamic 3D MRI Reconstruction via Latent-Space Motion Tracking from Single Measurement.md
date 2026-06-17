---
doc_type: short
full_text: sources/4003 - Prospective Dynamic 3D MRI Reconstruction via Latent-Space Motion Tracking from Single Measurement.md
---

# 4003. Prospective Dynamic 3D MRI Reconstruction via Latent-Space Motion Tracking from Single Measurement

**Source type:** CVPR 2026 accepted paper
**Paper title:** Prospective Dynamic 3D MRI Reconstruction via Latent-Space Motion Tracking from Single Measurement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Prospective_Dynamic_3D_MRI_Reconstruction_via_Latent-Space_Motion_Tracking_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Prospective_Dynamic_3D_MRI_Reconstruction_via_Latent-Space_Motion_Tracking_from_CVPR_2026_paper.pdf

## Abstract-backed summary

Prospective reconstruction is crucial in many clinical applications such as MRI-guided radiotherapy,
which demands accurate image reconstruction and fast motion estimation from currently acquired
measurements. However, prospective reconstruction remains challenging due to ultra-sparse sampling
and stringent latency requirements. In this work, we propose PDMR, an Prospective Dynamic 3D MRI
Reconstruction framework with latent-space motion tracking. Our core idea is to learn an efficient
and generalizable latent manifold of motion fields offline, enabling rapid online adaptation for
prospective reconstruction. Specifically, we parameterize the deformation vector fields (DVFs) on a
low-dimensional manifold, effectively reducing the search space for fast online adaptation, and
employ a tri-plane representation to achieve geometry-aware and memory-efficient encoding of 3D
motion. Experiments on both XCAT digital phantoms and in-house abdominal MRI datasets demonstrate
that PDMR achieves high-fidelity and temporally consistent reconstruction across multiple
prospective scenarios (Immediate and After-2min), outperforming state-of-the-art retrospective and
online methods. Our results suggest a promising pathway toward ultra-fast, motion-aware prospective
MRI reconstruction in clinical practice.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/4003 - Prospective Dynamic 3D MRI Reconstruction via Latent-Space Motion Tracking from Single Measurement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Lixuan, Liu, Zhongnan, Hamilton, Jesse, Balter, James M., Park, Jeong Joon, Shen, Liyue

