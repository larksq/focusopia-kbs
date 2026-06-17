---
doc_type: short
full_text: sources/0653 - Boosting Reasoning in Large Multimodal Models via Activation Replay.md
---

# 0653. Boosting Reasoning in Large Multimodal Models via Activation Replay

**Source type:** CVPR 2026 accepted paper
**Paper title:** Boosting Reasoning in Large Multimodal Models via Activation Replay
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xing_Boosting_Reasoning_in_Large_Multimodal_Models_via_Activation_Replay_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xing_Boosting_Reasoning_in_Large_Multimodal_Models_via_Activation_Replay_CVPR_2026_paper.pdf

## Abstract-backed summary

Recently, Reinforcement Learning with Verifiable Rewards (RLVR) has emerged as an effective approach
to incentivizing reasoning capability in Large Multimodal Models (LMMs), while the underlying
mechanisms behind this post-training paradigm are poorly understood. We begin by exploring how input
activations are affected by RLVR through the perspective of logit lens. Our systematic
investigations across multiple post-trained LMMs suggest that RLVR shifts low-entropy activations
unexpectedly, while high-entropy ones are less affected. We further demonstrate that such phenomena
are associated with LMM reasoning by controlled experiments, suggesting a potentially beneficial
role of modulating low-entropy activations. To this end, we propose Activation Replay, a novel
simple yet effective training-free approach that boosts multimodal reasoning of post-trained LMMs
without requiring expensive policy optimization. Our design involves manipulation of visual tokens
at test time, replaying low-entropy activations from the input context of base LMMs to regulating
the RLVR counterparts. Activation Replay triggers better reasoning across diverse scenarios,
including mathematics, o3-like visual agents, and video reasoning. We further show that Activation
Replay boosts Pass@K and mitigates narrower reasoning coverage of RLVR. Our design is compared
against alternative choices, such as replaying high-entropy activations instead of low-entropy ones,
or direct cross-model intervention instead of manipulating input tokens, demonstrating the
superiority of our implementation. Codes will be made publicly available.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0653 - Boosting Reasoning in Large Multimodal Models via Activation Replay]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xing, Yun, Hu, Xiaobin, He, Qingdong, Zhang, Jiangning, Yan, Shuicheng, Lu, Shijian, Jiang, Yu-Gang

