---
doc_type: source
venue: CVPR 2026
paper_index: 87
---

# 0087. Taming Preference Mode Collapse via Directional Decoupling Alignment in Diffusion Reinforcement Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Taming_Preference_Mode_Collapse_via_Directional_Decoupling_Alignment_in_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Taming_Preference_Mode_Collapse_via_Directional_Decoupling_Alignment_in_Diffusion_CVPR_2026_paper.pdf
- Authors: Chen, Chubin, Hu, Sujie, Zhu, Jiashu, Wu, Meiqi, Chen, Jintao, Li, Yanxun, Huang, Nisha, Fang, Chengyu, Wu, Jiahong, Chu, Xiangxiang, Li, Xiu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0087 - Taming Preference Mode Collapse via Directional Decoupling Alignment in Diffusion Reinforcement Learning]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Recent studies have demonstrated significant progress in aligning text-to-image diffusion models
with human preference via Reinforcement Learning from Human Feedback. However, while existing
methods achieve high scores on automated reward metrics, they often lead to Preference Mode Collapse
(PMC)-a specific form of reward hacking where models converge on narrow, high-scoring outputs (e.g.,
images with monolithic styles or pervasive overexposure), severely degrading generative diversity.
In this work, we introduce and quantify this phenomenon, proposing DivGenBench, a novel benchmark
designed to measure the extent of PMC. We posit that this collapse is driven by over-optimization
along the reward model's inherent biases. Building on this analysis, we propose Directional
Decoupling Alignment (D^2-Align), a novel framework that mitigates PMC by directionally correcting
the reward signal.Specifically, our method first learns a directional correction within the reward
model's embedding space while keeping the model frozen.This correction is then applied to the reward
signal during the optimization process, preventing the model from collapsing into specific modes and
thereby maintaining diversity. Our comprehensive evaluation, combining qualitative analysis with
quantitative metrics for both quality and diversity, reveals that D^2-Align achieves superior
alignment with human preference.

