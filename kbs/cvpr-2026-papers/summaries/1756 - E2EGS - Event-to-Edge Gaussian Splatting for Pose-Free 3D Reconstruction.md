---
doc_type: short
full_text: sources/1756 - E2EGS - Event-to-Edge Gaussian Splatting for Pose-Free 3D Reconstruction.md
---

# 1756. E2EGS: Event-to-Edge Gaussian Splatting for Pose-Free 3D Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** E2EGS: Event-to-Edge Gaussian Splatting for Pose-Free 3D Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_E2EGS_Event-to-Edge_Gaussian_Splatting_for_Pose-Free_3D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_E2EGS_Event-to-Edge_Gaussian_Splatting_for_Pose-Free_3D_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

The emergence of neural radiance fields (NeRF) and 3D Gaussian splatting (3DGS) has advanced novel
view synthesis (NVS). These methods, however, require high-quality RGB inputs and accurate
corresponding poses, limiting robustness under real-world conditions such as fast camera motion or
adverse lighting. Event cameras, which capture brightness changes at each pixel with high temporal
resolution and wide dynamic range, enable precise sensing of dynamic scenes and offer a promising
solution. However, existing event-based NVS methods either assume known poses or rely on depth
estimation models that are bounded by their initial observations, failing to generalize as the
camera traverses previously unseen regions. We present E2EGS, a pose-free framework operating solely
on event streams. Our key insight is that edge information provides rich structural cues essential
for accurate trajectory estimation and high-quality NVS. To extract edges from noisy event streams,
we exploit the distinct spatio-temporal characteristics of edges and non-edge regions. The event
camera's movement induces consistent events along edges, while non-edge regions produce sparse
noise. We leverage this through a patch-based temporal coherence analysis that measures local
variance to extract edges while robustly suppressing noise. The extracted edges guide
structure-aware Gaussian initialization and enable edge-weighted losses throughout initialization,
tracking, and bundle adjustment. Extensive experiments on both synthetic and real datasets
demonstrate that E2EGS achieves superior reconstruction quality and trajectory accuracy,
establishing a fully pose-free paradigm for event-based 3D reconstruction.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/pose-free-3d-reconstruction|Pose-Free 3D Reconstruction]]

## Source note

- [[sources/1756 - E2EGS - Event-to-Edge Gaussian Splatting for Pose-Free 3D Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Yunsoo, Sung, Changki, Hong, Dasol, Myung, Hyun

