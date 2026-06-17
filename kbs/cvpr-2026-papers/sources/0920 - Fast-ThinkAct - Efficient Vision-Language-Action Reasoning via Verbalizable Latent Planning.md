---
doc_type: source
venue: CVPR 2026
paper_index: 920
---

# 0920. Fast-ThinkAct: Efficient Vision-Language-Action Reasoning via Verbalizable Latent Planning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Fast-ThinkAct_Efficient_Vision-Language-Action_Reasoning_via_Verbalizable_Latent_Planning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Fast-ThinkAct_Efficient_Vision-Language-Action_Reasoning_via_Verbalizable_Latent_Planning_CVPR_2026_paper.pdf
- Authors: Huang, Chi-Pin, Man, Yunze, Yu, Zhiding, Chen, Min-Hung, Kautz, Jan, Wang, Yu-Chiang Frank, Yang, Fu-En
- Local PDF: not downloaded

## Linked summary

- [[summaries/0920 - Fast-ThinkAct - Efficient Vision-Language-Action Reasoning via Verbalizable Latent Planning]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Vision-Language-Action (VLA) tasks require reasoning over complex visual scenes and executing
adaptive actions in dynamic environments. While recent studies on reasoning VLAs show that explicit
chain-of-thought (CoT) can improve generalization, they suffer from high inference latency due to
lengthy reasoning traces. We propose Fast-ThinkAct, an efficient reasoning framework that achieves
compact yet performant planning through verbalizable latent reasoning. Fast-ThinkAct learns to
reason efficiently with latent CoTs by distilling from a teacher, driven by a preference-guided
objective to align manipulation trajectories that transfers both linguistic and visual planning
capabilities for embodied control. This enables reasoning-enhanced policy learning that effectively
connects compact reasoning to action execution. Extensive experiments across diverse embodied
manipulation and reasoning benchmarks demonstrate that Fast-ThinkAct achieves strong performance
with up to 89.3% reduced inference latency over state-of-the-art reasoning VLAs, while maintaining
effective long-horizon planning, few-shot adaptation, and failure recovery.

