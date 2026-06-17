---
doc_type: short
full_text: sources/0818 - Have We Scene It All? Scene Graph-Aware Deep Point Cloud Compression.md
---

# 0818. Have We Scene It All? Scene Graph-Aware Deep Point Cloud Compression

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Have We Scene It All? Scene Graph-Aware Deep Point Cloud Compression
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.08512v2
- PDF: https://arxiv.org/pdf/2510.08512v2

## Abstract-backed summary

Efficient transmission of 3D point cloud data is critical for advanced perception in centralized and
decentralized multi-agent robotic systems, especially nowadays with the growing reliance on edge and
cloud-based processing. However, the large and complex nature of point clouds creates challenges
under bandwidth constraints and intermittent connectivity, often degrading system performance. We
propose a deep compression framework based on semantic scene graphs. The method decomposes point
clouds into semantically coherent patches and encodes them into compact latent representations with
semantic-aware encoders conditioned by Feature-wise Linear Modulation (FiLM). A folding-based
decoder, guided by latent features and graph node attributes, enables structurally accurate
reconstruction. Experiments on the SemanticKITTI and nuScenes datasets show that the framework
achieves state-of-the-art compression rates, reducing data size by up to 98% while preserving both
structural and semantic fidelity. In addition, it supports downstream applications such as
multi-robot pose graph optimization and map merging, achieving trajectory accuracy and map alignment
comparable to those obtained with raw LiDAR scans.

## Key concepts

- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/point-cloud|Point Cloud]]
- [[concepts/point-clouds|Point Clouds]]

## Source note

- [[sources/0818 - Have We Scene It All? Scene Graph-Aware Deep Point Cloud Compression]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Nikolaos Stathoulopoulos, Christoforos Kanellakis, George Nikolakopoulos

