---
doc_type: source
venue: ICRA 2026
paper_index: 782
---

# 0782. Distortion-Aware PETR for BEV Object Detection with Mixed Pinhole�Fisheye Cameras

## Provenance

- arXiv: http://arxiv.org/abs/2606.08680v1
- PDF: https://arxiv.org/pdf/2606.08680v1
- Authors: Xiangzhong Liu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0782 - Distortion-Aware PETR for BEV Object Detection with Mixed Pinhole�Fisheye Cameras]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/low-cost|Low Cost]]

## Abstract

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

