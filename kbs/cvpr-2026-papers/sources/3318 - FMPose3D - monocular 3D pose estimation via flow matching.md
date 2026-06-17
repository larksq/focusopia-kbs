---
doc_type: source
venue: CVPR 2026
paper_index: 3318
---

# 3318. FMPose3D: monocular 3D pose estimation via flow matching

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_FMPose3D_monocular_3D_pose_estimation_via_flow_matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_FMPose3D_monocular_3D_pose_estimation_via_flow_matching_CVPR_2026_paper.pdf
- Authors: Wang, Ti, Yu, Xiaohang, Mathis, Mackenzie Weygandt
- Local PDF: not downloaded

## Linked summary

- [[summaries/3318 - FMPose3D - monocular 3D pose estimation via flow matching]]

## Concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/human-pose-estimation|Human Pose Estimation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

Monocular 3D pose estimation is fundamentally ill-posed due to depth ambiguity and occlusions,
thereby motivating probabilistic methods that generate multiple plausible 3D pose hypotheses. In
particular, diffusion-based models have recently demonstrated strong performance, but their
iterative denoising process typically requires many timesteps for each prediction, making inference
computationally expensive. In contrast, we leverage Flow Matching (FM) to learn a velocity field
defined by an Ordinary Differential Equation (ODE), enabling efficient generation of 3D pose samples
with only a few integration steps. We propose a novel generative pose estimation framework,
FMPose3D, that formulates 3D pose estimation as a conditional distribution transport problem. It
continuously transports samples from a standard Gaussian prior to the distribution of plausible 3D
poses conditioned only on 2D inputs. Although ODE trajectories are deterministic, FMPose3D naturally
generates various pose hypotheses by sampling different noise seeds. To obtain a single accurate
prediction from those hypotheses, we further introduce a Reprojection-based Posterior Expectation
Aggregation (RPEA) module, which approximates the Bayesian posterior expectation over 3D hypotheses.
FMPose3D surpasses existing methods on the widely used human pose estimation benchmarks Human3.6M
and MPI-INF-3DHP, and further achieves state-of-the-art performance on the 3D animal pose datasets
Animal3D and CtrlAni3D, demonstrating strong performance across both 3D pose domains. The code is
available at https://github.com/AdaptiveMotorControlLab/FMPose3D.

