---
doc_type: short
full_text: sources/2484 - Enhancing Hands in 3D Whole-Body Pose Estimation with Conditional Hands Modulator.md
---

# 2484. Enhancing Hands in 3D Whole-Body Pose Estimation with Conditional Hands Modulator

**Source type:** CVPR 2026 accepted paper
**Paper title:** Enhancing Hands in 3D Whole-Body Pose Estimation with Conditional Hands Modulator
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Moon_Enhancing_Hands_in_3D_Whole-Body_Pose_Estimation_with_Conditional_Hands_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Moon_Enhancing_Hands_in_3D_Whole-Body_Pose_Estimation_with_Conditional_Hands_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurately recovering hand poses within the body context remains a major challenge in 3D whole-body
pose estimation. This difficulty arises from a fundamental supervision gap: whole-body pose
estimators are trained on full-body datasets with limited hand diversity, while hand-only
estimators, trained on hand-centric datasets, excel at detailed finger articulation but lack global
body awareness. To address this, we propose Hand4Whole++, a modular framework that leverages the
strengths of both pre-trained whole-body and hand pose estimators. We introduce CHAM (Conditional
Hands Modulator), a lightweight module that modulates the whole-body feature stream using
hand-specific features extracted from a pre-trained hand pose estimator. This modulation enables the
whole-body model to predict wrist orientations that are both accurate and coherent with the
upper-body kinematic structure, without retraining the full-body model. In parallel, we directly
incorporate finger articulations and hand shapes predicted by the hand pose estimator, aligning them
to the full-body mesh via differentiable rigid alignment. This design allows Hand4Whole++ to combine
globally consistent body reasoning with fine-grained hand detail. Extensive experiments demonstrate
that Hand4Whole++ substantially improves hand accuracy and enhances overall full-body pose quality.

## Key concepts

- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/2484 - Enhancing Hands in 3D Whole-Body Pose Estimation with Conditional Hands Modulator]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Moon, Gyeongsik

