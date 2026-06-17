---
doc_type: short
full_text: sources/0347 - Learning Diffeomorphism for Medical Image Registration with Time-Embedded Architectures Using Semigroup Regularization.md
---

# 0347. Learning Diffeomorphism for Medical Image Registration with Time-Embedded Architectures Using Semigroup Regularization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Diffeomorphism for Medical Image Registration with Time-Embedded Architectures Using Semigroup Regularization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Matinkia_Learning_Diffeomorphism_for_Medical_Image_Registration_with_Time-Embedded_Architectures_Using_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Matinkia_Learning_Diffeomorphism_for_Medical_Image_Registration_with_Time-Embedded_Architectures_Using_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffeomorphic image registration (DIR) seeks topology-preserving transformations and is fundamental
in medical imaging. Existing DIR methods rely on integration schemes (e.g., scaling-and-squaring)
and multiple regularizers to enforce invertibility. We introduce **SGDIR**, a continuous-time
registration framework, parameterized by known time-embedded backbones, that models diffeomorphisms
using only a single semigroup-based regularization, eliminating explicit integration and auxiliary
constraints. We mathematically prove that this formulation directly learns the flow of an underlying
ODE, inherently enforcing inverse and cycle consistencies. We evaluate on eight 2D and 3D MR and CT
datasets. Under strict semigroup enforcement, our model achieves near-perfect diffeomorphism and
significantly outperforms existing diffeomorphic methods, while remaining competitive with leading
non-diffeomorphic deformable models. When the regularization is relaxed, the same architecture
functions as a deformable method and substantially surpasses state-of-the-art non-diffeomorphic
approaches in registration accuracy. These results demonstrate that continuous-time deformation
modeling, guided solely by our semigroup-based regularization, yields a unified framework capable of
both rigorously diffeomorphic mapping and state-of-the-art deformable registration.

## Key concepts

- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/medical-imaging|Medical Imaging]]
- [[concepts/multimodal-image-registration|Multimodal Image Registration]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]

## Source note

- [[sources/0347 - Learning Diffeomorphism for Medical Image Registration with Time-Embedded Architectures Using Semigroup Regularization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Matinkia, Mohammadjavad, Ray, Nilanjan

