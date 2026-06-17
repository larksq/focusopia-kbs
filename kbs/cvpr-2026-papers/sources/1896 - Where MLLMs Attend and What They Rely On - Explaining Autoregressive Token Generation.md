---
doc_type: source
venue: CVPR 2026
paper_index: 1896
---

# 1896. Where MLLMs Attend and What They Rely On: Explaining Autoregressive Token Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Where_MLLMs_Attend_and_What_They_Rely_On_Explaining_Autoregressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Where_MLLMs_Attend_and_What_They_Rely_On_Explaining_Autoregressive_CVPR_2026_paper.pdf
- Authors: Chen, Ruoyu, Guo, Xiaoqing, Liu, Kangwei, Liang, Siyuan, Liu, Shiming, Zhang, Qunli, Wang, Laiyuan, Zhang, Hua, Cao, Xiaochun
- Local PDF: not downloaded

## Linked summary

- [[summaries/1896 - Where MLLMs Attend and What They Rely On - Explaining Autoregressive Token Generation]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Multimodal large language models (MLLMs) have demonstrated remarkable capabilities in aligning
visual inputs with natural language outputs. Yet, the extent to which generated tokens depend on
visual modalities remains poorly understood, limiting interpretability and reliability. In this
work, we present EAGLE, a lightweight black-box framework for explaining autoregressive token
generation in MLLMs. EAGLE attributes any selected tokens to compact perceptual regions while
quantifying the relative influence of language priors and perceptual evidence. The framework
introduces an objective function that unifies sufficiency (insight score) and indispensability
(necessity score), optimized via greedy search over sparsified image regions for faithful and
efficient attribution. Beyond spatial attribution, EAGLE performs modality-aware analysis that
disentangles what tokens rely on, providing fine-grained interpretability of model decisions.
Extensive experiments across open-source MLLMs show that EAGLE consistently outperforms existing
methods in faithfulness, localization, and hallucination diagnosis, while requiring substantially
less GPU memory. These results highlight its effectiveness and practicality for advancing the
interpretability of MLLMs.

