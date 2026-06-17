---
doc_type: short
full_text: sources/1006 - GenieDrive - Towards Physics-Aware Driving World Model with 4D Occupancy Guided Video Generation.md
---

# 1006. GenieDrive: Towards Physics-Aware Driving World Model with 4D Occupancy Guided Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** GenieDrive: Towards Physics-Aware Driving World Model with 4D Occupancy Guided Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_GenieDrive_Towards_Physics-Aware_Driving_World_Model_with_4D_Occupancy_Guided_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_GenieDrive_Towards_Physics-Aware_Driving_World_Model_with_4D_Occupancy_Guided_CVPR_2026_paper.pdf

## Abstract-backed summary

Physics-aware driving world model is essential for drive planning, out-of-distribution data
synthesis, and closed-loop evaluation. However, existing methods often rely on a single diffusion
model to directly map driving actions to videos, which makes learning difficult and leads to
physically inconsistent outputs. To overcome these challenges, we propose GenieDrive, a novel
framework designed for physics-aware driving video generation. Our approach starts by generating 4D
occupancy, which serves as a physics-informed foundation for subsequent video generation. 4D
occupancy contains rich physical information, including high-resolution 3D structures and dynamics.
To facilitate effective compression of such high-resolution occupancy, we propose a VAE that encodes
occupancy into a latent tri-plane representation, reducing the latent size to only 58% of that used
in previous methods. We further introduce Mutual Control Attention (MCA) to accurately model the
influence of control on occupancy evolution, and we jointly train the VAE and the subsequent
prediction module in an end-to-end manner to maximize forecasting accuracy. Together, these designs
yield a 7.2% improvement in forecasting mIoU at an inference speed of 41 FPS, while using only 3.47
M parameters. Additionally, a Normalized Multi-View Attention is introduced in the video generation
model to generate multi-view driving videos with guidance from our 4D occupancy, significantly
improving video quality with a 20.7% reduction in FVD. Experiments demonstrate that GenieDrive
enables highly controllable, multi-view consistent, and physics-aware driving video generation.

## Key concepts

- [[concepts/3d-occupancy-prediction|3D Occupancy Prediction]]
- [[concepts/3d-semantic-occupancy-prediction|3D Semantic Occupancy Prediction]]
- [[concepts/driving-world-models|Driving World Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1006 - GenieDrive - Towards Physics-Aware Driving World Model with 4D Occupancy Guided Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Zhenya, Liu, Zhe, Lu, Yuxiang, Hou, Liping, Miao, Chenxuan, Peng, Siyi, Feng, Bailan, Bai, Xiang, Zhao, Hengshuang

