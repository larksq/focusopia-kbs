---
doc_type: source
venue: ICRA 2026
paper_index: 180
---

# 0180. Real-Time Adaptive Motion Planning Via Point Cloud-Guided, Energy-Based Diffusion and Potential Fields

## Provenance

- arXiv: http://arxiv.org/abs/2507.09383v3
- PDF: https://arxiv.org/pdf/2507.09383v3
- Authors: Wondmgezahu Teshome, Kian Behzad, Octavia Camps, Michael Everett, Milad Siami, Mario Sznaier
- Local PDF: not downloaded

## Linked summary

- [[summaries/0180 - Real-Time Adaptive Motion Planning Via Point Cloud-Guided, Energy-Based Diffusion and Potential Fields]]

## Concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/planning-that|Planning That]]
- [[concepts/point-cloud|Point Cloud]]
- [[concepts/point-clouds|Point Clouds]]

## Abstract

Motivated by the problem of pursuit-evasion, we present a motion planning framework that combines
energy-based diffusion models with artificial potential fields for robust real time trajectory
generation in complex environments. Our approach processes obstacle information directly from point
clouds, enabling efficient planning without requiring complete geometric representations. The
framework employs classifier-free guidance training and integrates local potential fields during
sampling to enhance obstacle avoidance. In dynamic scenarios, the system generates initial
trajectories using the diffusion model and continuously refines them through potential field-based
adaptation, demonstrating effective performance in pursuit-evasion scenarios with partial pursuer
observability.

