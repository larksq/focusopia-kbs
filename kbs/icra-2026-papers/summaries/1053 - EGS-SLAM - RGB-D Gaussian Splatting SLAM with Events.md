---
doc_type: short
full_text: sources/1053 - EGS-SLAM - RGB-D Gaussian Splatting SLAM with Events.md
---

# 1053. EGS-SLAM: RGB-D Gaussian Splatting SLAM with Events

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** EGS-SLAM: RGB-D Gaussian Splatting SLAM with Events
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.07003v1
- PDF: https://arxiv.org/pdf/2508.07003v1

## Abstract-backed summary

Gaussian Splatting SLAM (GS-SLAM) offers a notable improvement over traditional SLAM methods,
enabling photorealistic 3D reconstruction that conventional approaches often struggle to achieve.
However, existing GS-SLAM systems perform poorly under persistent and severe motion blur commonly
encountered in real-world scenarios, leading to significantly degraded tracking accuracy and
compromised 3D reconstruction quality. To address this limitation, we propose EGS-SLAM, a novel
GS-SLAM framework that fuses event data with RGB-D inputs to simultaneously reduce motion blur in
images and compensate for the sparse and discrete nature of event streams, enabling robust tracking
and high-fidelity 3D Gaussian Splatting reconstruction. Specifically, our system explicitly models
the camera's continuous trajectory during exposure, supporting event- and blur-aware tracking and
mapping on a unified 3D Gaussian Splatting scene. Furthermore, we introduce a learnable camera
response function to align the dynamic ranges of events and images, along with a no-event loss to
suppress ringing artifacts during reconstruction. We validate our approach on a new dataset
comprising synthetic and real-world sequences with significant motion blur. Extensive experimental
results demonstrate that EGS-SLAM consistently outperforms existing GS-SLAM systems in both
trajectory accuracy and photorealistic 3D Gaussian Splatting reconstruction. The source code will be
available at https://github.com/Chensiyu00/EGS-SLAM.

## Key concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/localization-mapping-slam|Localization Mapping SLAM]]
- [[concepts/splatting-slam|Splatting SLAM]]

## Source note

- [[sources/1053 - EGS-SLAM - RGB-D Gaussian Splatting SLAM with Events]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Siyu Chen, Shenghai Yuan, Thien-Minh Nguyen, Zhuyu Huang, Chenyang Shi, Jin Jing, Lihua Xie

