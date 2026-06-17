---
doc_type: short
full_text: sources/2507 - H^2A^2 - Homogeneity-Aware and Heterogeneity-Aware Feature Perception for Unified Indoor 3D Object Detection.md
---

# 2507. H^2A^2: Homogeneity-Aware and Heterogeneity-Aware Feature Perception for Unified Indoor 3D Object Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** H^2A^2: Homogeneity-Aware and Heterogeneity-Aware Feature Perception for Unified Indoor 3D Object Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_H2A2_Homogeneity-Aware_and_Heterogeneity-Aware_Feature_Perception_for_Unified_Indoor_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_H2A2_Homogeneity-Aware_and_Heterogeneity-Aware_Feature_Perception_for_Unified_Indoor_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

In this work, we observe that for indoor 3D object detection, fundamental geometric cues induce
homogeneous spatial responses across scenes, whereas scene-specific structure yields heterogeneous
signatures. However, existing detectors lack effective mechanisms to jointly extract and exploit
such dual properties, which imposes inherent limitations on detection performance. Guided by this
insight, we propose H^2A^2, a homogeneity-aware and heterogeneity-aware feature perception network
for unified indoor 3D object detection under cross-scene training paradigms.Technically, we
introduce a structural-feature-aware kernel selection (SF-KS) method, which encompasses three core
components:(i) task-aware linear modulation, a channel-wise affine transformation that strengthens
scene-structural feature representation; (ii) kernel weight selection strategy that integrates an
offset validity prior to suppress non-informative cross-scene transfer while utilizing a structural
consistency posterior to capture scene-homogeneous cues. and (iii) task-aware channel gating that
suppresses scene-irrelevant feature responses. Overall, SF-KS enables the precise optimization of
homogeneous features while specializing in scene-specific heterogeneous ones. In addition, to
stabilize cross-scene optimization, we further introduce norm-based gradient homogenization (NGH)
algorithm, which normalizes and dynamically reweights per-task gradient norms to mitigate conflicts
and promote consistent updates. Extensive experiments on diverse indoor benchmarks show that H^2A^2
delivers consistent gains over strong baselines and improves cross-scene generalization.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/object-detection|Object Detection]]

## Source note

- [[sources/2507 - H^2A^2 - Homogeneity-Aware and Heterogeneity-Aware Feature Perception for Unified Indoor 3D Object Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Tao, An, Tao, Liu, Feng, Jin, Wensheng, Li, Zhengyu, Zhao, Lijun, Li, Ruifeng

