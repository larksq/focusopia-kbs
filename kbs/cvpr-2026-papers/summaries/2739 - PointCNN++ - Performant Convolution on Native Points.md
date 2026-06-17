---
doc_type: short
full_text: sources/2739 - PointCNN++ - Performant Convolution on Native Points.md
---

# 2739. PointCNN++: Performant Convolution on Native Points

**Source type:** CVPR 2026 accepted paper
**Paper title:** PointCNN++: Performant Convolution on Native Points
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_PointCNN_Performant_Convolution_on_Native_Points_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_PointCNN_Performant_Convolution_on_Native_Points_CVPR_2026_paper.pdf

## Abstract-backed summary

Existing convolutional learning methods for 3D point cloud data are divided into two paradigms:
point-based methods that preserve geometric precision but often face performance challenges, and
voxel-based methods that achieve high efficiency through quantization at the cost of geometric
fidelity. This loss of precision is a critical bottleneck for tasks such as point cloud
registration. We propose PointCNN++, a novel architectural design that fundamentally mitigates this
precision-performance trade-off. It generalizes sparse convolution from voxels to points, treating
voxel-based convolution as a specialized, degraded case of our more general point-based convolution.
First, we introduce a point-centric convolution where the receptive field is centered on the
original, high-precision point coordinates. Second, to make this high-fidelity operation performant,
we design a computational strategy that operates natively on points. We formulate the convolution on
native points as a Matrix-Vector Multiplication and Reduction (MVMR) problem, for which we develop a
dedicated, highly-optimized GPU kernel. Experiments demonstrate that PointCNN++ uses an order of
magnitude less memory and is several times faster than representative point-based methods.
Furthermore, when used as a simple replacement for the voxel-based backbones it generalizes, it
significantly improves point cloud registration accuracies while proving both more memory-efficient
and faster. PointCNN++ shows that preserving geometric detail and achieving high performance are not
mutually exclusive, paving the way for a new class of 3D learning with high fidelity and efficiency.

## Key concepts

- [[concepts/point-cloud-registration|Point Cloud Registration]]

## Source note

- [[sources/2739 - PointCNN++ - Performant Convolution on Native Points]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Lihan, Zhong, Haofeng, Bu, Rui, Sun, Mingchao, Chen, Wenzheng, Chen, Baoquan, Li, Yangyan

