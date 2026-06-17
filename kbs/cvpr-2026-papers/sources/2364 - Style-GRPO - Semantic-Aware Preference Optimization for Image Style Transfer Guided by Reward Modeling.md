---
doc_type: source
venue: CVPR 2026
paper_index: 2364
---

# 2364. Style-GRPO: Semantic-Aware Preference Optimization for Image Style Transfer Guided by Reward Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Style-GRPO_Semantic-Aware_Preference_Optimization_for_Image_Style_Transfer_Guided_by_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Style-GRPO_Semantic-Aware_Preference_Optimization_for_Image_Style_Transfer_Guided_by_CVPR_2026_paper.pdf
- Authors: Zhao, Jianbin, Feng, Chaoran, Yu, Miao, Li, Yingtao, Tang, Zhenyu, Yu, Wangbo, Zhao, Yian, Li, Xiaomin, Yuan, Li, Tian, Yonghong
- Local PDF: not downloaded

## Linked summary

- [[summaries/2364 - Style-GRPO - Semantic-Aware Preference Optimization for Image Style Transfer Guided by Reward Modeling]]

## Concepts

- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recent progress in text-to-image generation has greatly advanced visual fidelity and creativity, but
it has also imposed higher demands on prompt complexity--particularly in encoding intricate spatial
relationships. In such cases, achieving satisfactory results often requires multiple sampling
attempts.To address this challenge, we introduce a novel method that strengthens the spatial
understanding of current image generation models. We first construct the **SpatialReward-Dataset**
with over 80k preference pairs. Building on this dataset, we build **SpatialScore**, a reward model
designed to evaluate the accuracy of spatial relationships in text-to-image generation, achieving
performance that even surpasses leading proprietary models on spatial evaluation.% Through rigorous
data curation and filtering, **SpatialScore** surpasses several leading vision-language models
(VLMs) and existing reward models on spatial evaluation. We further demonstrate that this reward
model effectively enables online reinforcement learning for the complex spatial generation.
Extensive experiments across multiple benchmarks show that our specialized reward model yields
significant and consistent gains in spatial understanding for image generation. All models and
datasets will be released.

