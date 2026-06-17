---
doc_type: short
full_text: sources/1965 - PoseD-Flow - Versatile and Guided Flow Matching Model of Human Pose.md
---

# 1965. PoseD-Flow: Versatile and Guided Flow Matching Model of Human Pose

**Source type:** CVPR 2026 accepted paper
**Paper title:** PoseD-Flow: Versatile and Guided Flow Matching Model of Human Pose
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nadar_PoseD-Flow_Versatile_and_Guided_Flow_Matching_Model_of_Human_Pose_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nadar_PoseD-Flow_Versatile_and_Guided_Flow_Matching_Model_of_Human_Pose_CVPR_2026_paper.pdf

## Abstract-backed summary

Generative pose priors have recently emerged as a powerful tool for inference under occlusion or
noise. Yet today's strongest generative paradigm, flow matching, remains unused for human pose due
to two fundamental barriers: the absence of a pre-trained flow prior and the non-Euclidean nature of
articulated poses. We overcome both by introducing PoseD-Flow, a novel framework to unify Riemannian
Flow Matching (RFM) with training-free guidance for 3D human pose recovery. PoseD-Flow is composed
of two contributions: (i) PoseRFM, the first RFM model of human pose, defined directly on the
product manifold of joint rotations, and (ii) Riemannian D-Flow, a principled guidance mechanism
that, by differentiating through its ODE sampling dynamics, conditions PoseRFM at inference without
any task-specific training. Our theoretical analysis shows that the induced dynamics are shaped by
data covariance and manifold curvature, yielding a bias toward realistic poses. Across pose
completion, denoising, and inverse kinematics, PoseD-Flow establishes new state of the art,
particularly under noise, occlusion, and partial observations.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Source note

- [[sources/1965 - PoseD-Flow - Versatile and Guided Flow Matching Model of Human Pose]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nadar, Jebastin, Foti, Simone, Birdal, Tolga

