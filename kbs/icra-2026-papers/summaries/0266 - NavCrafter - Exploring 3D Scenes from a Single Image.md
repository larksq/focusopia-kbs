---
doc_type: short
full_text: sources/0266 - NavCrafter - Exploring 3D Scenes from a Single Image.md
---

# 0266. NavCrafter: Exploring 3D Scenes from a Single Image

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** NavCrafter: Exploring 3D Scenes from a Single Image
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.02828v1
- PDF: https://arxiv.org/pdf/2604.02828v1

## Abstract-backed summary

Creating flexible 3D scenes from a single image is vital when direct 3D data acquisition is costly
or impractical. We introduce NavCrafter, a novel framework that explores 3D scenes from a single
image by synthesizing novel-view video sequences with camera controllability and temporal-spatial
consistency. NavCrafter leverages video diffusion models to capture rich 3D priors and adopts a
geometry-aware expansion strategy to progressively extend scene coverage. To enable controllable
multi-view synthesis, we introduce a multi-stage camera control mechanism that conditions diffusion
models with diverse trajectories via dual-branch camera injection and attention modulation. We
further propose a collision-aware camera trajectory planner and an enhanced 3D Gaussian Splatting
(3DGS) pipeline with depth-aligned supervision, structural regularization and refinement. Extensive
experiments demonstrate that NavCrafter achieves state-of-the-art novel-view synthesis under large
viewpoint shifts and substantially improves 3D reconstruction fidelity.

## Key concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/multi-view|Multi View]]

## Source note

- [[sources/0266 - NavCrafter - Exploring 3D Scenes from a Single Image]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hongbo Duan, Peiyu Zhuang, Yi Liu, Zhengyang Zhang, Yuxin Zhang, Pengting Luo, Fangming Liu, Xueqian Wang

