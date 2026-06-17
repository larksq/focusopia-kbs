---
doc_type: short
full_text: sources/0087 - Taming Preference Mode Collapse via Directional Decoupling Alignment in Diffusion Reinforcement Learning.md
---

# 0087. Taming Preference Mode Collapse via Directional Decoupling Alignment in Diffusion Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Taming Preference Mode Collapse via Directional Decoupling Alignment in Diffusion Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Taming_Preference_Mode_Collapse_via_Directional_Decoupling_Alignment_in_Diffusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Taming_Preference_Mode_Collapse_via_Directional_Decoupling_Alignment_in_Diffusion_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0087 - Taming Preference Mode Collapse via Directional Decoupling Alignment in Diffusion Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Chubin, Hu, Sujie, Zhu, Jiashu, Wu, Meiqi, Chen, Jintao, Li, Yanxun, Huang, Nisha, Fang, Chengyu, Wu, Jiahong, Chu, Xiangxiang, Li, Xiu

