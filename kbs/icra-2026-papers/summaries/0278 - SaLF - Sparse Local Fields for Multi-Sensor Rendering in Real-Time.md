---
doc_type: short
full_text: sources/0278 - SaLF - Sparse Local Fields for Multi-Sensor Rendering in Real-Time.md
---

# 0278. SaLF: Sparse Local Fields for Multi-Sensor Rendering in Real-Time

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SaLF: Sparse Local Fields for Multi-Sensor Rendering in Real-Time
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.18713v2
- PDF: https://arxiv.org/pdf/2507.18713v2

## Abstract-backed summary

High-fidelity sensor simulation of light-based sensors such as cameras and LiDARs is critical for
safe and accurate autonomy testing. Neural radiance field (NeRF)-based methods that reconstruct
sensor observations via ray-casting of implicit representations have demonstrated accurate
simulation of driving scenes, but are slow to train and render, hampering scalability. 3D Gaussian
Splatting (3DGS) has demonstrated faster training and rendering times through rasterization, but is
primarily restricted to pinhole camera sensors, preventing usage for realistic multi-sensor autonomy
evaluation. Moreover, both NeRF and 3DGS couple the representation with the rendering procedure
(implicit networks for ray-based evaluation, particles for rasterization), preventing
interoperability, which is key for general usage. In this work, we present Sparse Local Fields
(SaLF), a novel volumetric representation that supports rasterization and raytracing for unified
multi-sensor simulation. SaLF represents volumes as a sparse set of 3D voxel primitives, where each
voxel is a local implicit field. SaLF has fast training ($<$30 min) and rendering capabilities (50+
FPS for camera and 600+ FPS for LiDAR), has adaptive pruning and densification to easily handle
large scenes, and can support non-pinhole cameras and spinning LiDARs. We demonstrate that SaLF has
similar realism as existing self-driving sensor simulation methods while improving efficiency and
enhancing capabilities, enabling more scalable simulation.

## Key concepts

- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/have-demonstrated|Have Demonstrated]]
- [[concepts/high-fidelity|High Fidelity]]

## Source note

- [[sources/0278 - SaLF - Sparse Local Fields for Multi-Sensor Rendering in Real-Time]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yun Chen, Matthew Haines, Jingkang Wang, Sahil Jain, Krzysztof Baron-Lis, Sivabalan Manivasagam, Ze Yang, Raquel Urtasun

