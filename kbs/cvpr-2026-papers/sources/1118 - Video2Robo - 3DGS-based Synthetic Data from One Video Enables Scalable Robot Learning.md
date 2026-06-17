---
doc_type: source
venue: CVPR 2026
paper_index: 1118
---

# 1118. Video2Robo: 3DGS-based Synthetic Data from One Video Enables Scalable Robot Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Deng_Video2Robo_3DGS-based_Synthetic_Data_from_One_Video_Enables_Scalable_Robot_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Deng_Video2Robo_3DGS-based_Synthetic_Data_from_One_Video_Enables_Scalable_Robot_CVPR_2026_paper.pdf
- Authors: Deng, Yinan, Hu, Kejia, Chen, Ye, Dou, Jianyu, Wang, Jiahui, Zhao, Jingyu, Ao, Haojia, Yang, Yi, Yue, Yufeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/1118 - Video2Robo - 3DGS-based Synthetic Data from One Video Enables Scalable Robot Learning]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Abstract

Scalable robot learning is hindered by the high cost of acquiring diverse, high-quality embodied
data. Existing data generation approaches partially mitigate this issue but typically depend on
hard-to-access hardware and labor-intensive manual effort, with limited generalization to diverse
scene configurations. To overcome these limitations, we propose Video2Robo, a framework that
generates high-quality and diverse robot data directly from a single human demonstration video,
enabling seamless deployment on physical robots. At its core, Video2Robo leverages 3D Gaussian
Splatting (3DGS) as a powerful scene representation, enabling high-fidelity rendering and explicit
3D scene editing. The framework tracks temporally consistent motion trajectories of task-relevant
objects from raw video footage and identifies key task skills, guiding robots to execute tasks
kinematically plausibly under novel object arrangements. Furthermore, by augmenting backgrounds,
textures, lighting, and camera views, Video2Robo further enhances the diversity of generated data.
Extensive evaluations in both simulation and real-world environments demonstrate that policies
trained on Video2Robo data achieve superior generalization and transfer performance. Project
webpage: Video2Robo.

