---
doc_type: source
venue: CVPR 2026
paper_index: 1137
---

# 1137. Gaussian Mapping for Evolving Scenes

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yugay_Gaussian_Mapping_for_Evolving_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yugay_Gaussian_Mapping_for_Evolving_Scenes_CVPR_2026_paper.pdf
- Authors: Yugay, Vladimir, Kersten, Thies, Carlone, Luca, Gevers, Theo, Oswald, Martin R., Schmid, Lukas
- Local PDF: not downloaded

## Linked summary

- [[summaries/1137 - Gaussian Mapping for Evolving Scenes]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Abstract

Mapping systems with novel view synthesis (NVS) capabilities are widely used in computer vision, as
well as in various applications, including augmented reality, robotics, and autonomous driving. Most
notably, 3D Gaussian Splatting-based systems show high NVS performance; however, many current
approaches are limited to static scenes. While recent works have begun addressing short-term
dynamics (motion within the camera's view), long-term dynamics (the scene evolving through changes
out of view) remain less explored.To overcome this limitation, we introduce a dynamic scene
adaptation mechanism that continuously updates the 3D representation to reflect the latest changes.
In addition, since maintaining geometric and semantic consistency remains challenging due to stale
observations disrupting the reconstruction process, we propose a novel keyframe management mechanism
that discards outdated observations while preserving as much information as possible. We thoroughly
evaluate Gaussian Mapping for Evolving Scenes (GaME) on both synthetic and real-world datasets,
achieving a 29.7% improvement in PSNR and a 3 times improvement in L1 depth error over the most
competitive baseline.

