---
doc_type: short
full_text: sources/0385 - RetimeGS - Continuous-Time Reconstruction of 4D Gaussian Splatting.md
---

# 0385. RetimeGS: Continuous-Time Reconstruction of 4D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** RetimeGS: Continuous-Time Reconstruction of 4D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_RetimeGS_Continuous-Time_Reconstruction_of_4D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_RetimeGS_Continuous-Time_Reconstruction_of_4D_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Temporal retiming, the ability to reconstruct and render dynamic scenes at arbitrary timestamps, is
crucial for applications such as slow-motion playback, temporal editing, and post-production.
However, most existing 4D Gaussian Splatting (4DGS) methods overfit at discrete frame indices but
struggle to represent continuous-time frames, leading to ghosting artifacts when interpolating
between timestamps. We identify this limitation as a form of temporal aliasing and propose RetimeGS,
a simple yet effective 4DGS representation that explicitly defines the temporal behavior of the 3D
Gaussian and mitigates temporal aliasing. To achieve smooth and consistent interpolation, we
incorporate optical flow-guided initialization and supervision, triple-rendering supervision, and
other targeted strategies. Together, these components enable ghost-free, temporally coherent
rendering even under large motions. Experiments on datasets featuring fast motion, non-rigid
deformation, and severe occlusions demonstrate that RetimeGS achieves superior quality and coherence
over state-of-the-art methods.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/0385 - RetimeGS - Continuous-Time Reconstruction of 4D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xuezhen, Ma, Li, Shen, Yulin, Wang, Zeyu, Sander, Pedro V.

