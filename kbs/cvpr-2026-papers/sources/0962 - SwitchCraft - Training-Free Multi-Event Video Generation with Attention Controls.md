---
doc_type: source
venue: CVPR 2026
paper_index: 962
---

# 0962. SwitchCraft: Training-Free Multi-Event Video Generation with Attention Controls

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_SwitchCraft_Training-Free_Multi-Event_Video_Generation_with_Attention_Controls_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_SwitchCraft_Training-Free_Multi-Event_Video_Generation_with_Attention_Controls_CVPR_2026_paper.pdf
- Authors: Xu, Qianxun, Song, Chenxi, Cai, Yujun, Zhang, Chi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0962 - SwitchCraft - Training-Free Multi-Event Video Generation with Attention Controls]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]

## Abstract

Recent advances in text-to-video diffusion models have enabled high-fidelity and temporally coherent
video synthesis. However, current models are predominantly optimized for single-event generation.
When handling multi-event prompts, without explicit temporal grounding, such models often produce
blended or collapsed scenes that break the intended narrative. To address this limitation, we
present SwitchCraft, a training-free framework for multi-event video generation. Our key insight is
that uniform prompt injection across time ignores the correspondence between events and frames. To
this end, we introduce Event-Aligned Query Steering (EAQS), which steers frame-level attention to
align with relevant event prompts. Furthermore, we propose Auto-Balance Strength Solver (ABSS),
which adaptively balances steering strength to preserve temporal consistency and visual fidelity.
Extensive experiments demonstrate that SwitchCraft substantially improves prompt alignment, event
clarity, and scene consistency compared with existing baselines, offering a simple yet effective
solution for multi-event video generation.

