---
doc_type: short
full_text: sources/3120 - SoliReward - Mitigating Susceptibility to Reward Hacking and Annotation Noise in Video Generation Reward Models.md
---

# 3120. SoliReward: Mitigating Susceptibility to Reward Hacking and Annotation Noise in Video Generation Reward Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** SoliReward: Mitigating Susceptibility to Reward Hacking and Annotation Noise in Video Generation Reward Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lian_SoliReward_Mitigating_Susceptibility_to_Reward_Hacking_and_Annotation_Noise_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lian_SoliReward_Mitigating_Susceptibility_to_Reward_Hacking_and_Annotation_Noise_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Post-training alignment of video generation models with human preferences is a critical goal.
Developing effective Reward Models (RMs) for this process faces significant methodological hurdles.
Current data collection paradigms, reliant on in-prompt pairwise annotations, suffer from labeling
noise. Concurrently, the architectural design of VLM-based RMs, particularly their output
mechanisms, remains underexplored. Furthermore, RM is susceptible to reward hacking in
post-training. To mitigate these limitations, we propose SoliReward, a systematic framework for
video RM training. Our framework first sources high-quality, cost-efficient data via single-item
binary annotations, then constructs preference pairs using a cross-prompt pairing strategy.
Architecturally, we employ a Hierarchical Progressive Query Attention mechanism to enhance feature
aggregation. Finally, we introduce a modified BT loss that explicitly accommodates win-tie
scenarios. This approach regularizes the RM's score distribution for positive samples, providing
more nuanced preference signals to alleviate over-focus on a small number of top-scoring samples.
Our approach is validated on benchmarks evaluating physical plausibility, subject deformity, and
semantic alignment, demonstrating improvements in direct RM evaluation metrics and in the efficacy
of post-training on video generation models. Code and benchmark are available at
https://github.com/lian700/SoliReward.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3120 - SoliReward - Mitigating Susceptibility to Reward Hacking and Annotation Noise in Video Generation Reward Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lian, Jiesong, Zhong, Ruizhe, Zhou, Zixiang, Mi, Xiaoyue, Hu, Long, Zhou, Yuan, Lu, Qinglin, Hao, Yixue, Yan, Junchi

