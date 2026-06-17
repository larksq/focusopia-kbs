---
doc_type: short
full_text: sources/0422 - Geometric Neural Distance Fields for Learning Human Motion Priors.md
---

# 0422. Geometric Neural Distance Fields for Learning Human Motion Priors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Geometric Neural Distance Fields for Learning Human Motion Priors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Geometric_Neural_Distance_Fields_for_Learning_Human_Motion_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Geometric_Neural_Distance_Fields_for_Learning_Human_Motion_Priors_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce Neural Riemannian Motion Fields (\name), a novel 3D generative human motion prior that
enables robust, temporally consistent, and physically plausible 3D motion recovery. Unlike existing
VAE or diffusion-based methods, our higher-order motion prior explicitly models the human motion in
the zero level set of a collection of neural distance fields (NDFs) corresponding to pose,
transition (velocity), and acceleration dynamics. Our framework is rigorous in the sense that our
NDFs are constructed on the product space of joint rotations, their angular velocities, and angular
accelerations, respecting the geometry of the underlying articulations. We further introduce: (i) a
novel adaptive-step hybrid algorithm for projecting onto the set of plausible motions, and (ii) a
novel geometric integrator to "roll out" realistic motion trajectories during test-time-optimization
and generation. Our experiments show significant and consistent gains: trained on the AMASS dataset,
\name remarkably generalizes across multiple input modalities and to diverse tasks ranging from
denoising to motion in-betweening and fitting to partial 2D / 3D observations.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/0422 - Geometric Neural Distance Fields for Learning Human Motion Priors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Zhengdi, Foti, Simone, Zhang, Linguang, Zhao, Amy, Keskin, Cem, Zafeiriou, Stefanos, Birdal, Tolga

