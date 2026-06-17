---
doc_type: source
venue: CVPR 2026
paper_index: 1017
---

# 1017. LoD-Loc v3: Generalized Aerial Localization in Dense Cities using Instance Silhouette Alignment

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_LoD-Loc_v3_Generalized_Aerial_Localization_in_Dense_Cities_using_Instance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_LoD-Loc_v3_Generalized_Aerial_Localization_in_Dense_Cities_using_Instance_CVPR_2026_paper.pdf
- Authors: Peng, Shuaibang, Zhu, Juelin, Li, Xia, Yang, Kun, Liu, Yu, Zhang, Maojun, Yan, Shen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1017 - LoD-Loc v3 - Generalized Aerial Localization in Dense Cities using Instance Silhouette Alignment]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-localization|Visual Localization]]

## Abstract

We present LoD-Loc v3, a novel method for generalized aerial visual localization in dense urban
environments. While prior work LoD-Loc v2 achieves localization through semantic building silhouette
alignment with low-detail city models, it suffers from two key limitations: poor cross-scene
generalization and frequent failure in dense building scenes. Our method addresses these challenges
through two key innovations. First, we develop a new synthetic data generation pipeline that
produces InsLoD-Loc - the largest instance segmentation dataset for aerial imagery to date,
comprising 100k images with precise instance building annotations. This enables trained models to
exhibit remarkable zero-shot generalization capability. Second, we reformulate the localization
paradigm by shifting from semantic to instance silhouette alignment, which significantly reduces
pose estimation ambiguity in dense scenes. Extensive experiments demonstrate that LoD-Loc v3
outperforms existing state-of-the-art (SOTA) baselines, achieving superior performance in both
cross-scene and dense urban scenarios with a large margin. The project is available at
https://nudt-sawlab.github.io/LoD-Locv3/.

