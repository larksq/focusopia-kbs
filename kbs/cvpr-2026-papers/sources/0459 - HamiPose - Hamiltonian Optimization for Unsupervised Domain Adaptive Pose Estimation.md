---
doc_type: source
venue: CVPR 2026
paper_index: 459
---

# 0459. HamiPose: Hamiltonian Optimization for Unsupervised Domain Adaptive Pose Estimation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_HamiPose_Hamiltonian_Optimization_for_Unsupervised_Domain_Adaptive_Pose_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_HamiPose_Hamiltonian_Optimization_for_Unsupervised_Domain_Adaptive_Pose_Estimation_CVPR_2026_paper.pdf
- Authors: Li, Jiawen, Jiang, Fei, Zhu, Dandan, Zhou, Aimin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0459 - HamiPose - Hamiltonian Optimization for Unsupervised Domain Adaptive Pose Estimation]]

## Concepts

- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Abstract

Unsupervised domain adaptation (UDA) for pose estimation promises transfer from synthetic to real
domains but often suffers instability under domain shift. Prior work attributes this deterioration
to gradient interference between source supervision and target consistency. This conflict is
distinct in pose estimation, where sparse and heterogeneous supervision signals cause gradients to
be highly sensitive to small localization errors and lead to unstable updates. To address these
challenges, we propose HamiPose, a Hamiltonian optimization framework that transports decoupled and
confidence-calibrated gradients within a unified geometry to mitigate instability. HamiPose first
refines gradient interaction through keypointwise geometry decomposition, orthogonally projecting
target gradients to preserve nonconflicting component. Channelwise gated alignment then calibrates
the parallel component with confidence and alignment, producing decoupled, confidence-calibrated
gradients. These gradients are advanced by a Hamiltonian optimizer with a symplectic integrator,
providing controlled momentum that stabilizes updates. Extensive experiments demonstrate that
HamiPose achieves state-of-the-art performance in UDA pose estimation while maintains strong
performance under domain generalization settings.

