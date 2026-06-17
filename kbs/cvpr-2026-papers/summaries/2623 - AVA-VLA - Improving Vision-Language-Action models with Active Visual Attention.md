---
doc_type: short
full_text: sources/2623 - AVA-VLA - Improving Vision-Language-Action models with Active Visual Attention.md
---

# 2623. AVA-VLA: Improving Vision-Language-Action models with Active Visual Attention

**Source type:** CVPR 2026 accepted paper
**Paper title:** AVA-VLA: Improving Vision-Language-Action models with Active Visual Attention
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_AVA-VLA_Improving_Vision-Language-Action_models_with_Active_Visual_Attention_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_AVA-VLA_Improving_Vision-Language-Action_models_with_Active_Visual_Attention_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action (VLA) models have shown remarkable progress in embodied tasks recently, but
most methods process visual observations independently at each timestep. This history-agnostic
design treats robot manipulation as a Markov Decision Process, even though real-world robotic
control is inherently partially observable and requires reasoning over past interactions. To address
this mismatch, we reformulate VLA policy learning from a Partially Observable Markov Decision
Process perspective and propose AVA-VLA, a framework that conditions action generation on a
recurrent state that serves as a neural approximation to the agent's belief over task history. Built
on this recurrent state, we introduce Active Visual Attention (AVA), which dynamically reweights
visual tokens in the current observation to focus on regions most relevant given both the
instruction and execution history. Extensive experiments show that AVA-VLA achieves state-of-the-art
performance on standard robotic benchmarks, including LIBERO and CALVIN, and transfers effectively
to real-world dual-arm manipulation tasks. These results demonstrate the effectiveness of temporally
grounded active visual processing for improving VLA performance in robotic sequential
decision-making.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2623 - AVA-VLA - Improving Vision-Language-Action models with Active Visual Attention]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xiao, Lei, Li, Jifeng, Gao, Juntao, Ye, Feiyang, Jin, Yan, Qian, Jingjing, Zhang, Jing, Wu, Yong, Yu, Xiaoyuan

