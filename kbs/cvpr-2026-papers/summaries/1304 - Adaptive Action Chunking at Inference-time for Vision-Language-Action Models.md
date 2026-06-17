---
doc_type: short
full_text: sources/1304 - Adaptive Action Chunking at Inference-time for Vision-Language-Action Models.md
---

# 1304. Adaptive Action Chunking at Inference-time for Vision-Language-Action Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adaptive Action Chunking at Inference-time for Vision-Language-Action Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_Adaptive_Action_Chunking_at_Inference-time_for_Vision-Language-Action_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_Adaptive_Action_Chunking_at_Inference-time_for_Vision-Language-Action_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

In Vision-Language-Action (VLA) models, action chunking (i.e., executing a sequence of actions
without intermediate replanning) is a key technique to improve robotic manipulation abilities.
However, a large chunk size reduces the model's responsiveness to new information, while a small one
increases the likelihood of mode-jumping, jerky behavior resulting from discontinuities between
chunks. Therefore, selecting the optimal chunk size is an urgent demand to balance the model's
reactivity and consistency. Unfortunately, a dominant trend in current VLA models is an empirical
fixed chunk length at inference-time, hindering their superiority and scalability across diverse
manipulation tasks. To address this issue, we propose a novel Adaptive Action Chunking (AAC)
strategy, which exploits action entropy as the cue to adaptively determine the chunk size based on
current predictions. Extensive experiments on a wide range of simulated and real-world robotic
manipulation tasks have demonstrated that our approach substantially improves performance over the
state-of-the-art alternatives. The videos and source code are publicly available at
https://lance-lot.github.io/adaptive-chunking.github.io.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1304 - Adaptive Action Chunking at Inference-time for Vision-Language-Action Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Yuanchang, Wang, Xiaobo, Wang, Kai, Wang, Shuo, Peng, Xiaojiang, Chen, Haoyu, Chua, David Kim Huat, Vadakkepat, Prahlad

