---
doc_type: short
full_text: sources/1802 - Learning to Solve PDEs on Neural Shape Representations.md
---

# 1802. Learning to Solve PDEs on Neural Shape Representations

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning to Solve PDEs on Neural Shape Representations
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Welschinger_Learning_to_Solve_PDEs_on_Neural_Shape_Representations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Welschinger_Learning_to_Solve_PDEs_on_Neural_Shape_Representations_CVPR_2026_paper.pdf

## Abstract-backed summary

Solving partial differential equations (PDEs) on shapes underpins many shape analysis and
engineering tasks; yet, prevailing PDE solvers operate on polygonal/triangle meshes while modern 3D
assets increasingly live as neural representations. This mismatch leaves no suitable method to solve
surface PDEs directly within the neural domain, forcing explicit mesh extraction or per-instance
residual training, preventing end-to-end workflows. We present a novel, mesh-free formulation that
learns a local update operator conditioned on neural (local) shape attributes, enabling surface PDEs
to be solved directly where the (neural) data lives. The operator integrates naturally with
prevalent neural surface representations, is trained once on a single representative shape, and
generalizes across shape and topology variations, enabling accurate, fast inference without explicit
meshing or per-instance optimization while preserving differentiability. Across analytic benchmarks
(heat diffusion and Poisson equations on the sphere) and on diverse shapes and neural surface
representations, our method achieves accuracy comparable to classical solvers while enabling a
unified, end-to-end pipeline across neural and traditional surface representations. Our source code
and project page: https://welschinger.gi
thub.io/Learning-to-Solve-PDEs-on-Neural-Shape-Representations/.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1802 - Learning to Solve PDEs on Neural Shape Representations]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Welschinger, Lilian, Liu, Yilin, Wang, Zican, Mitra, Niloy J.

