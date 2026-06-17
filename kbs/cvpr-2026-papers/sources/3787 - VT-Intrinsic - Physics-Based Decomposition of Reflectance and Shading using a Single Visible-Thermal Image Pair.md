---
doc_type: source
venue: CVPR 2026
paper_index: 3787
---

# 3787. VT-Intrinsic: Physics-Based Decomposition of Reflectance and Shading using a Single Visible-Thermal Image Pair

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_VT-Intrinsic_Physics-Based_Decomposition_of_Reflectance_and_Shading_using_a_Single_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_VT-Intrinsic_Physics-Based_Decomposition_of_Reflectance_and_Shading_using_a_Single_CVPR_2026_paper.pdf
- Authors: Yuan, Zeqing, Ramanagopal, Mani, Sankaranarayanan, Aswin C., Narasimhan, Srinivasa G.
- Local PDF: not downloaded

## Linked summary

- [[summaries/3787 - VT-Intrinsic - Physics-Based Decomposition of Reflectance and Shading using a Single Visible-Thermal Image Pair]]

## Concepts

- [[concepts/layered-image-decomposition|Layered Image Decomposition]]
- [[concepts/material-generation|Material Generation]]

## Abstract

Decomposing a scene into its reflectance and shading is a challenge due to the lack of extensive
ground-truth data for real-world scenes. We introduce a novel physics-based approach for intrinsic
image decomposition using a pair of visible and thermal images. We leverage the principle that light
not reflected from an opaque surface is absorbed and detected as heat by a thermal camera. This
allows us to relate the ordinalities (or relative magnitudes) between visible and thermal image
intensities to the ordinalities of shading and reflectance. The ordinalities enable dense
self-supervision of an optimizing neural network to recover shading and reflectance. We perform
quantitative evaluations with known reflectance and shading under natural and artificial lighting,
and qualitative experiments across diverse scenes. The results demonstrate superior performance over
both physics-based and recent learning-based methods, providing a path toward scalable real-world
data curation with supervision.

