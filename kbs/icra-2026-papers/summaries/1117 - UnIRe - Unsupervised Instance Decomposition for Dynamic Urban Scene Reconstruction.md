---
doc_type: short
full_text: sources/1117 - UnIRe - Unsupervised Instance Decomposition for Dynamic Urban Scene Reconstruction.md
---

# 1117. UnIRe: Unsupervised Instance Decomposition for Dynamic Urban Scene Reconstruction

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** UnIRe: Unsupervised Instance Decomposition for Dynamic Urban Scene Reconstruction
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.00763v2
- PDF: https://arxiv.org/pdf/2504.00763v2

## Abstract-backed summary

Reconstructing and decomposing dynamic urban scenes is crucial for autonomous driving, urban
planning, and scene editing. However, existing methods fail to perform instance-aware decomposition
without manual annotations, which is crucial for instance-level scene editing.We propose UnIRe, a 3D
Gaussian Splatting (3DGS) based approach that decomposes a scene into a static background and
individual dynamic instances using only RGB images and LiDAR point clouds. At its core, we introduce
4D superpoints, a novel representation that clusters multi-frame LiDAR points in 4D space, enabling
unsupervised instance separation based on spatiotemporal correlations. These 4D superpoints serve as
the foundation for our decomposed 4D initialization, i.e., providing spatial and temporal
initialization to train a dynamic 3DGS for arbitrary dynamic classes without requiring bounding
boxes or object templates.Furthermore, we introduce a smoothness regularization strategy in both 2D
and 3D space, further improving the temporal stability.Experiments on benchmark datasets show that
our method outperforms existing methods in decomposed dynamic scene reconstruction while enabling
accurate and flexible instance-level editing, making it a practical solution for real-world
applications.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/point-clouds|Point Clouds]]

## Source note

- [[sources/1117 - UnIRe - Unsupervised Instance Decomposition for Dynamic Urban Scene Reconstruction]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yunxuan Mao, Rong Xiong, Yue Wang, Yiyi Liao

