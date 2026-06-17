---
doc_type: source
venue: CVPR 2026
paper_index: 1071
---

# 1071. CoLoR: The Devil is in Scene Coordinate Regression for Large-Scale Visual Localization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mao_CoLoR_The_Devil_is_in_Scene_Coordinate_Regression_for_Large-Scale_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mao_CoLoR_The_Devil_is_in_Scene_Coordinate_Regression_for_Large-Scale_CVPR_2026_paper.pdf
- Authors: Mao, Xindong, Li, Hang, Wu, Yuchen, Li, Jiahe, Bai, Xiao, Zheng, Jin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1071 - CoLoR - The Devil is in Scene Coordinate Regression for Large-Scale Visual Localization]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/visual-grounding|Visual Grounding]]
- [[concepts/visual-localization|Visual Localization]]

## Abstract

Scene Coordinate Regression (SCR) has emerged as a memory-efficient paradigm for visual
localization. While SCR has demonstrated performance comparable to classic feature matching based
approaches in small-scale scenes, it has consistently underperformed in large-scale environments.
Large-scale localization is hampered by two challenges: sparse co-visibility and local appearance
ambiguity. In this work, we propose CoLoR, a novel training framework tailored for large-scale SCR.
First, we explicitly and efficiently partition scene points into multi-view and single-view sets and
introduce a two-stage bootstrapping paradigm to provide complete and strong supervision for all
points. Second, we propose a multi-granularity retrieval feature, which unifies the conventional
global and local features as retrieval-oriented representations at the image and pixel levels,
respectively, to enforce feature consistency. Our method achieves state-of-the-art performance on
multiple challenging large-scale datasets and significantly narrows the accuracy gap with classical
feature matching based approaches while retaining a compact map size.

