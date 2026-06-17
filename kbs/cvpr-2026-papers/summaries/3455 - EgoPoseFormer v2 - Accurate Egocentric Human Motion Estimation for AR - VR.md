---
doc_type: short
full_text: sources/3455 - EgoPoseFormer v2 - Accurate Egocentric Human Motion Estimation for AR - VR.md
---

# 3455. EgoPoseFormer v2: Accurate Egocentric Human Motion Estimation for AR/VR

**Source type:** CVPR 2026 accepted paper
**Paper title:** EgoPoseFormer v2: Accurate Egocentric Human Motion Estimation for AR/VR
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_EgoPoseFormer_v2_Accurate_Egocentric_Human_Motion_Estimation_for_ARVR_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_EgoPoseFormer_v2_Accurate_Egocentric_Human_Motion_Estimation_for_ARVR_CVPR_2026_paper.pdf

## Abstract-backed summary

Egocentric 3D human motion estimation is essential for AR/VR experiences, yet remains challenging
due to limited body coverage from the egocentric viewpoint, frequent occlusions, and scarce labeled
data. We present EgoPoseFormer v2, a method that addresses these challenges through two key
contributions: (1) a transformer-based model for temporally consistent and spatially grounded body
pose estimation, and (2) an auto-labeling system that enables the use of large unlabeled datasets
for training.The proposed model is fully differentiable, introduces identity-conditioned queries,
multi-view spatial refinement, causal temporal attention, and supports both keypoints and parametric
body representations under a constant compute budget.The proposed auto-labeling system scales
learning to tens of millions of unlabeled frames via uncertainty-aware semi-supervised training. The
system follows a teacher-student schema to generate pseudo-labels and guide training with
uncertainty distillation, enabling the model to generalize to different environments. In experiments
on the EgoBody3M benchmark, EgoPoseFormer v2 outperforms two state-of-the-art methods by 12.2% and
19.4% in accuracy, and reduces temporal jitter by 22.2% and 51.7%, respectively. Furthermore, our
auto-labeling system additionally improves the wrist MPJPE by 13.1%.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/3455 - EgoPoseFormer v2 - Accurate Egocentric Human Motion Estimation for AR - VR]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Zhenyu, Dwivedi, Sai Kumar, Maric, Filip, Chacón, Carlos, Bertsch, Nadine, Arcadu, Filippo, Hodan, Tomas, Ramamonjisoa, Michael, Wonka, Peter, Zhao, Amy, Kips, Robin, Keskin, Cem, Tkach, Anastasia, Yang, Chenhongyi

