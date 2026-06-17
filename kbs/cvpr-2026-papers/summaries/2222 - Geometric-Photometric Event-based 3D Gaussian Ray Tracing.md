---
doc_type: short
full_text: sources/2222 - Geometric-Photometric Event-based 3D Gaussian Ray Tracing.md
---

# 2222. Geometric-Photometric Event-based 3D Gaussian Ray Tracing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Geometric-Photometric Event-based 3D Gaussian Ray Tracing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kohyama_Geometric-Photometric_Event-based_3D_Gaussian_Ray_Tracing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kohyama_Geometric-Photometric_Event-based_3D_Gaussian_Ray_Tracing_CVPR_2026_paper.pdf

## Abstract-backed summary

Event cameras offer a high temporal resolution over traditional frame-based cameras, which makes
them suitable for motion and structure estimation. However, it has been unclear how event-based 3D
Gaussian Splatting (3DGS) approaches could leverage fine-grained temporal information of sparse
events. This work proposes GPERT, a framework to address the trade-off between accuracy and temporal
resolution in event-based 3DGS. Our key idea is to decouple the rendering into two branches:
event-by-event geometry (depth) rendering and snapshot-based radiance (intensity) rendering, by
using ray-tracing and the image of warped events. The extensive evaluation shows that our method
achieves state-of-the-art performance on the real world datasets and competitive performance on the
synthetic dataset. Also, the proposed method works with out prior information (e.g., pretrained
image reconstruction models) or COLMAP-based initialization, is more flexible in the event selection
number, and achieves sharp reconstruction on scene edges with fast training time. We hope that this
work deepens our understanding of the sparse nature of events for 3D reconstruction.
https://github.com/e3ai/gpert

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]

## Source note

- [[sources/2222 - Geometric-Photometric Event-based 3D Gaussian Ray Tracing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kohyama, Kai, Aoki, Yoshimitsu, Gallego, Guillermo, Shiba, Shintaro

