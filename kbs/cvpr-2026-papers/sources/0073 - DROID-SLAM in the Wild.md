---
doc_type: source
venue: CVPR 2026
paper_index: 73
---

# 0073. DROID-SLAM in the Wild

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_DROID-SLAM_in_the_Wild_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_DROID-SLAM_in_the_Wild_CVPR_2026_paper.pdf
- Authors: Li, Moyang, Zhu, Zihan, Pollefeys, Marc, Barath, Daniel
- Local PDF: not downloaded

## Linked summary

- [[summaries/0073 - DROID-SLAM in the Wild]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-3d-reconstruction|Multi-View 3D Reconstruction]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Abstract

We present a robust, real-time RGB SLAM system that handles dynamic environments by leveraging
differentiable Uncertainty-aware Bundle Adjustment. Traditional SLAM methods typically assume static
scenes, leading to tracking failures in the presence of motion. Recent dynamic SLAM approaches
attempt to address this challenge using predefined dynamic priors or uncertainty-aware mapping, but
they remain limited when confronted with unknown dynamic objects or highly cluttered scenes where
geometric mapping becomes unreliable. In contrast, our method estimates per-pixel uncertainty by
exploiting multi-view visual feature inconsistency, enabling robust tracking and reconstruction even
in real-world environments. The proposed system achieves state-of-the-art camera poses and scene
geometry in cluttered dynamic scenarios while running in real time at around 10 FPS. Code and
datasets are available at https://github.com/MoyangLi00/DROID-W.git.

