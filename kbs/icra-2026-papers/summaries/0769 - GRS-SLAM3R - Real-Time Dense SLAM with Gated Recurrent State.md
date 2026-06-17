---
doc_type: short
full_text: sources/0769 - GRS-SLAM3R - Real-Time Dense SLAM with Gated Recurrent State.md
---

# 0769. GRS-SLAM3R: Real-Time Dense SLAM with Gated Recurrent State

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GRS-SLAM3R: Real-Time Dense SLAM with Gated Recurrent State
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.23737v1
- PDF: https://arxiv.org/pdf/2509.23737v1

## Abstract-backed summary

DUSt3R-based end-to-end scene reconstruction has recently shown promising results in dense visual
SLAM. However, most existing methods only use image pairs to estimate pointmaps, overlooking spatial
memory and global consistency.To this end, we introduce GRS-SLAM3R, an end-to-end SLAM framework for
dense scene reconstruction and pose estimation from RGB images without any prior knowledge of the
scene or camera parameters. Unlike existing DUSt3R-based frameworks, which operate on all image
pairs and predict per-pair point maps in local coordinate frames, our method supports sequentialized
input and incrementally estimates metric-scale point clouds in the global coordinate. In order to
improve consistent spatial correlation, we use a latent state for spatial memory and design a
transformer-based gated update module to reset and update the spatial memory that continuously
aggregates and tracks relevant 3D information across frames. Furthermore, we partition the scene
into submaps, apply local alignment within each submap, and register all submaps into a common world
frame using relative constraints, producing a globally consistent map. Experiments on various
datasets show that our framework achieves superior reconstruction accuracy while maintaining
real-time performance.

## Key concepts

- [[concepts/most-existing|Most Existing]]
- [[concepts/point-clouds|Point Clouds]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0769 - GRS-SLAM3R - Real-Time Dense SLAM with Gated Recurrent State]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Guole Shen, Tianchen Deng, Yanbo Wang, Yongtao Chen, Yilin Shen, Jiuming Liu, Jingchuan Wang

