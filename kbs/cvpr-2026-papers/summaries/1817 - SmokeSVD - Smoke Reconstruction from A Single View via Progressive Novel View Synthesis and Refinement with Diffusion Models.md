---
doc_type: short
full_text: sources/1817 - SmokeSVD - Smoke Reconstruction from A Single View via Progressive Novel View Synthesis and Refinement with Diffusion Models.md
---

# 1817. SmokeSVD: Smoke Reconstruction from A Single View via Progressive Novel View Synthesis and Refinement with Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** SmokeSVD: Smoke Reconstruction from A Single View via Progressive Novel View Synthesis and Refinement with Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SmokeSVD_Smoke_Reconstruction_from_A_Single_View_via_Progressive_Novel_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SmokeSVD_Smoke_Reconstruction_from_A_Single_View_via_Progressive_Novel_CVPR_2026_paper.pdf

## Abstract-backed summary

Reconstructing dynamic fluids from sparse views is a long-standing and challenging problem, due to
the severe lack of 3D information from insufficient view coverage. While several pioneering
approaches have attempted to address this issue using differentiable rendering or novel view
synthesis, they are often limited by time-consuming optimization under ill-posed conditions. We
propose SmokeSVD, an efficient and effective framework to progressively reconstruct dynamic smoke
from a single video by integrating the generative capabilities of diffusion models with physically
guided consistency optimization. Specifically, we first propose a physically guided side-view
synthesizer based on diffusion models, which explicitly incorporates velocity field constraints to
generate spatio-temporally consistent side-view images frame by frame, significantly alleviating the
ill-posedness of single-view reconstruction. Subsequently, we iteratively refine novel-view images
and reconstruct 3D density fields through a progressive multi-stage process that renders and
enhances images from increasing viewing angles, generating high-quality multi-view sequences.
Finally, we estimate fine-grained density and velocity fields via differentiable advection by
leveraging the Navier-Stokes equations. Our approach supports re-simulation and downstream
applications while achieving superior reconstruction quality and computational efficiency compared
to state-of-the-art methods.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/multi-view-diffusion-models|Multi-View Diffusion Models]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/1817 - SmokeSVD - Smoke Reconstruction from A Single View via Progressive Novel View Synthesis and Refinement with Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Chen, Dong, Shanshan, Qiu, Sheng, Han, Jianmin, Zhao, Yibo, Gao, Zan, Komura, Taku, Huang, Kemeng

