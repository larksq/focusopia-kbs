---
doc_type: short
full_text: sources/0498 - MSRL - Scaling Generative Multimodal Reward Modeling via Multi-Stage Reinforcement Learning.md
---

# 0498. MSRL: Scaling Generative Multimodal Reward Modeling via Multi-Stage Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** MSRL: Scaling Generative Multimodal Reward Modeling via Multi-Stage Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_MSRL_Scaling_Generative_Multimodal_Reward_Modeling_via_Multi-Stage_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_MSRL_Scaling_Generative_Multimodal_Reward_Modeling_via_Multi-Stage_Reinforcement_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in multimodal reward modeling have been largely driven by a paradigm shift from
discriminative to generative approaches. Building on this progress, recent studies have further
employed reinforcement learning with verifiable rewards (RLVR) to enhance multimodal reward models
(MRMs). Despite their success, RLVR-based training typically depends on labeled multimodal
preference data, which are costly and labor-intensive to obtain, making it difficult to scale the
training of MRMs. To overcome this limitation, we propose a Multi-Stage Reinforcement Learning
(MSRL) approach, which can achieve scalable reinforcement learning for MRMs with limited multimodal
data. MSRL redefines the conventional RLVR-based training paradigm by first learning a generalizable
reward reasoning capability from large-scale textual preference data and then progressively
transferring this capability to multimodal tasks through caption-based and fully multimodal
reinforcement learning stages. Furthermore, we introduce a cross-modal knowledge distillation
approach to improve preference generalization within MSRL. Extensive experiments demonstrate that
MSRL effectively scales the RLVR-based training of generative MRMs and substantially improves their
performance across both visual understanding and visual generation tasks (e.g., 68.5%-74.8% on
VLReward Bench, 69.2%-75.4% on GenAI-Bench), without requiring additional multimodal preference
annotations.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0498 - MSRL - Scaling Generative Multimodal Reward Modeling via Multi-Stage Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Chenglong, Huo, Yifu, Gan, Yang, He, Qiaozhi, Meng, Qi, Li, Bei, Wang, Yan, Liu, Junfu, Zhou, Tianhua, Zhu, Jingbo, Xiao, Tong

