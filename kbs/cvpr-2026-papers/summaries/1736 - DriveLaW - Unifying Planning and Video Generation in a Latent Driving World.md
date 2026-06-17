---
doc_type: short
full_text: sources/1736 - DriveLaW - Unifying Planning and Video Generation in a Latent Driving World.md
---

# 1736. DriveLaW: Unifying Planning and Video Generation in a Latent Driving World

**Source type:** CVPR 2026 accepted paper
**Paper title:** DriveLaW: Unifying Planning and Video Generation in a Latent Driving World
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_DriveLaW_Unifying_Planning_and_Video_Generation_in_a_Latent_Driving_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_DriveLaW_Unifying_Planning_and_Video_Generation_in_a_Latent_Driving_CVPR_2026_paper.pdf

## Abstract-backed summary

World models have become crucial for autonomous driving, as they learn how scenarios evolve over
time to address the long-tail challenges of the real world. However, current approaches relegate
world models to limited roles: they operate within ostensibly unified architectures that still keep
world prediction and motion planning as decoupled processes. To bridge this gap, we propose
DriveLaW, a novel paradigm that unifies video generation and motion planning. By directly injecting
the latent representation from its video generator into the planner, DriveLaW ensures inherent
consistency between high-fidelity future generation and reliable trajectory planning. Specifically,
DriveLaW consists of two core components: DriveLaW-Video, our powerful world model that generates
high-fidelity forecasting with expressive latent representations, and DriveLaW-Act, a diffusion
planner that generates consistent and reliable trajectories from the latent of DriveLaW-Video, with
both components optimized by a three-stage progressive training strategy. New state-of-the-art
results across both tasks demonstrate the power of our unified paradigm. DriveLaW not only
significantly advances video prediction, surpassing the previous best-performing work by 33.3% in
FID and 1.8% in FVD, but also sets a new record on the NAVSIM planning benchmark.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1736 - DriveLaW - Unifying Planning and Video Generation in a Latent Driving World]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xia, Tianze, Li, Yongkang, Zhou, Lijun, Yao, Jingfeng, Xiong, Kaixin, Sun, Haiyang, Wang, Bing, Ma, Kun, Chen, Guang, Ye, Hangjun, Liu, Wenyu, Wang, Xinggang

