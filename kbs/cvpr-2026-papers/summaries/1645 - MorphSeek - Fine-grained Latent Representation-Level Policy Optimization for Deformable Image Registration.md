---
doc_type: short
full_text: sources/1645 - MorphSeek - Fine-grained Latent Representation-Level Policy Optimization for Deformable Image Registration.md
---

# 1645. MorphSeek: Fine-grained Latent Representation-Level Policy Optimization for Deformable Image Registration

**Source type:** CVPR 2026 accepted paper
**Paper title:** MorphSeek: Fine-grained Latent Representation-Level Policy Optimization for Deformable Image Registration
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_MorphSeek_Fine-grained_Latent_Representation-Level_Policy_Optimization_for_Deformable_Image_Registration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_MorphSeek_Fine-grained_Latent_Representation-Level_Policy_Optimization_for_Deformable_Image_Registration_CVPR_2026_paper.pdf

## Abstract-backed summary

Deformable image registration (DIR) remains a fundamental yet challenging problem in medical image
analysis, largely due to the prohibitively high-dimensional deformation space of dense displacement
fields and the scarcity of voxel-level supervision. Existing reinforcement learning frameworks often
project this space into coarse, low-dimensional representations, limiting their ability to capture
spatially variant deformations. We propose MorphSeek, a fine-grained representation-level policy
optimization paradigm that reformulates DIR as a spatially continuous optimization process in the
latent feature space. MorphSeek introduces a stochastic Gaussian policy head atop the encoder to
model a distribution over latent features, facilitating efficient exploration and coarse-to-fine
refinement. The framework integrates unsupervised warm-up with weakly supervised fine-tuning through
Group Relative Policy Optimization, where multi-trajectory sampling stabilizes training and improves
label efficiency. Across three 3D registration benchmarks (OASIS brain MRI, LiTS liver CT, and
Abdomen MR-CT), MorphSeek achieves consistent Dice improvements over competitive baselines while
maintaining high label efficiency with minimal parameter cost and low step-level latency overhead.
Beyond optimizer specifics, MorphSeek advances a representation-level policy learning paradigm that
achieves spatially coherent and data-efficient deformation optimization, offering a principled,
backbone-agnostic, and optimizer-agnostic solution for scalable visual alignment in high-dimensional
settings.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/medical-image-analysis|Medical Image Analysis]]
- [[concepts/multimodal-image-registration|Multimodal Image Registration]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]

## Source note

- [[sources/1645 - MorphSeek - Fine-grained Latent Representation-Level Policy Optimization for Deformable Image Registration]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Runxun, Liu, Yizhou, Li, Dongrui, Xu, Bo, Wei, Jingwei

