---
doc_type: source
venue: ICRA 2026
paper_index: 370
---

# 0370. NavGSim: High-Fidelity Gaussian Splatting Simulator for Large-Scale Navigation

## Provenance

- arXiv: http://arxiv.org/abs/2603.15186v1
- PDF: https://arxiv.org/pdf/2603.15186v1
- Authors: Jiahang Liu, Yuanxing Duan, Jiazhao Zhang, Minghan Li, Shaoan Wang, Zhizheng Zhang, He Wang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0370 - NavGSim - High-Fidelity Gaussian Splatting Simulator for Large-Scale Navigation]]

## Concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/language-action-vla|Language Action VLA]]

## Abstract

Simulating realistic environments for robots is widely recognized as a critical challenge in robot
learning, particularly in terms of rendering and physical simulation. This challenge becomes even
more pronounced in navigation tasks, where trajectories often extend across multiple rooms or entire
floors. In this work, we present NavGSim, a Gaussian Splatting-based simulator designed to generate
high-fidelity, large-scale navigation environments. Built upon a hierarchical 3D Gaussian Splatting
framework, NavGSim enables photorealistic rendering in expansive scenes spanning hundreds of square
meters. To simulate navigation collisions, we introduce a Gaussian Splatting-based slice technique
that directly extracts navigable areas from reconstructed Gaussians. Additionally, for ease of use,
we provide comprehensive NavGSim APIs supporting multi-GPU development, including tools for custom
scene reconstruction, robot configuration, policy training, and evaluation. To evaluate NavGSim's
effectiveness, we train a Vision-Language-Action (VLA) model using trajectories collected from
NavGSim and assess its performance in both simulated and real-world environments. Our results
demonstrate that NavGSim significantly enhances the VLA model's scene understanding, enabling the
policy to handle diverse navigation queries effectively.

