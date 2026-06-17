---
doc_type: short
full_text: sources/2937 - PRIMU - Uncertainty Estimation for Novel Views in Gaussian Splatting from Primitive-Based Representations of Error and Coverage.md
---

# 2937. PRIMU: Uncertainty Estimation for Novel Views in Gaussian Splatting from Primitive-Based Representations of Error and Coverage

**Source type:** CVPR 2026 accepted paper
**Paper title:** PRIMU: Uncertainty Estimation for Novel Views in Gaussian Splatting from Primitive-Based Representations of Error and Coverage
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gottwald_PRIMU_Uncertainty_Estimation_for_Novel_Views_in_Gaussian_Splatting_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gottwald_PRIMU_Uncertainty_Estimation_for_Novel_Views_in_Gaussian_Splatting_from_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce Primitive-based Representations of Uncertainty (PRIMU), a post-hoc uncertainty
estimation (UE) framework for Gaussian Splatting (GS).Reliable UE is essential for deploying GS in
safety-critical domains such as robotics and medicine.Existing approaches typically estimate
Gaussian-primitive variances and rely on the rendering process to obtain pixel-wise uncertainties.In
contrast, we construct primitive-level representations of error and visibility/coverage from
training views, capturing interpretable uncertainty information. These representations are obtained
by projecting view-dependent training errors and coverage statistics onto the primitives.
Uncertainties for novel views are inferred by rendering these primitive-level representations,
producing uncertainty feature maps, which are aggregate through pixel-wise regression on holdout
data. We analyze combinations of uncertainty feature maps and regression models to understand how
their interactions affect prediction accuracy and generalization.PRIMU also enables an effective
active view selection strategy by directly leveraging these uncertainty feature maps.Additionally,
we study the effect of separating splatting into foreground and background regions.Our estimates
show strong correlations with true errors, outperforming state-of-the-art methods, especially for
depth UE and foreground objects.Finally, our regression models show generalization capabilities to
unseen scenes, enabling UE without additional holdout data.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]
- [[concepts/uncertainty-estimation|Uncertainty Estimation]]

## Source note

- [[sources/2937 - PRIMU - Uncertainty Estimation for Novel Views in Gaussian Splatting from Primitive-Based Representations of Error and Coverage]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gottwald, Thomas, Heinert, Edgar, Stehr, Peter, Galappaththige, Chamuditha Jayanga, Rottmann, Matthias

