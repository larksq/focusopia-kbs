---
doc_type: source
venue: ICRA 2026
paper_index: 474
---

# 0474. Safe Model Predictive Diffusion with Shielding

## Provenance

- arXiv: http://arxiv.org/abs/2512.06261v2
- PDF: https://arxiv.org/pdf/2512.06261v2
- Authors: Taekyung Kim, Keyvan Majd, Hideki Okamoto, Bardh Hoxha, Dimitra Panagou, Georgios Fainekos
- Local PDF: not downloaded

## Linked summary

- [[summaries/0474 - Safe Model Predictive Diffusion with Shielding]]

## Concepts

- [[concepts/central-challenge|Central Challenge]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/robotic-systems|Robotic Systems]]

## Abstract

Generating safe, kinodynamically feasible, and optimal trajectories for complex robotic systems is a
central challenge in robotics. This paper presents Safe Model Predictive Diffusion (Safe MPD), a
training-free diffusion planner that unifies a model-based diffusion framework with a safety shield
to generate trajectories that are both kinodynamically feasible and safe by construction. By
enforcing feasibility and safety on all samples during the denoising process, our method avoids the
common pitfalls of post-processing corrections, such as computational intractability and loss of
feasibility. We validate our approach on challenging non-convex planning problems, including
kinematic and acceleration-controlled tractor-trailer systems. The results show that it
substantially outperforms existing safety strategies in success rate and safety, while achieving
sub-second computation times.

