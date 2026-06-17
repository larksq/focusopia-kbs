---
doc_type: short
full_text: sources/1896 - Where MLLMs Attend and What They Rely On - Explaining Autoregressive Token Generation.md
---

# 1896. Where MLLMs Attend and What They Rely On: Explaining Autoregressive Token Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Where MLLMs Attend and What They Rely On: Explaining Autoregressive Token Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Where_MLLMs_Attend_and_What_They_Rely_On_Explaining_Autoregressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Where_MLLMs_Attend_and_What_They_Rely_On_Explaining_Autoregressive_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1896 - Where MLLMs Attend and What They Rely On - Explaining Autoregressive Token Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Ruoyu, Guo, Xiaoqing, Liu, Kangwei, Liang, Siyuan, Liu, Shiming, Zhang, Qunli, Wang, Laiyuan, Zhang, Hua, Cao, Xiaochun

