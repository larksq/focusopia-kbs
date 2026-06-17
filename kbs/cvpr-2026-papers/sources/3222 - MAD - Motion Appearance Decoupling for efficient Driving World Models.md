---
doc_type: source
venue: CVPR 2026
paper_index: 3222
---

# 3222. MAD: Motion Appearance Decoupling for efficient Driving World Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rahimi_MAD_Motion_Appearance_Decoupling_for_efficient_Driving_World_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rahimi_MAD_Motion_Appearance_Decoupling_for_efficient_Driving_World_Models_CVPR_2026_paper.pdf
- Authors: Rahimi, Ahmad, Gerard, Valentin, Zablocki, Eloi, Cord, Matthieu, Alahi, Alexandre
- Local PDF: not downloaded

## Linked summary

- [[summaries/3222 - MAD - Motion Appearance Decoupling for efficient Driving World Models]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/driving-world-models|Driving World Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/world-models|World Models]]

## Abstract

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

