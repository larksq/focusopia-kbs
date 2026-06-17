---
doc_type: source
venue: CVPR 2026
paper_index: 928
---

# 0928. Residual Primitive Fitting of 3D Shapes with SuperFrusta

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ganeshan_Residual_Primitive_Fitting_of_3D_Shapes_with_SuperFrusta_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ganeshan_Residual_Primitive_Fitting_of_3D_Shapes_with_SuperFrusta_CVPR_2026_paper.pdf
- Authors: Ganeshan, Aditya, Gadelha, Matheus, Groueix, Thibault, Chen, Zhiqin, Chaudhuri, Siddhartha, Kim, Vladimir, Yifan, Wang, Ritchie, Daniel
- Local PDF: not downloaded

## Linked summary

- [[summaries/0928 - Residual Primitive Fitting of 3D Shapes with SuperFrusta]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Abstract

We introduce a framework for converting 3D shapes into compact and editable assemblies of analytic
primitives, directly addressing the persistent trade-off between reconstruction fidelity and
parsimony. Our approach combines two key contributions: a novel primitive, termed SuperFrustum, and
an iterative inference algorithm, Residual Primitive Fitting (ResFit). SuperFrustum is a analytical
primitive that is simultaneously (1) expressive, being able to express various common solids such as
cylinders, spheres, cones & their tapered and bent forms, (2) editable, being compactly
parameterized with 8 parameters, and (3) optimizable, with a sign distance field differentiable
w.r.t. its parameters almost everywhere. ResFit is an unsupervised procedure that interleaves global
shape analysis with local optimization, iteratively fitting primitives to the unexplained residual
of a shape to discover a parsimonious yet accurate decompositions for each input shape. On diverse
3D benchmarks, our method achieves state-of-the-art results, improving IoU by over 9 points while
using nearly half as many primitives as prior work. The resulting assemblies bridge the gap between
dense 3D data and human-controllable design, producing high-fidelity and editable shape programs.

