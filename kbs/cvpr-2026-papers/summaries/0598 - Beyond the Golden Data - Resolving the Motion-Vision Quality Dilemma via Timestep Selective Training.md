---
doc_type: short
full_text: sources/0598 - Beyond the Golden Data - Resolving the Motion-Vision Quality Dilemma via Timestep Selective Training.md
---

# 0598. Beyond the Golden Data: Resolving the Motion-Vision Quality Dilemma via Timestep Selective Training

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond the Golden Data: Resolving the Motion-Vision Quality Dilemma via Timestep Selective Training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Beyond_the_Golden_Data_Resolving_the_Motion-Vision_Quality_Dilemma_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Beyond_the_Golden_Data_Resolving_the_Motion-Vision_Quality_Dilemma_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in video generation models have achieved impressive results. However, these models
heavily rely on the use of high-quality data that combines both high visual quality and high motion
quality. In this paper, we identify a key challenge in video data curation: the Motion-Vision
Quality Dilemma. We discovered that visual quality and motion intensity inherently exhibit a
negative correlation, making it hard to obtain golden data that excels in both aspects. To address
this challenge, we first examine the hierarchical learning dynamics of video diffusion models and
conduct gradient-based analysis on quality-degraded samples. We discover that quality-imbalanced
data can produce gradients similar to golden data at appropriate timesteps. Based on this, we
introduce the novel concept of Timestep selection in Training Process. We propose Timestep-aware
Quality Decoupling (TQD), which modifies the data sampling distribution to better match the model's
learning process. For certain types of data, the sampling distribution is skewed toward higher
timesteps for motion-rich data, while high visual quality data is more likely to be sampled during
lower timesteps. Through extensive experiments, we demonstrate that TQD enables training exclusively
on separated imbalanced data to achieve performance surpassing conventional training with better
data, challenging the necessity of perfect data in video generation. Moreover, our method also
boosts model performance when trained on high-quality data, showcasing its effectiveness across
different data scenarios.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0598 - Beyond the Golden Data - Resolving the Motion-Vision Quality Dilemma via Timestep Selective Training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Xiangyang, Li, Qingyu, Li, Yuming, Huang, Guanbo, Zhu, Yongjie, Qin, Wenyu, Wang, Meng, Wan, Pengfei, Huang, Shao-Lun

