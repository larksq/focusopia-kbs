---
doc_type: short
full_text: sources/1357 - Parallelised Differentiable Straightest Geodesics for 3D Meshes.md
---

# 1357. Parallelised Differentiable Straightest Geodesics for 3D Meshes

**Source type:** CVPR 2026 accepted paper
**Paper title:** Parallelised Differentiable Straightest Geodesics for 3D Meshes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Verninas_Parallelised_Differentiable_Straightest_Geodesics_for_3D_Meshes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Verninas_Parallelised_Differentiable_Straightest_Geodesics_for_3D_Meshes_CVPR_2026_paper.pdf

## Abstract-backed summary

Machine learning has been progressively generalised to operate within non-Euclidean domains, but
geometrically accurate methods for learning on surfaces are still falling behind. The lack of
closed-form Riemannian operators, the non-differentiability of their discrete counterparts, and poor
parallelisation capabilities have been the main obstacles to the development of the field on meshes.
A principled framework to compute the exponential map on Riemannian surfaces discretised as meshes
is straightest geodesics, which also allows to trace geodesics and parallel-transport vectors as a
by-product. We provide a parallel GPU implementation and derive two different methods for
differentiating through the straightest geodesics, one leveraging an extrinsic proxy function and
one based upon a geodesic finite differences scheme. After proving our parallelisation performance
and accuracy, we demonstrate how our differentiable exponential map can supercharge
geometrically-correct learning and optimisation pipelines. In particular, to showcase the
versatility of our method, we propose a new geodesic convolutional layer, a new flow matching method
for learning on meshes, and a second-order optimiser that we apply to centroidal Voroni tesselation.
Our code, pre-trained models, and pip-installable library will be made available upon publication.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/1357 - Parallelised Differentiable Straightest Geodesics for 3D Meshes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Verninas, Hippolyte, Korkmaz, Caner, Zafeiriou, Stefanos, Birdal, Tolga, Foti, Simone

