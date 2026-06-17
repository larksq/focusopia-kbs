---
doc_type: short
full_text: sources/3565 - MapReduce LoRA - Advancing the Pareto Front in Multi-Preference Optimization for Generative Models.md
---

# 3565. MapReduce LoRA: Advancing the Pareto Front in Multi-Preference Optimization for Generative Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** MapReduce LoRA: Advancing the Pareto Front in Multi-Preference Optimization for Generative Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_MapReduce_LoRA_Advancing_the_Pareto_Front_in_Multi-Preference_Optimization_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_MapReduce_LoRA_Advancing_the_Pareto_Front_in_Multi-Preference_Optimization_for_CVPR_2026_paper.pdf

## Abstract-backed summary

Reinforcement learning from human feedback (RLHF) with reward models has advanced alignment of
generative models to human aesthetic and perceptual preferences. However, jointly optimizing
multiple rewards often incurs an alignment tax--improving one dimension while degrading others. To
address this, we introduce two complementary methods: MapReduce LoRA and Reward-aware Token
Embedding (RaTE). MapReduce LoRA trains preference-specific LoRA experts in parallel and iteratively
merges them to refine a shared base model; RaTE learns reward-specific token embeddings that compose
at inference for flexible preference control. Experiments on Text-to-Image generation (Stable
Diffusion 3.5 Medium and FLUX.1-dev) show improvements of 36.1%, 4.6%, and 55.7%, and 32.7%, 4.3%,
and 67.1% on GenEval, PickScore, and OCR, respectively. On Text-to-Video generation (HunyuanVideo),
visual and motion quality improve by 48.1% and 90.0%, respectively. On the language task, Helpful
Assistant, with Llama-2 7B, helpful and harmless improve by 43.4% and 136.7%, respectively. Our
framework sets a new state-of-the-art multi-preference alignment recipe across modalities.

## Key concepts

- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3565 - MapReduce LoRA - Advancing the Pareto Front in Multi-Preference Optimization for Generative Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Chieh-Yun, Wang, Zhonghao, Chen, Qi, Ye, Zhifan, Shi, Min, Zhao, Yue, Zhao, Yinan, Qu, Hui, Lin, Wei-An, Shen, Yiru, Kale, Ajinkya, Essa, Irfan, Shi, Humphrey

