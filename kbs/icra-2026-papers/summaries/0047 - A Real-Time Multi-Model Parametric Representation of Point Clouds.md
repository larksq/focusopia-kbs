---
doc_type: short
full_text: sources/0047 - A Real-Time Multi-Model Parametric Representation of Point Clouds.md
---

# 0047. A Real-Time Multi-Model Parametric Representation of Point Clouds

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** A Real-Time Multi-Model Parametric Representation of Point Clouds
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14773v1
- PDF: https://arxiv.org/pdf/2509.14773v1

## Abstract-backed summary

In recent years, parametric representations of point clouds have been widely applied in tasks such
as memory-efficient mapping and multi-robot collaboration. Highly adaptive models, like spline
surfaces or quadrics, are computationally expensive in detection or fitting. In contrast, real-time
methods, such as Gaussian mixture models or planes, have low degrees of freedom, making high
accuracy with few primitives difficult. To tackle this problem, a multi-model parametric
representation with real-time surface detection and fitting is proposed. Specifically, the Gaussian
mixture model is first employed to segment the point cloud into multiple clusters. Then, flat
clusters are selected and merged into planes or curved surfaces. Planes can be easily fitted and
delimited by a 2D voxel-based boundary description method. Surfaces with curvature are fitted by
B-spline surfaces and the same boundary description method is employed. Through evaluations on
multiple public datasets, the proposed surface detection exhibits greater robustness than the
state-of-the-art approach, with 3.78 times improvement in efficiency. Meanwhile, this representation
achieves a 2-fold gain in accuracy over Gaussian mixture models, operating at 36.4 fps on a
low-power onboard computer.

## Key concepts

- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/point-cloud|Point Cloud]]
- [[concepts/point-clouds|Point Clouds]]

## Source note

- [[sources/0047 - A Real-Time Multi-Model Parametric Representation of Point Clouds]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuan Gao, Wei Dong

