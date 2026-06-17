---
doc_type: short
full_text: sources/0899 - Recurrent Reasoning with Vision-Language Models for Estimating Long-Horizon Embodied Task Progress.md
---

# 0899. Recurrent Reasoning with Vision-Language Models for Estimating Long-Horizon Embodied Task Progress

**Source type:** CVPR 2026 accepted paper
**Paper title:** Recurrent Reasoning with Vision-Language Models for Estimating Long-Horizon Embodied Task Progress
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Recurrent_Reasoning_with_Vision-Language_Models_for_Estimating_Long-Horizon_Embodied_Task_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Recurrent_Reasoning_with_Vision-Language_Models_for_Estimating_Long-Horizon_Embodied_Task_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurately estimating task progress is critical for embodied agents to plan and execute
long-horizon, multi-step tasks. Despite promising advances, existing Vision-Language Models (VLMs)
based methods primarily leverage their video understanding capabilities, while neglecting their
complex reasoning potential. Furthermore, processing long video trajectories with VLMs is
computationally prohibitive for real-world deployment. To address these challenges, we propose the
Recurrent Reasoning Vision-Language Model (\text R ^2VLM). Our model features a recurrent reasoning
framework that processes local video snippets iteratively, maintaining a global context through an
evolving Chain of Thought (CoT). This CoT explicitly records task decomposition, key steps, and
their completion status, enabling the model to reason about complex temporal dependencies. This
design avoids the high cost of processing long videos while preserving essential reasoning
capabilities. We train \text R ^2VLM on large-scale, automatically generated datasets from ALFRED
and Ego4D. Extensive experiments on progress estimation and downstream applications, including
progress-enhanced policy learning, reward modeling for reinforcement learning, and proactive
assistance, demonstrate that \text R ^2VLM achieves strong performance and generalization, achieving
a new state-of-the-art in long-horizon task progress estimation. The models and benchmarks are
publicly available at https://huggingface.co/collections/zhangyuelin/r2vlm.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0899 - Recurrent Reasoning with Vision-Language Models for Estimating Long-Horizon Embodied Task Progress]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Yuelin, Cheng, Sijie, Li, Chen, Li, Zongzhao, Huang, Yuxin, Liu, Yang, Huang, Wenbing

