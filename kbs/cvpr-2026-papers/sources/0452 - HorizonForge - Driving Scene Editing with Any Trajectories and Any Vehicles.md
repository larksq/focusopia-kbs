---
doc_type: source
venue: CVPR 2026
paper_index: 452
---

# 0452. HorizonForge: Driving Scene Editing with Any Trajectories and Any Vehicles

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_HorizonForge_Driving_Scene_Editing_with_Any_Trajectories_and_Any_Vehicles_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_HorizonForge_Driving_Scene_Editing_with_Any_Trajectories_and_Any_Vehicles_CVPR_2026_paper.pdf
- Authors: Wang, Yifan, Pittaluga, Francesco, Tasneem, Zaid, You, Chenyu, Chandraker, Manmohan, Jiang, Ziyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0452 - HorizonForge - Driving Scene Editing with Any Trajectories and Any Vehicles]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Abstract

Controllable driving scene generation is critical for realistic and scalable autonomous driving
simulation, yet existing approaches struggle to jointly achieve photorealism and precise control. We
introduce HorizonForge, a unified framework that reconstructs scenes as editable Gaussian Splats and
Meshes, enabling fine-grained 3D manipulation and language-driven vehicle insertion. Edits are
rendered through a noise-aware video diffusion process that enforces spatial and temporal
consistency, producing diverse scene variations in a single feed-forward pass without per-trajectory
optimization. To standardize evaluation, we further propose HorizonSuite, a comprehensive benchmark
spanning ego- and agent-level editing tasks such as trajectory modifications and object
manipulation. Extensive experiments show that Gaussian Splatting delivers substantially higher
fidelity than alternative 3D representations, and that temporal priors from video diffusion are
essential for coherent synthesis. Combining these finding, HorizonSuite establishes a simple yet
powerful paradigm for photorealistic, controllable driving simulation. achieving an 83.4%
user-preference gain and a 25.19% FID improvement over the second best state-of-the-art method.

