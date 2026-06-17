---
doc_type: source
venue: CVPR 2026
paper_index: 367
---

# 0367. Globally Optimal Pose from Orthographic Silhouettes

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sengupta_Globally_Optimal_Pose_from_Orthographic_Silhouettes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sengupta_Globally_Optimal_Pose_from_Orthographic_Silhouettes_CVPR_2026_paper.pdf
- Authors: Sengupta, Agniva, Kus, Dilara, Li, Jianning, Zachow, Stefan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0367 - Globally Optimal Pose from Orthographic Silhouettes]]

## Concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/multi-object-tracking|Multi-Object Tracking]]

## Abstract

We solve the problem of determining the pose of known shapes in \mathbb R ^3 from their unoccluded
silhouettes. The pose is determined up to global optimality using a simple yet under-explored
property of the area-of-silhouette: its continuity w.r.t trajectories in the rotation space. The
proposed method utilises pre-computed silhouette-signatures, modelled as a response surface of the
area-of-silhouettes. Querying this silhouette-signature response surface for pose estimation leads
to a strong branching of the rotation search space, making resolution-guided candidate search
feasible. Additionally, we utilise the aspect ratio of 2D ellipses fitted to projected silhouettes
as an auxiliary global shape signature to accelerate the pose search. This combined strategy forms
the first method to efficiently estimate globally optimal pose from just the silhouettes, without
being guided by correspondences, for any shape, irrespective of its convexity and genus. We validate
our method on synthetic and real examples, demonstrating significantly improved accuracy against
comparable approaches.

