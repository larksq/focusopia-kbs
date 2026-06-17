---
doc_type: short
full_text: sources/0082 - EZ-SP - Fast and Lightweight Superpoint-Based 3D Segmentation.md
---

# 0082. EZ-SP: Fast and Lightweight Superpoint-Based 3D Segmentation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** EZ-SP: Fast and Lightweight Superpoint-Based 3D Segmentation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2512.00385v2
- PDF: https://arxiv.org/pdf/2512.00385v2

## Abstract-backed summary

Superpoint-based pipelines provide an efficient alternative to point- or voxel-based 3D semantic
segmentation, but are often bottlenecked by their CPU-bound partition step. We propose a learnable,
fully GPU partitioning algorithm that generates geometrically and semantically coherent superpoints
13$\times$ faster than prior methods. Our module is compact (under 60k parameters), trains in under
20 minutes with a differentiable surrogate loss, and requires no handcrafted features. Combine with
a lightweight superpoint classifier, the full pipeline fits in $<$2 MB of VRAM, scales to
multi-million-point scenes, and supports real-time inference. With 72$\times$ faster inference and
120$\times$ fewer parameters, EZ-SP matches the accuracy of point-based SOTA models across three
domains: indoor scans (S3DIS), autonomous driving (KITTI-360), and aerial LiDAR (DALES). Code and
pretrained models are accessible at github.com/drprojects/superpoint_transformer.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]

## Source note

- [[sources/0082 - EZ-SP - Fast and Lightweight Superpoint-Based 3D Segmentation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Louis Geist, Loic Landrieu, Damien Robert

