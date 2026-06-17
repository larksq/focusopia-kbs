---
doc_type: short
full_text: sources/1925 - Learning Coordinate-based Convolutional Kernels for Continuous SE(3) Equivariant and Efficient Point Cloud Analysis.md
---

# 1925. Learning Coordinate-based Convolutional Kernels for Continuous SE(3) Equivariant and Efficient Point Cloud Analysis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Coordinate-based Convolutional Kernels for Continuous SE(3) Equivariant and Efficient Point Cloud Analysis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Learning_Coordinate-based_Convolutional_Kernels_for_Continuous_SE3_Equivariant_and_Efficient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Learning_Coordinate-based_Convolutional_Kernels_for_Continuous_SE3_Equivariant_and_Efficient_CVPR_2026_paper.pdf

## Abstract-backed summary

A symmetry on rigid motion is one of the salient factors in efficient learning of 3D point cloud
problems. Group convolution has been a representative method to extract equivariant features, but
its realizations have struggled to retain both rigorous symmetry and scalability simultaneously. We
advocate utilizing the intertwiner framework to resolve this trade-off, but previous works on it,
which did not achieve complete SE(3) symmetry or scalability to large-scale problems, necessitate a
more advanced kernel architecture. We present Equivariant Coordinate-based Kernel Convolution, or
ECKConv. It acquires SE(3) equivariance from the kernel domain defined in a double coset space, and
its explicit kernel design using coordinate-based networks enhances its learning capability and
memory efficiency. The experiments on diverse point cloud tasks, e.g., classification, pose
registration, part segmentation, and large-scale semantic segmentation, validate the rigid
equivariance, memory scalability, and outstanding performance of ECKConv compared to
state-of-the-art equivariant methods.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/1925 - Learning Coordinate-based Convolutional Kernels for Continuous SE(3) Equivariant and Efficient Point Cloud Analysis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Jaein, Bin Yoo, Hee, Han, Dong-Sig, Zhang, Byoung-Tak

