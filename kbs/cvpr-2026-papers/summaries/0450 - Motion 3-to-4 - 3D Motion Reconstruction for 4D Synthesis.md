---
doc_type: short
full_text: sources/0450 - Motion 3-to-4 - 3D Motion Reconstruction for 4D Synthesis.md
---

# 0450. Motion 3-to-4: 3D Motion Reconstruction for 4D Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Motion 3-to-4: 3D Motion Reconstruction for 4D Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Motion_3-to-4_3D_Motion_Reconstruction_for_4D_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Motion_3-to-4_3D_Motion_Reconstruction_for_4D_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

We present Motion 3-to-4, a feed-forward framework for synthesising high-quality 4D dynamic objects
from a single monocular video and an optional 3D reference mesh. While recent advances have
significantly improved 2D, video, and 3D content generation, 4D synthesis remains difficult due to
limited training data and the inherent ambiguity of recovering geometry and motion from a monocular
viewpoint. Motion 3-to-4 addresses these challenges by decomposing 4D synthesis into static 3D shape
generation and motion reconstruction. Using a canonical reference mesh, our model learns a compact
motion latent representation and predicts per-frame vertex trajectories to recover complete,
temporally coherent geometry. A scalable frame-wise transformer further enables robustness to
varying sequence lengths. Evaluations on both standard benchmarks and a new dataset with accurate
ground-truth geometry show that Motion 3-to-4 delivers superior fidelity and spatial consistency
compared to prior work. Project page is available at https://motion3-to-4.github.io/.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]

## Source note

- [[sources/0450 - Motion 3-to-4 - 3D Motion Reconstruction for 4D Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Hongyuan, Chen, Xingyu, Xu, Zexiang, Chen, Anpei

