---
doc_type: short
full_text: sources/0990 - SLNet - A Super-Lightweight Geometry-Adaptive Network for 3D Point Cloud Recognition.md
---

# 0990. SLNet: A Super-Lightweight Geometry-Adaptive Network for 3D Point Cloud Recognition

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SLNet: A Super-Lightweight Geometry-Adaptive Network for 3D Point Cloud Recognition
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.07454v1
- PDF: https://arxiv.org/pdf/2603.07454v1

## Abstract-backed summary

We present SLNet, a lightweight backbone for 3D point cloud recognition designed to achieve strong
performance without the computational cost of many recent attention, graph, and deep MLP based
models. The model is built on two simple ideas: NAPE (Nonparametric Adaptive Point Embedding), which
captures spatial structure using a combination of Gaussian RBF and cosine bases with input adaptive
bandwidth and blending, and GMU (Geometric Modulation Unit), a per channel affine modulator that
adds only 2D learnable parameters. These components are used within a four stage hierarchical
encoder with FPS+kNN grouping, nonparametric normalization, and shared residual MLPs. In
experiments, SLNet shows that a very small model can still remain highly competitive across several
3D recognition tasks. On ModelNet40, SLNet-S with 0.14M parameters and 0.31 GFLOPs achieves 93.64%
overall accuracy, outperforming PointMLP-elite with 5x fewer parameters, while SLNet-M with 0.55M
parameters and 1.22 GFLOPs reaches 93.92%, exceeding PointMLP with 24x fewer parameters. On
ScanObjectNN, SLNet-M achieves 84.25% overall accuracy within 1.2 percentage points of PointMLP
while using 28x fewer parameters. For large scale scene segmentation, SLNet-T extends the backbone
with local Point Transformer attention and reaches 58.2% mIoU on S3DIS Area 5 with only 2.5M
parameters, more than 17x fewer than Point Transformer V3. We also introduce NetScore+, which
extends NetScore by incorporating latency and peak memory so that efficiency can be evaluated in a
more deployment oriented way. Across multiple benchmarks and hardware settings, SLNet delivers a
strong overall balance between accuracy and efficiency. Code is available at:
https://github.com/m-saeid/SLNet.

## Key concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/neural-network|Neural Network]]
- [[concepts/point-cloud|Point Cloud]]

## Source note

- [[sources/0990 - SLNet - A Super-Lightweight Geometry-Adaptive Network for 3D Point Cloud Recognition]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mohammad Saeid, Amir Salarpour, Pedram MohajerAnsari, Mert D. Pesé

