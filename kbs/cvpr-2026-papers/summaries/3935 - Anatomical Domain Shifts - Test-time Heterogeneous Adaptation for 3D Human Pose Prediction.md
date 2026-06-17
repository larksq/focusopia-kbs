---
doc_type: short
full_text: sources/3935 - Anatomical Domain Shifts - Test-time Heterogeneous Adaptation for 3D Human Pose Prediction.md
---

# 3935. Anatomical Domain Shifts: Test-time Heterogeneous Adaptation for 3D Human Pose Prediction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Anatomical Domain Shifts: Test-time Heterogeneous Adaptation for 3D Human Pose Prediction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cui_Anatomical_Domain_Shifts_Test-time_Heterogeneous_Adaptation_for_3D_Human_Pose_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cui_Anatomical_Domain_Shifts_Test-time_Heterogeneous_Adaptation_for_3D_Human_Pose_CVPR_2026_paper.pdf

## Abstract-backed summary

The research frontier in human pose prediction (HPP) is advancing toward continual test-time
adaptation (TTA), where models must self-adapt to dynamic test distributions. To date, the
homeostatic continual TTA remains the sole viable solution, which isolates the model parameters and
update domain-sensitive ones. Despite mitigating full-body domain gaps, human anatomical
heterogeneity (domain shifts often localize to specific regions) is ignored. This
anatomical-agnostic approach forces uniform parameter adaptation across kinematically distinct
segments, causing: over-adaptation of stable regions and under-adaptation of shift-prone
articulations. To address it, we introduce TT-HA, a novel Test-Time Heterogeneous Adaptation that
implicitly estimates domain changes for anatomical segments, and adapt the corresponding parameters.
Building on human anatomy, TT-HA partitions parameters into five anatomical subsets using fisher
information matrix-based parameters uncertainty analysis. During testing, TT-HA uses the instance
normalization statistics and Earth Mover's Distance (EMD) to quantify segment-wise domain changes,
dynamically determining which segment-specific parameters to adapt and to what extent. When
substantial domain shifts are detected, TT-HA restores only affected segments to source-trained
values, ensuring robust adaptation without full parameter resetting; minor shifts trigger the
fine-tuning of corresponding parameters while preserving remaining ones. Experiments show TT-HA's
superior full-body accuracy with greater limb error decrease than prior methods, proving its
anatomically-targeted efficacy.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/3935 - Anatomical Domain Shifts - Test-time Heterogeneous Adaptation for 3D Human Pose Prediction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cui, Qiongjie, Zhou, Pan, Chen, Jingjing, Zhao, Na

