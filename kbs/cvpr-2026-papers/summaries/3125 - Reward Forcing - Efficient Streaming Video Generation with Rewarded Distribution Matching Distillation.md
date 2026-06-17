---
doc_type: short
full_text: sources/3125 - Reward Forcing - Efficient Streaming Video Generation with Rewarded Distribution Matching Distillation.md
---

# 3125. Reward Forcing: Efficient Streaming Video Generation with Rewarded Distribution Matching Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reward Forcing: Efficient Streaming Video Generation with Rewarded Distribution Matching Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Reward_Forcing_Efficient_Streaming_Video_Generation_with_Rewarded_Distribution_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Reward_Forcing_Efficient_Streaming_Video_Generation_with_Rewarded_Distribution_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Efficient streaming video generation is critical for simulating interactive and dynamic worlds.
Existing methods distill few-step video diffusion models with sliding window attention, using
initial frames as sink tokens to maintain attention performance and reduce error accumulation.
However, video frames become overly dependent on these static tokens, resulting in copied initial
frames and diminished motion dynamics. To address this, we introduce Reward Forcing, a novel
framework with two key designs. First, we propose EMA-Sink, which maintains fixed-size tokens
initialized from initial frames and continuously updated by fusing evicted tokens via exponential
moving average as they exit the sliding window. Without additional computation cost, EMA-Sink tokens
capture both long-term context and recent dynamics, preventing initial frame copying while
maintaining long-horizon consistency. Second, to better distill motion dynamics from teacher models,
we propose a novel Rewarded Distribution Matching Distillation (Re-DMD). Vanilla distribution
matching treats every training sample equally, limiting the model's ability to prioritize dynamic
content. Instead, Re-DMD biases the model's output distribution toward high-reward regions by
prioritizing samples with greater dynamics rated by a vision-language model. Re-DMD significantly
enhances motion quality while preserving data fidelity. We include both quantitative and qualitative
experiments to show that Reward Forcing achieves state-of-the-art performance on standard benchmarks
while enabling high-quality streaming video generation at 23.1 FPS on a single H100 GPU.

## Key concepts

- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3125 - Reward Forcing - Efficient Streaming Video Generation with Rewarded Distribution Matching Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Yunhong, Zeng, Yanhong, Li, Haobo, Ouyang, Hao, Wang, Qiuyu, Cheng, Ka Leong, Zhu, Jiapeng, Cao, Hengyuan, Zhang, Zhipeng, Zhu, Xing, Shen, Yujun, Zhang, Min

