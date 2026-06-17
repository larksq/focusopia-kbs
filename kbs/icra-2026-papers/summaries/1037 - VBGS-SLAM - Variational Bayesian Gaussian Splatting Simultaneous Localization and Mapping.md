---
doc_type: short
full_text: sources/1037 - VBGS-SLAM - Variational Bayesian Gaussian Splatting Simultaneous Localization and Mapping.md
---

# 1037. VBGS-SLAM: Variational Bayesian Gaussian Splatting Simultaneous Localization and Mapping

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** VBGS-SLAM: Variational Bayesian Gaussian Splatting Simultaneous Localization and Mapping
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.02696v1
- PDF: https://arxiv.org/pdf/2604.02696v1

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has shown promising results for 3D scene modeling using mixtures of
Gaussians, yet its existing simultaneous localization and mapping (SLAM) variants typically rely on
direct, deterministic pose optimization against the splat map, making them sensitive to
initialization and susceptible to catastrophic forgetting as map evolves. We propose Variational
Bayesian Gaussian Splatting SLAM (VBGS-SLAM), a novel framework that couples the splat map
refinement and camera pose tracking in a generative probabilistic form. By leveraging conjugate
properties of multivariate Gaussians and variational inference, our method admits efficient
closed-form updates and explicitly maintains posterior uncertainty over both poses and scene
parameters. This uncertainty-aware method mitigates drift and enhances robustness in challenging
conditions, while preserving the efficiency and rendering quality of existing 3DGS. Our experiments
demonstrate superior tracking performance and robustness in long sequence prediction, alongside
efficient, high-quality novel view synthesis across diverse synthetic and real-world scenes.

## Key concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/simultaneous-localization|Simultaneous Localization]]
- [[concepts/simultaneous-localization-mapping-slam|Simultaneous Localization Mapping SLAM]]

## Source note

- [[sources/1037 - VBGS-SLAM - Variational Bayesian Gaussian Splatting Simultaneous Localization and Mapping]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yuhan Zhu, Yanyu Zhang, Jie Xu, Wei Ren

