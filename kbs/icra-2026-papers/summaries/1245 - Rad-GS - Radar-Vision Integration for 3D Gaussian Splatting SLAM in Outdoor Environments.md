---
doc_type: short
full_text: sources/1245 - Rad-GS - Radar-Vision Integration for 3D Gaussian Splatting SLAM in Outdoor Environments.md
---

# 1245. Rad-GS: Radar-Vision Integration for 3D Gaussian Splatting SLAM in Outdoor Environments

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Rad-GS: Radar-Vision Integration for 3D Gaussian Splatting SLAM in Outdoor Environments
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.16091v1
- PDF: https://arxiv.org/pdf/2511.16091v1

## Abstract-backed summary

We present Rad-GS, a 4D radar-camera SLAM system designed for kilometer-scale outdoor environments,
utilizing 3D Gaussian as a differentiable spatial representation. Rad-GS combines the advantages of
raw radar point cloud with Doppler information and geometrically enhanced point cloud to guide
dynamic object masking in synchronized images, thereby alleviating rendering artifacts and improving
localization accuracy. Additionally, unsynchronized image frames are leveraged to globally refine
the 3D Gaussian representation, enhancing texture consistency and novel view synthesis fidelity.
Furthermore, the global octree structure coupled with a targeted Gaussian primitive management
strategy further suppresses noise and significantly reduces memory consumption in large-scale
environments. Extensive experiments and ablation studies demonstrate that Rad-GS achieves
performance comparable to traditional 3D Gaussian methods based on camera or LiDAR inputs,
highlighting the feasibility of robust outdoor mapping using 4D mmWave radar. Real-world
reconstruction at kilometer scale validates the potential of Rad-GS for large-scale scene
reconstruction.

## Key concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/outdoor-environments|Outdoor Environments]]
- [[concepts/splatting-slam|Splatting SLAM]]

## Source note

- [[sources/1245 - Rad-GS - Radar-Vision Integration for 3D Gaussian Splatting SLAM in Outdoor Environments]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Renxiang Xiao, Wei Liu, Yuanfan Zhang, Yushuai Chen, Jinming Chen, Zilu Wang, Liang Hu

