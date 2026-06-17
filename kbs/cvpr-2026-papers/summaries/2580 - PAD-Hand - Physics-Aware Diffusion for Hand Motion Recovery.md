---
doc_type: short
full_text: sources/2580 - PAD-Hand - Physics-Aware Diffusion for Hand Motion Recovery.md
---

# 2580. PAD-Hand: Physics-Aware Diffusion for Hand Motion Recovery

**Source type:** CVPR 2026 accepted paper
**Paper title:** PAD-Hand: Physics-Aware Diffusion for Hand Motion Recovery
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ismayilzada_PAD-Hand_Physics-Aware_Diffusion_for_Hand_Motion_Recovery_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ismayilzada_PAD-Hand_Physics-Aware_Diffusion_for_Hand_Motion_Recovery_CVPR_2026_paper.pdf

## Abstract-backed summary

Significant advancements made in reconstructing hands from images have delivered accurate
single-frame estimates, yet they often lack physics consistency and provide no notion of how
confidently the motion satisfies physics. In this paper, we propose a novel physics-aware
conditional diffusion framework that refines noisy pose sequences into physically plausible hand
motion while estimating the physics variance in motion estimates. Building on a MeshCNN-Transformer
backbone, we formulate Euler-Lagrange dynamics for articulated hands. Unlike prior works that
enforce zero residuals, we treat the resulting dynamic residuals as virtual observables to more
effectively integrate physics. Through a last-layer Laplace approximation, our method produces
per-joint, per-time variances that measure physics consistency and offers interpretable variance
maps indicating where physical consistency weakens. Experiments on two well-known hand datasets show
consistent gains over strong image-based initializations and competitive video-based methods.
Qualitative results confirm that our variance estimations are aligned with the physical plausibility
of the motion in image-based estimates.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]

## Source note

- [[sources/2580 - PAD-Hand - Physics-Aware Diffusion for Hand Motion Recovery]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ismayilzada, Elkhan, Zhang, Yufei, Cui, Zijun

