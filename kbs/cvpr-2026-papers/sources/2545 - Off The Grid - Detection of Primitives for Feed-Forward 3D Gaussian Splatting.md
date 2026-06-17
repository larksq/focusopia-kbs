---
doc_type: source
venue: CVPR 2026
paper_index: 2545
---

# 2545. Off The Grid: Detection of Primitives for Feed-Forward 3D Gaussian Splatting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Moreau_Off_The_Grid_Detection_of_Primitives_for_Feed-Forward_3D_Gaussian_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Moreau_Off_The_Grid_Detection_of_Primitives_for_Feed-Forward_3D_Gaussian_CVPR_2026_paper.pdf
- Authors: Moreau, Arthur, Shaw, Richard, Nazarczuk, Michal, Shin, Jisu, Tanay, Thomas, Zhang, Zhensong, Xu, Songcen, Pérez-Pellitero, Eduardo
- Local PDF: not downloaded

## Linked summary

- [[summaries/2545 - Off The Grid - Detection of Primitives for Feed-Forward 3D Gaussian Splatting]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]

## Abstract

Feed-forward 3D Gaussian Splatting (3DGS) models enable real-time scene generation but are hindered
by suboptimal pixel-aligned primitive placement, which relies on a dense, rigid grid that limits
both quality and efficiency. We introduce a new feed-forward architecture that detects 3D Gaussian
primitives at a sub-pixel level, replacing the pixel grid with an adaptive, "Off-The-Grid"
distribution. Inspired by keypoint detection, our decoder learns to locally distribute primitives
across image patches. We also provide an Adaptive Density mechanism by assigning varying number of
primitives per patch based on Shannon entropy. We combine the proposed decoder with a pre-trained 3D
reconstruction backbone and train them end-to-end using photometric supervision without any 3D
annotation. The resulting pose-free model generates photorealistic 3DGS scenes in seconds, achieving
state-of-the-art novel view synthesis for feed-forward models. It outperforms competitors while
using far fewer primitives, demonstrating a more accurate and efficient allocation that captures
fine details and reduces artifacts.

