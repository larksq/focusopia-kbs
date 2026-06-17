---
doc_type: short
full_text: sources/1776 - PhysGS - Bayesian-Inferred Gaussian Splatting for Physical Property Estimation.md
---

# 1776. PhysGS: Bayesian-Inferred Gaussian Splatting for Physical Property Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhysGS: Bayesian-Inferred Gaussian Splatting for Physical Property Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chopra_PhysGS_Bayesian-Inferred_Gaussian_Splatting_for_Physical_Property_Estimation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chopra_PhysGS_Bayesian-Inferred_Gaussian_Splatting_for_Physical_Property_Estimation_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding physical properties such as friction, stiffness, hardness, and material composition is
essential for enabling robots to interact safely and effectively with their surroundings. However,
existing 3D reconstruction methods focus on geometry and appearance and cannot infer these
underlying physical properties. We present PhysGS, a Bayesian-inferred extension of 3D Gaussian
Splatting that estimates dense, per-point physical properties from visual cues and vision--language
priors. We formulate property estimation as Bayesian inference over Gaussian splats, where material
and property beliefs are iteratively refined as new observations arrive. PhysGS also models
aleatoric and epistemic uncertainties, enabling uncertainty-aware object and scene interpretation.
Across object-scale (ABO-500), indoor, and outdoor real-world datasets, PhysGS improves accuracy of
the mass estimation by up to 22.8%, reduces Shore hardness error by up to 61.2%, and lowers kinetic
friction error by up to 18.1% compared to deterministic baselines. Our results demonstrate that
PhysGS unifies 3D reconstruction, uncertainty modeling, and physical reasoning in a single,
spatially continuous framework for dense physical property estimation.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]

## Source note

- [[sources/1776 - PhysGS - Bayesian-Inferred Gaussian Splatting for Physical Property Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chopra, Samarth, Liang, Jing, Seneviratne, Gershom, Manocha, Dinesh

