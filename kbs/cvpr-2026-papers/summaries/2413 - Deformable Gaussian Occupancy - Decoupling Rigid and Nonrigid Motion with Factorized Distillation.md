---
doc_type: short
full_text: sources/2413 - Deformable Gaussian Occupancy - Decoupling Rigid and Nonrigid Motion with Factorized Distillation.md
---

# 2413. Deformable Gaussian Occupancy: Decoupling Rigid and Nonrigid Motion with Factorized Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Deformable Gaussian Occupancy: Decoupling Rigid and Nonrigid Motion with Factorized Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_Deformable_Gaussian_Occupancy_Decoupling_Rigid_and_Nonrigid_Motion_with_Factorized_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_Deformable_Gaussian_Occupancy_Decoupling_Rigid_and_Nonrigid_Motion_with_Factorized_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding dynamic 3D environments is essential for safe autonomous driving, particularly when
reasoning about human-centric, nonrigid agents. However, existing weakly supervised occupancy
prediction frameworks predominantly assume rigid-body motion and rely on simple frame-to-frame
offsets, limiting their ability to capture fine-grained deformations and maintain temporal
coherence. To address this issue, we propose DeGO, a deformable Gaussian occupancy framework that
unifies decoupled Gaussian deformation with factorized 4D foundation-model distillation. DeGO
disentangles rigid and nonrigid motion, enabling each Gaussian primitive to evolve through both
deformation and offset-based updates. In parallel, a factorized 4D distillation strategy transfers
cross-camera and cross-frame knowledge from the VGGT foundation model, producing foundation-aligned
features that enhance temporal consistency. Experiments on the Occ3D-NuScenes benchmark demonstrate
that our method achieves state-of-the-art performance under weak supervision, delivering 13.5% gains
on human-centric instances and 10.9% overall improvements. These results highlight the effectiveness
of deformation-aware and foundation-guided occupancy modeling for dynamic scene understanding.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/semantic-occupancy-prediction|Semantic Occupancy Prediction]]

## Source note

- [[sources/2413 - Deformable Gaussian Occupancy - Decoupling Rigid and Nonrigid Motion with Factorized Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Yang, Li, Wuyang, Luan, Po-Chien, Alahi, Alexandre

