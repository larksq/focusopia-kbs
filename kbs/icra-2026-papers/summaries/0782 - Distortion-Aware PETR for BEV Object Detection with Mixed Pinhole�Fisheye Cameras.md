---
doc_type: short
full_text: sources/0782 - Distortion-Aware PETR for BEV Object Detection with Mixed Pinhole�Fisheye Cameras.md
---

# 0782. Distortion-Aware PETR for BEV Object Detection with Mixed Pinhole�Fisheye Cameras

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Distortion-Aware PETR for BEV Object Detection with Mixed Pinhole�Fisheye Cameras
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.08680v1
- PDF: https://arxiv.org/pdf/2606.08680v1

## Abstract-backed summary

Fisheye cameras are widely deployed in autonomous driving perception suites for their low cost and
full-coverage field of view (FOV), yet their potential remains underleveraged in 3D object
detection. Severe radial distortion challenges most BEV detectors by violating the fundamental
assumption of uniform sampling. To bridge this gap, we propose Distortion-Aware PETR (DAPETR), a
projection-free detector tailored for mixed pinhole-fisheye camera setups. DAPETR incorporates two
key learned-adaptive modules: a unified distortion-aware positional embedding that harmonizes
positional encodings for image representations with fisheye geometry, and a bidirectional
feature-geometry co-modulation module that mutually adapts image features and 3D positional
embeddings. In our experiments on a converted KITTI-360 benchmark, we systematically compare our
learned adaptive approach against PETR in polar coordinates (PolarPETR). We find that while both
methods improve over the baseline, our learned modules achieve superior performance. Crucially, we
uncover a negative interaction when combining both strategies, revealing that learned adaptation and
explicit geometric reparameterization can conflict. Our final DAPETR model significantly advances
the research and benchmark for fisheye BEV detection, providing critical insights into effective
distortion-aware 3D perception design other than image rectification.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/low-cost|Low Cost]]

## Source note

- [[sources/0782 - Distortion-Aware PETR for BEV Object Detection with Mixed Pinhole�Fisheye Cameras]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xiangzhong Liu

