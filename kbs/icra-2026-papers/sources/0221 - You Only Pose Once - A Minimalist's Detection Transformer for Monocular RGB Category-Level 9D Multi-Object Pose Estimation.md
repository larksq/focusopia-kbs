---
doc_type: source
venue: ICRA 2026
paper_index: 221
---

# 0221. You Only Pose Once: A Minimalist's Detection Transformer for Monocular RGB Category-Level 9D Multi-Object Pose Estimation

## Provenance

- arXiv: http://arxiv.org/abs/2508.14965v3
- PDF: https://arxiv.org/pdf/2508.14965v3
- Authors: Hakjin Lee, Junghoon Seo, Jaehoon Sim
- Local PDF: not downloaded

## Linked summary

- [[summaries/0221 - You Only Pose Once - A Minimalist's Detection Transformer for Monocular RGB Category-Level 9D Multi-Object Pose Estimation]]

## Concepts

- [[concepts/high-level|High Level]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/state-estimation|State Estimation]]

## Abstract

Accurately recovering the full 9-DoF pose of unseen instances within specific categories from a
single RGB image remains a core challenge for robotics and automation. Most existing solutions still
rely on pseudo-depth, CAD models, or multi-stage cascades that separate 2D detection from pose
estimation. Motivated by the need for a simpler, RGB-only alternative that learns directly at the
category level, we revisit a longstanding question: Can object detection and 9-DoF pose estimation
be unified with high performance, without any additional data? We show that they can with our
method, YOPO, a single-stage, query-based framework that treats category-level 9-DoF estimation as a
natural extension of 2D detection. YOPO augments a transformer detector with a lightweight pose
head, a bounding-box-conditioned translation module, and a 6D-aware Hungarian matching cost. The
model is trained end-to-end only with RGB images and category-level pose labels. Despite its
minimalist design, YOPO sets a new state of the art on three benchmarks. On the REAL275 dataset, it
achieves 79.6% $\rm{IoU}_{50}$ and 54.1% under the $10^\circ$$10{\rm{cm}}$ metric, surpassing prior
RGB-only methods and closing much of the gap to RGB-D systems. The code, models, and additional
qualitative results can be found on https://mikigom.github.io/YOPO-project-page.

