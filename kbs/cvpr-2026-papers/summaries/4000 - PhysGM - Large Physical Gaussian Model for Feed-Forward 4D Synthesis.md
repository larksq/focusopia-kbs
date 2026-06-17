---
doc_type: short
full_text: sources/4000 - PhysGM - Large Physical Gaussian Model for Feed-Forward 4D Synthesis.md
---

# 4000. PhysGM: Large Physical Gaussian Model for Feed-Forward 4D Synthesis

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhysGM: Large Physical Gaussian Model for Feed-Forward 4D Synthesis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lv_PhysGM_Large_Physical_Gaussian_Model_for_Feed-Forward_4D_Synthesis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lv_PhysGM_Large_Physical_Gaussian_Model_for_Feed-Forward_4D_Synthesis_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite advances in physics-based 3D motion synthesis, current methods face key limitations:
reliance on pre-reconstructed 3D Gaussian Splatting (3DGS) built from dense multi-view images with
time-consuming per-scene optimization; physics integration via either inflexible, hand-specified
attributes or unstable, optimization-heavy guidance from video models using Score Distillation
Sampling (SDS); and naive concatenation of prebuilt 3DGS with physics modules, which ignores
physical information embedded in appearance and yields suboptimal performance. To address these
issues, we propose PhysGM, a feed-forward framework that jointly predicts 3D Gaussian representation
and physical properties from a single image, enabling immediate simulation and high-fidelity 4D
rendering. Unlike slow appearance-agnostic optimization methods, we first pre-train a physics-aware
reconstruction model that directly infers both Gaussian and physical parameters. We further refine
the model with Direct Preference Optimization (DPO), aligning simulations with the physically
plausible reference videos and avoiding the high-cost SDS optimization. To address the absence of a
supporting dataset for this task, we propose PhysAssets, a dataset of 50K+ 3D assets annotated with
physical properties and corresponding reference videos. Experiments show that PhysGM produces
high-fidelity 4D simulations from a single image in one minute, achieving a significant speedup over
prior work while delivering realistic renderings.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/4000 - PhysGM - Large Physical Gaussian Model for Feed-Forward 4D Synthesis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lv, Chunji, Chen, Zequn, Di, Donglin, Zhang, Weinan, Li, Hao, Wei, Chen, Lei, Yinjie, Li, Changsheng

