---
doc_type: source
venue: CVPR 2026
paper_index: 1435
---

# 1435. PhyCritic: Multimodal Critic Models for Physical AI

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiong_PhyCritic_Multimodal_Critic_Models_for_Physical_AI_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiong_PhyCritic_Multimodal_Critic_Models_for_Physical_AI_CVPR_2026_paper.pdf
- Authors: Xiong, Tianyi, Wang, Shihao, Liu, Guilin, Dong, Yi, Li, Ming, Huang, Heng, Kautz, Jan, Yu, Zhiding
- Local PDF: not downloaded

## Linked summary

- [[summaries/1435 - PhyCritic - Multimodal Critic Models for Physical AI]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

With the rapid development of large multimodal models, reliable judge and critic models have become
essential for open-ended evaluation and preference alignment, providing pairwise preferences,
numerical scores, and explanatory justifications for assessing model-generated responses. However,
existing critics are primarily trained in general visual domains such as captioning or image
question answering, leaving physical AI tasks involving perception, causal reasoning, and planning
largely underexplored. We introduce PhyCritic, a multimodal critic model optimized for physical AI
through a two-stage RLVR pipeline: a physical skill warmup stage that enhances physically oriented
perception and reasoning, followed by self-referential critic finetuning, where the critic generates
its own prediction as an internal reference before judging candidate responses, improving judgment
stability and physical correctness. Across both physical and general-purpose multimodal judge
benchmarks, PhyCritic achieves strong performance gains over open-source baselines and, when applied
as a policy model, further improves perception and reasoning in physically grounded tasks.

