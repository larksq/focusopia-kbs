---
doc_type: short
full_text: sources/2038 - Linear Fundamental Matrix Estimation from 7 or 5 Points.md
---

# 2038. Linear Fundamental Matrix Estimation from 7 or 5 Points

**Source type:** CVPR 2026 accepted paper
**Paper title:** Linear Fundamental Matrix Estimation from 7 or 5 Points
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kucukpinar_Linear_Fundamental_Matrix_Estimation_from_7_or_5_Points_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kucukpinar_Linear_Fundamental_Matrix_Estimation_from_7_or_5_Points_CVPR_2026_paper.pdf

## Abstract-backed summary

We revisit the problem of estimating the fundamental matrix of a pair of perspective cameras, a
cornerstone of geometric computer vision. As is well-known, linear solvers require at least 8 point
correspondences, whereas nonlinear minimal solvers require just 7 in the uncalibrated case or 5 in
the calibrated case. In this paper, we consider a special case of the 7-point problem where 5 of the
points are configured to lie on two lines, which has previously been shown to have a unique
solution. As a theoretical contribution, we offer a completely elementary analysis of how this
uniqueness manifests in the standard 7-point algorithm. On a practical level, we provide the first
linear solver for the minimal problem associated to this special configuration. Additionally, we
evaluate a heuristic 5-point fundamental matrix solver based on the construction of virtual
midpoints. When combined with early non-minimal fitting, the runtime and accuracy of our solver is
competitive with the state-of-the-art (SOTA) on multiple benchmarks. Code is available at
https://github.com/CIVA-Lab/v-umlaut.

## Key concepts

- [[concepts/multiview-geometry|Multiview Geometry]]

## Source note

- [[sources/2038 - Linear Fundamental Matrix Estimation from 7 or 5 Points]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kucukpinar, Taci Ata, Mogollon, Juan, Fraser, Joshua, Duff, Timothy, Palaniappan, Kannappan

