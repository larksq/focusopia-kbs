---
doc_type: short
full_text: sources/3222 - MAD - Motion Appearance Decoupling for efficient Driving World Models.md
---

# 3222. MAD: Motion Appearance Decoupling for efficient Driving World Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** MAD: Motion Appearance Decoupling for efficient Driving World Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rahimi_MAD_Motion_Appearance_Decoupling_for_efficient_Driving_World_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rahimi_MAD_Motion_Appearance_Decoupling_for_efficient_Driving_World_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent video diffusion models generate photorealistic, temporally coherent videos, yet they fall
short as reliable world models for autonomous driving, where structured motion and physically
consistent interactions are essential. Adapting these generalist video models to driving domains has
shown promise but typically requires massive domain-specific data and costly fine-tuning. We propose
an efficient adaptation framework that converts generalist video diffusion models into controllable
driving world models with minimal supervision. The key idea is to decouple motion learning from
appearance synthesis. First, the model is adapted to predict structured motion in a simplified form:
videos of skeletonized agents and scene elements, focusing learning on physical and social
plausibility. Then, the same backbone is reused to synthesize realistic RGB videos conditioned on
these motion sequences, effectively "dressing" the motion with texture and lighting. This two-stage
process mirrors a reasoning-rendering paradigm: first infer dynamics, then render appearance. Our
experiments show this decoupled approach is exceptionally efficient: adapting SVD, we match prior
SOTA models with less than 6% of their compute. Scaling to LTX, our MAD-LTX model outperforms all
open-source competitors, and supports a comprehensive suite of text, ego, and object controls.
Project page: \href https://vita-epfl.github.io/MAD-World-Model/
https://vita-epfl.github.io/MAD-World-Model/

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/driving-world-models|Driving World Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/3222 - MAD - Motion Appearance Decoupling for efficient Driving World Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Rahimi, Ahmad, Gerard, Valentin, Zablocki, Eloi, Cord, Matthieu, Alahi, Alexandre

