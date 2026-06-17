---
doc_type: short
full_text: sources/1798 - Recover to Predict - Progressive Retrospective Learning for Variable-Length Trajectory Prediction.md
---

# 1798. Recover to Predict: Progressive Retrospective Learning for Variable-Length Trajectory Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Recover to Predict: Progressive Retrospective Learning for Variable-Length Trajectory Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Recover_to_Predict_Progressive_Retrospective_Learning_for_Variable-Length_Trajectory_Prediction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Recover_to_Predict_Progressive_Retrospective_Learning_for_Variable-Length_Trajectory_Prediction_CVPR_2026_paper.pdf

## Abstract-backed summary

Trajectory prediction is critical for autonomous driving, enabling safe and efficient planning in
dense, dynamic traffic. Most existing methods optimize prediction accuracy under fixed-length
observations. However, real-world driving often yields variable-length, incomplete observations,
posing a challenge to these methods. A common strategy is to directly map features from incomplete
observations to those from complete ones. This one-shot mapping, however, struggles to learn
accurate representations for short trajectories due to significant information gaps. To address this
issue, we propose a Progressive Retrospective Framework (PRF), which gradually aligns features from
incomplete observations with those from complete ones via a cascade of retrospective units. Each
unit consists of a Retrospective Distillation Module (RDM) and a Retrospective Prediction Module
(RPM), where RDM distills features and RPM recovers previous timesteps using the distilled features.
Moreover, we propose a Rolling-Start Training Strategy (RSTS) that enhances data efficiency during
PRF training. PRF is plug-and-play with existing methods. Extensive experiments on datasets
Argoverse 2 and Argoverse 1 demonstrate the effectiveness of PRF. Code is available at
https://github.com/zhouhao94/PRF.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1798 - Recover to Predict - Progressive Retrospective Learning for Variable-Length Trajectory Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Hao, Qi, Lu, Li, Xiangtai, Zhang, Jie, Liu, Yi, Yang, Xu, Fan, Mingyu, Luo, Fei

