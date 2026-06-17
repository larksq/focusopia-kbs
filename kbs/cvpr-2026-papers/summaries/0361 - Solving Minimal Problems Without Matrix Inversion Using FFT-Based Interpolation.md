---
doc_type: short
full_text: sources/0361 - Solving Minimal Problems Without Matrix Inversion Using FFT-Based Interpolation.md
---

# 0361. Solving Minimal Problems Without Matrix Inversion Using FFT-Based Interpolation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Solving Minimal Problems Without Matrix Inversion Using FFT-Based Interpolation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Solving_Minimal_Problems_Without_Matrix_Inversion_Using_FFT-Based_Interpolation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Solving_Minimal_Problems_Without_Matrix_Inversion_Using_FFT-Based_Interpolation_CVPR_2026_paper.pdf

## Abstract-backed summary

Estimating camera geometry typically involves solving minimal problems formulated as systems of
multivariate polynomial equations, which often pose computational challenges when using existing
Grobner-basis or resultant-based methods due to matrix inversion needed in the online solver. Here
we propose a sampling-based, matrix inversion-free method that constructs the solvers using sparse
hidden-variable resultants. The determinant polynomial in the hidden variable is efficiently
reconstructed via inverse fast Fourier transform interpolation from sampled evaluations, avoiding
symbolic expansion. Solving this polynomial yields the hidden variable, and the remaining unknowns
are recovered by identifying rank-1 deficient submatrices and applying Cramer's rule. A greatest
common divisor-based criterion ensures robust submatrix identification under noise. Experiments on
diverse minimal problems demonstrate that the proposed solver achieves strong numerical stability
and competitive runtime, particularly for small-scale problems, providing a practical alternative to
traditional Grobner-basis and resultant-based solvers.

## Key concepts

- [[concepts/image-editing|Image Editing]]

## Source note

- [[sources/0361 - Solving Minimal Problems Without Matrix Inversion Using FFT-Based Interpolation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Haidong, Bhayani, Snehal, Heikkila, Janne

