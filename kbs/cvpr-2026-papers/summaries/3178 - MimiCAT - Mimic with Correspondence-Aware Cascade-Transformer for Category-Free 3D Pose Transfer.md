---
doc_type: short
full_text: sources/3178 - MimiCAT - Mimic with Correspondence-Aware Cascade-Transformer for Category-Free 3D Pose Transfer.md
---

# 3178. MimiCAT: Mimic with Correspondence-Aware Cascade-Transformer for Category-Free 3D Pose Transfer

**Source type:** CVPR 2026 accepted paper
**Paper title:** MimiCAT: Mimic with Correspondence-Aware Cascade-Transformer for Category-Free 3D Pose Transfer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chai_MimiCAT_Mimic_with_Correspondence-Aware_Cascade-Transformer_for_Category-Free_3D_Pose_Transfer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chai_MimiCAT_Mimic_with_Correspondence-Aware_Cascade-Transformer_for_Category-Free_3D_Pose_Transfer_CVPR_2026_paper.pdf

## Abstract-backed summary

3D pose transfer aims to transfer the pose-style of a source mesh to a target character while
preserving both the target's geometry and the source's pose characteristic. Existing methods are
largely restricted to characters with similar structures and fail to generalize to category-free
settings (e.g., transferring a humanoid's pose to a quadruped). The key challenge lies in the
structural and transformation diversity inherent in distinct character types, which often leads to
mismatched regions and poor transfer quality. To address these issues, we first construct a
million-scale pose dataset across hundreds of distinct characters. We further propose MimiCAT, a
cascade-transformer model designed for category-free 3D pose transfer. Instead of relying on strict
one-to-one correspondence mappings, MimiCAT leverages semantic keypoint labels to learn a novel soft
correspondence that enables flexible many-to-many matching across characters. The pose transfer is
then formulated as a conditional generation process, in which the source transformations are first
projected onto the target through soft correspondence matching and subsequently refined using
shape-conditioned representations. Extensive qualitative and quantitative experiments demonstrate
that MimiCAT generalizes plausible poses across diverse character morphologies, surpassing prior
approaches restricted to narrow-category transfer (e.g., humanoid-to-humanoid).

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/point-tracking|Point Tracking]]

## Source note

- [[sources/3178 - MimiCAT - Mimic with Correspondence-Aware Cascade-Transformer for Category-Free 3D Pose Transfer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chai, Zenghao, Tang, Chen, Wong, Yongkang, Yang, Xulei, Kankanhalli, Mohan

